import {ID, EFFECTS, POWERS, TEMPLATES, dialog, escape, flag, macroTarget, packDoc, requireOwner, selectedActor} from "./shared.mjs";

const macroId = "810c04c75b2d4e5a";
export const blindness = {
  normal:"trRAMuusLXQp4QBZ",raised:"01MityrniFRUo0RE",strong:"foXy3mCtbwShKkfd",strongRaised:"fe3ccb09523a4aec"
};
export const blindEffectUuid = id=>`Compendium.${ID}.effects.Item.${id}`;
const blindQuery = `${ID}.applyBlind`;
const resolved = {
  "earth-puppet":"vigor", "water-puppet":"vigor", "earth-suffocate":"vigor", "water-suffocate":"vigor",
  paralysis:"vigor", tremor:"agility", havoc:"strength", jet:"agility"
};
const action = name=>({name,type:"macro",macroActor:"self",uuid:`Compendium.${ID}.macros.Macro.${macroId}`});
export const rulebookMacro = {
  _id:macroId,name:"Resolve Avatar Technique",type:"script",scope:"global",img:"icons/svg/d20.svg",
  flags:{[ID]:{key:"resolve-avatar-technique"}},
  command:`try {
  const chatId = typeof event==="undefined" ? null : event.currentTarget?.closest("[data-message-id]")?.dataset.messageId ?? event.target?.closest("[data-message-id]")?.dataset.messageId;
  await game.modules.get("${ID}").api.resolveRulebookTechnique({actor:typeof actor==="undefined"?null:actor,item:typeof item==="undefined"?null:item,
    message:chatId ? game.messages.get(chatId) : typeof message==="undefined"?null:message});
}
catch (error) { ui.notifications.error(error.message, {console:true}); }`
};
export function rulebookAction(key) {
  if (key==="barrier") return action("Place Barrier");
  if (key==="blind") return action("Apply Blind");
  if (resolved[key]) return action("Request Resistance");
}

async function applyBlind(target,{strong,raised}) {
  const key = strong ? (raised?"strongRaised":"strong") : (raised?"raised":"normal");
  const template=await fromUuid(blindEffectUuid(blindness[key]));
  return game.modules.get(EFFECTS).api.applyEffectTemplate(template,target);
}

async function blindTargets(actor,message,total) {
  const targets=[...game.user.targets].filter(t=>t.actor?.system.attributes);
  if (!targets.length) throw new Error("Target the creatures affected by Blind.");
  const cast=message && game.modules.get(POWERS).api.getCastContext(message);
  const choice=await dialog().prompt({
    window:{title:"Apply Blind"},
    content:`<p>${targets.map(t=>escape(t.name)).join(", ")}</p>
      <label><input type="checkbox" name="strong" ${cast?.modifiers?.includes("strong")?"checked":""}> Strong</label>
      <label><input type="checkbox" name="raised" ${total>=8?"checked":""}> Raised</label>`,
    ok:{label:"Apply",callback:(_event,button)=>new FormData(button.form)},rejectClose:false
  });
  if (!choice) return;
  const options={strong:choice.has("strong"),raised:choice.has("raised")};
  if (targets.some(t=>!t.actor.isOwner) && !game.users.activeGM) throw new Error("A connected GM is needed.");
  for (const target of targets) {
    if (target.actor.isOwner) await applyBlind(target.actor,options);
    else await game.users.activeGM.query(blindQuery,{casterUuid:actor.uuid,tokenUuid:target.document.uuid,options});
  }
}

export function installRulebookTechniques() {
  CONFIG.queries[blindQuery]=async({casterUuid,tokenUuid,options},{user})=>{
    const {token}=await macroTarget(casterUuid,tokenUuid,user);
    await applyBlind(token.actor,options);
    return true;
  };
}

const wall = {id:"barrier-walls",type:"attachWalls",enabled:true,triggers:["whileWithin"],
  system:{wall:{move:20,sight:20,light:20,sound:20},segments:32}};
export const barrierAutomation = {
  version:1,enabled:true,label:"Barrier",shapes:["stream","medium"],placementRange:{enabled:true,max:"@spirit"},
  selectTokensOnPlacement:false,expiration:{enabled:true,amount:5,unit:"rounds"},
  behaviors:[wall,{id:"barrier-cover",type:"addCover",enabled:true,triggers:["whileWithin"],system:{level:"near-total"}}]
};

function castInformation(message) {
  const roll = message?.rolls?.find(r=>!r.isCritFailConfirmationRoll);
  const total = roll?.total + (Number(message?.flags?.["swade-tools"]?.gmmod)||0);
  return Number.isFinite(total) ? total : null;
}

async function placeBarrier(item,message,total) {
  if (!canvas.ready) throw new Error("Open a scene to place the barrier.");
  const cast = message && game.modules.get(POWERS).api.getCastContext(message);
  const selected = new Set(cast?.modifiers ?? []);
  const input = await dialog().prompt({
    window:{title:"Place Barrier"},
    content:`<label>Shape <select name="shape"><option value="stream">Wall</option><option value="medium" ${selected.has("shaped")?"selected":""}>Circle</option></select></label>
      <label><input type="checkbox" name="raised" ${total>=8?"checked":""}> Raised</label>
      <label><input type="checkbox" name="size" ${selected.has("size")?"checked":""}> Size</label>`,
    ok:{label:"Place",callback:(_e,button)=>new FormData(button.form)},rejectClose:false
  });
  if (!input) return;
  const key=input.get("shape"), circle=key==="medium";
  const length=5*(input.has("size")?2:1)*(input.has("raised")&&!circle?2:1);
  const {SHAPES} = await import("../../swade-better-templates/scripts/data.mjs");
  const {templateShapeData} = await import("../../swade-better-templates/scripts/variants.mjs");
  const shape=SHAPES.find(s=>s.key===key);
  const source=canvas.tokens.controlled.find(t=>t.actor?.uuid===item.actor?.uuid) ??
    canvas.tokens.placeables.find(t=>t.actor?.uuid===item.actor?.uuid && t.actor.isOwner);
  return canvas.regions.placeRegion({
    name:"Barrier",color:game.user.color,levels:[canvas.level.id],
    visibility:CONST.REGION_VISIBILITY.ALWAYS,
    shapes:[templateShapeData(shape,canvas.grid,circle?{}:{size:length,width:1})],
    flags:{swade:{preset:shape.preset,origin:item.uuid},[TEMPLATES]:{chatMessageId:message?.id,placement:{tokenId:source?.id}}}
  });
}

export async function resolveRulebookTechnique({actor=selectedActor(),item=null,message=null}={}) {
  actor ??= selectedActor();
  requireOwner(actor);
  if (!item) {
    const options=Object.keys(resolved).concat("blind","barrier");
    const key=await dialog().wait({window:{title:"Avatar Technique"},
      buttons:options.map(key=>({action:key,label:key.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join(" ")})),rejectClose:false});
    if (!key) return;
    item=actor.itemTypes.power.find(p=>flag(p,"key")===key) ?? await packDoc("techniques",key);
  }
  const key=flag(item,"key"), total=castInformation(message);
  if (total!==null && total<4) throw new Error("The Technique activation failed.");
  if (key==="barrier") return placeBarrier(item,message,total);
  if (key==="blind") return blindTargets(actor,message,total);
  if (!resolved[key]) throw new Error("Choose a supported Technique.");
  if (!game.user.isGM) throw new Error("The GM posts resistance requests for this Technique.");
  const targets=[...game.user.targets].filter(t=>t.actor?.system.attributes);
  if (!targets.length) throw new Error("Target the affected tokens.");
  const trait=resolved[key], fixed=key==="havoc";
  const cast=message && game.modules.get(POWERS).api.getCastContext(message);
  const inherent=(key==="havoc"||key==="jet") && total>=8 ? -2 : 0;
  const strong=cast?.modifiers?.includes("strong") ? -2 : 0;
  const input=await dialog().prompt({
    window:{title:`${item.name} · Resistance`},
    content:`<p>${targets.map(t=>escape(t.name)).join(", ")}</p><div class="form-group"><label>Target Number</label><input name="tn" type="number" min="1" required value="${fixed?4:total??""}"></div>
      <div class="form-group"><label>Resistance modifier</label><input name="modifier" type="number" value="${inherent+strong}"></div>`,
    ok:{label:"Request rolls",callback:(_e,button)=>new FormData(button.form)},rejectClose:false
  });
  if (!input) return;
  const base=Number(input.get("tn")), modifier=Number(input.get("modifier"));
  const api=game.modules.get(EFFECTS).api;
  for (const target of targets) {
    const request=api.buildRollRequest({trait,tn:base,modifier,description:item.name,flags:`bending-technique, ${fixed?"resistance":"opposed-roll"}`});
    await api.postApplicationRequest(request,{actor:target.actor,token:target.document,name:item.name,whisper:[]});
  }
}
