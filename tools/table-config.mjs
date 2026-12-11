import {ID, EFFECTS, POWERS, TEMPLATES, flag, slug} from "../scripts/shared.mjs";
import {changeSignature} from "../../swade-better-effects/scripts/rules.mjs";
import {blindness,blindEffectUuid} from "../scripts/rulebook-techniques.mjs";

function blindEffect(document,{strong,raised}) {
  const old=document.effects[0];
  const name=document.name;
  const change={key:"system.stats.globalMods.trait",type:"add",value:"-2",phase:"initial",priority:null};
  const tag=(source,flag)=>({op:"flag",source,flag});
  const sight={op:"all",children:[
    {op:"any",children:["attack","notice","requires-sight"].map(flag=>tag("roll",flag))},
    ...["no-sight-required","shake-off"].map(flag=>({op:"not",child:tag("roll",flag)}))
  ]};
  const outcome=progress=>({progress,damage:"",message:"",effectUuid:"",effects:[]});
  const condition=predicate=>({signature:changeSignature(change),predicate});
  document.effects=[{...old,name,showIcon:2,duration:{value:null,units:"rounds",expiry:null},
    description:"<p>Sight-dependent rolls take a penalty. Roll Vigor at the end of each following turn to recover.</p>",
    system:{...old.system,changes:raised?[change,{...change}]:[change]},
    flags:{...old.flags,[EFFECTS]:{nameFlag:slug(name),conditions:[
      condition(sight),...(raised?[condition({op:"all",children:[sight,
        {op:"not",child:tag("actor",`${slug(name)}-1-2-successes`)}]})]:[])
    ],lingering:{enabled:true,timing:"end",trait:"vigor",tn:4,required:raised?2:1,
      followingTurns:true,modifier:strong?-2:0,tnMode:"value",opposedTraits:"",
      outcomes:{fail:outcome(0),success:outcome(1)},raises:[{...outcome(2),threshold:1}]}}}
  }];
}

function setCost(item,id,update) {
  for (const rows of [item.flags[POWERS]?.powerModifiers,item.flags[TEMPLATES]?.automation?.modifiers]) {
    const row=rows?.find(row=>row.id===id);
    if (row) row.options=update(row.options);
  }
}
function setEpicHeavyWeapon(item,modifier) {
  const automation=item.flags[TEMPLATES]?.automation;
  const row=automation?.modifiers?.find(row=>row.id===modifier);
  const base=automation?.behaviors.find(b=>b.type==="rollDamage");
  const edits=row?.options[0]?.changes;
  if (!base || !edits) return;
  const replacement=edits.find(b=>b.type==="rollDamage");
  if (replacement) {
    replacement.replaces ??= base.id;
    replacement.system.isHeavyWeapon=true;
  }
  else edits.push({target:base.id,field:"system.isHeavyWeapon",operation:"set",value:true});
}
export function applyTableConfiguration(pack,configuration,rulebookAction) {
  for (const [key,data] of Object.entries(configuration.techniques)) {
    const item=pack.techniques.find(i=>flag(i,"key")===key);
    const modifiers=item.flags[POWERS].powerModifiers;
    Object.assign(item,{_id:data._id,img:data.img});
    Object.assign(item.system,data.system);
    Object.assign(item.flags,data.flags);
    // Preserve the authored rules fields and retain new modifiers added by the importer.
    const saved=item.flags[POWERS].powerModifiers;
    if (saved) saved.push(...modifiers.filter(m=>!saved.some(s=>s.id===m.id)));
  }
  const find=key=>pack.techniques.find(i=>flag(i,"key")===key);
  for (const doc of configuration.effects) {
    const index=pack.effects.findIndex(d=>d._id===doc._id);
    if (index<0) pack.effects.push(doc);
    else pack.effects[index]=doc;
  }
  pack.macros.push(...configuration.macros);
  const templates=pack.effects;
  const strong=templates.find(item=>item._id===blindness.strong);
  templates.push({...structuredClone(strong),_id:blindness.strongRaised,name:"Strong Blind (Raise)"});
  for (const [key,id] of Object.entries(blindness)) {
    blindEffect(templates.find(i=>i._id===id),{strong:key.startsWith("strong"),raised:key.toLowerCase().endsWith("raised")});
  }
  const blind=find("blind");
  blind.flags[POWERS].applyEffects={base:[blindEffectUuid(blindness.normal)],raised:[blindEffectUuid(blindness.raised)]};
  (blind.system.actions.additional??={}).blind=rulebookAction("blind");
  setCost(blind,"area-effect",options=>options.filter(o=>o.id!=="pm3").map(o=>({...o,label:o.id==="pm1"?"Medium Blast":"Large Blast"})));

  const burst=find("burst");
  setCost(burst,"push",options=>options.filter(o=>o.id==="pm1").map(o=>({...o,cost:4})));
  for (const rows of [burst.flags[POWERS].powerModifiers,burst.flags[TEMPLATES].automation.modifiers]) {
    // The table-authored Area Effect row already contains the free Small Cone behavior.
    const small=rows.find(m=>m.id==="area-effect");
    small.name="Small Cone";
    const duplicate=rows.findIndex(m=>m.id==="small-cone");
    if (duplicate>=0) rows.splice(duplicate,1);
  }
  setCost(find("launch"),"strong",options=>options.filter(o=>o.id==="pm2"));
  setCost(find("awareness"),"strong",options=>options.filter(o=>o.id!=="pm2"));
  for (const [key,modifier] of [["blast","greater-blast"],["burst","greater-burst"],["damage-field","greater-damage-field"]]) {
    setEpicHeavyWeapon(find(key),modifier);
  }
}
