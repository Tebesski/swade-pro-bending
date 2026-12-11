import {ID, contentQueue, flag} from "./shared.mjs";

const version = "2026-12-11";
const setting = "installedRulebook";
export function registerRulebookUpdate() {
  game.settings.register(ID, setting, {scope:"world",config:false,type:String,default:""});
}

function matches(current, previous) {
  if (current===previous) return true;
  if (typeof current==="string" && typeof previous==="string") return current===previous.replaceAll("&#39;","'");
  if (typeof current==="number" && typeof previous==="string") return Number(previous)===current;
  if (Array.isArray(current) && Array.isArray(previous)) {
    return current.length===previous.length && previous.every((v,i)=>matches(current[i],v));
  }
  return current && previous && !Array.isArray(current) && !Array.isArray(previous) &&
    typeof current==="object" && typeof previous==="object" &&
    Object.entries(previous).every(([key,value])=>matches(current[key],value));
}

function writeChange(source,{path,old,next}) {
  const parts=path.slice();
  const last=parts.pop();
  let parent=source;
  for (let i=0;i<parts.length;i++) {
    const key=parts[i];
    if (typeof key==="object") parent=parent?.find(row=>(row._id??row.id)===key.id);
    else if (parent) parent=parent[key] ??= typeof (parts[i+1]??last)==="object"?[]:{};
    if (!parent || typeof parent!=="object") return false;
  }
  const isEntry=typeof last==="object";
  const key=isEntry?parent.findIndex(row=>(row._id??row.id)===last.id):last;
  const current=parent[key];
  if (matches(current,next)) return false;
  const additiveTags=last==="tags" && Array.isArray(next) && Array.isArray(old) &&
    old.every(tag=>next.includes(tag));
  if (additiveTags && Array.isArray(current)) {
    const added=next.filter(tag=>!old.includes(tag)&&!current.includes(tag));
    if (!added.length) return false;
    parent[key]=[...current,...added];
    return true;
  }
  const emptyDefault=old===undefined && Array.isArray(current) && !current.length;
  if (current!==undefined && !emptyDefault && !matches(current,old)) return false;
  if (next===undefined) {
    if (isEntry) parent.splice(key,1);
    else delete parent[key];
  } else if (isEntry && key===-1) parent.push(structuredClone(next));
  else parent[key]=structuredClone(next);
  return true;
}

export async function installRulebookUpdate() {
  if (!game.user.isActiveGM || game.settings.get(ID,setting)===version) return;
  return contentQueue("compendiums",async()=>{
    if (game.settings.get(ID,setting)===version) return;
    const response=await fetch(foundry.utils.getRoute(`modules/${ID}/content/rulebook-update.json`));
    if (!response.ok) throw new Error("Avatar rulebook update data could not be loaded.");
    const packages=await response.json();
    const remapped=new Map();
    const catalogResponse=await fetch(foundry.utils.getRoute(`modules/${ID}/content/packs.json`));
    if (!catalogResponse.ok) throw new Error("Avatar source compendiums could not be loaded.");
    const catalog=await catalogResponse.json();
    for (const [name,docs] of Object.entries(catalog)) {
      if (!["techniques","effects","edges","macros"].includes(name)) continue;
      const pack=game.packs.get(`${ID}.${name}`);
      const index=await pack.getIndex({fields:[`flags.${ID}.key`]});
      for (const row of docs) {
        const key=flag(row,"key");
        const live=key && (index.get(row._id) ?? index.find(doc=>flag(doc,"key")===key));
        if (live && live._id!==row._id) {
          const prefix=`Compendium.${pack.collection}.${pack.documentName}.`;
          remapped.set(prefix+row._id,prefix+live._id);
        }
      }
    }
    const remap = value=>JSON.parse(JSON.stringify(value,(_key,entry)=>typeof entry==="string"?remapped.get(entry)??entry:entry));
    for (const [name,entries] of Object.entries(packages)) {
      const pack=game.packs.get(`${ID}.${name}`);
      const index=await pack.getIndex({fields:[`flags.${ID}.key`]});
      const additions=[], updates=[];
      for (const {id,key,folder,changes} of entries) {
        const row=index.get(id) ?? (key && index.find(doc=>flag(doc,"key")===key));
        const doc=folder?pack.folders.get(id):row&&await pack.getDocument(row._id);
        if (!doc) {
          const create=changes.find(change=>!change.path.length&&!change.old);
          if (create) additions.push({folder,source:remap(create.next)});
          continue;
        }
        const source=doc.toObject(), fields=new Set();
        for (const change of changes) {
          if (!change.path.length) continue;
          if (writeChange(source,remap(change))) fields.add(change.path[0]);
        }
        if (fields.size) updates.push({_id:doc.id,...Object.fromEntries([...fields].map(field=>[field,source[field]]))});
      }
      if (!additions.length&&!updates.length) continue;
      const locked=pack.locked;
      try {
        if (locked) await pack.configure({locked:false});
        for (const {folder,source} of additions) {
          if (folder) {
            delete source.documentName;
            await Folder.create(source,{pack:pack.collection,keepId:true});
          } else {
            // SWADE prompts for choices even when creating a compendium template.
            // Store the unresolved choices after creation so they prompt on drop.
            const choices=source.system?.choiceSets;
            if (choices?.length) delete source.system.choiceSets;
            const created=await pack.documentClass.create(source,{pack:pack.collection,keepId:true,keepEmbeddedIds:true});
            if (choices?.length) await created.update({"system.choiceSets":choices});
          }
        }
        if (updates.length) await pack.documentClass.updateDocuments(updates,{pack:pack.collection});
      } finally {
        if (locked) await pack.configure({locked:true});
      }
    }
    await game.settings.set(ID,setting,version);
  });
}
