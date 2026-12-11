import assert from "node:assert/strict";
import {chromium} from "../../swade-better-setting/node_modules/playwright/index.mjs";

const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined});
try {
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  await page.goto(process.env.FOUNDRY_QA_URL || "http://localhost:30039/join");
  await page.locator('select[name="userId"]').selectOption({label:"Gamemaster"});
  await page.getByRole("button",{name:"Join Game Session",exact:true}).click();
  await page.waitForFunction(()=>globalThis.game?.ready&&game.modules.get("swade-pro-bending").api);
  assert.match(await page.evaluate(()=>game.world.id),/-qa$/);
  const result=await page.evaluate(async()=>{
    const id="swade-pro-bending",be="swade-better-effects",bp="swade-better-powers",bt="swade-better-templates";
    const pack=name=>game.packs.get(id+"."+name);
    const api=game.modules.get(be).api;
    const {resolveCastOptions}=await import("/modules/swade-better-templates/scripts/variants.mjs");
    const {readCastAutomation}=await import("/modules/swade-better-templates/scripts/data.mjs");
    const {rollRestricted}=await import("/modules/swade-better-effects/scripts/restrictions.mjs");
    const {maneuverEffects}=await import("/modules/swade-pro-bending/scripts/maneuver.mjs");
    const techniques=await pack("techniques").getDocuments();
    const find=key=>techniques.find(d=>d.getFlag(id,"key")===key);
    const check=(condition,problem)=>{if(!condition)throw Error(problem);};

    const packets=[];
    for(const [key,modifier,shape,raise,formula] of [
      ["blast","greater-blast","medium",1,"5d6x"],
      ["burst","greater-burst","cone",1,"5d6x"],
      ["damage-field","greater-damage-field","small",0,"3d6x"]
    ]){
      const item=find(key);
      const {automation}=resolveCastOptions(readCastAutomation(item),{baseShape:shape,modifiers:[modifier],raise},{item});
      const damage=automation.behaviors.filter(b=>b.enabled&&b.type==="rollDamage");
      check(damage.length===1,key+" should make one damage packet");
      check(damage[0].system.isHeavyWeapon,key+" Heavy Weapon");
      const terms=[...damage[0].system.formula.matchAll(/(\d+)d6x/g)];
      const count=terms.reduce((sum,[,dice])=>sum+Number(dice),0);
      check(count+"d6x"===formula,key+" damage is "+damage[0].system.formula);
      packets.push(count+"d6x");
    }
    const blind=find("blind");
    check(blind.system.pp===4,"Blind activation cost");
    check(await fromUuid(blind.system.actions.additional.blind.uuid),"Blind action");
    check(!JSON.stringify(blind.flags[bp].applyEffects).includes('"Item.'),"Blind world-local link");

    const actor=await Actor.create({name:"Authoring QA",type:"npc"});
    try {
      const strong=await pack("effects").getDocument("fe3ccb09523a4aec");
      const [blindness]=await api.applyEffectTemplate(strong,actor);
      const blindMod=(flags,attribute)=>api.resolveTrait({context:{hasRoll:true,attribute,roll:flags},attackerRules:api.collectRules(actor)}).value;
      check(blindMod(["attack"])===-4,"Raised Blind initial penalty");
      check(blindMod(["shake-off"],"vigor")===0,"Blind sight penalty on recovery");
      check(blindness.flags[be].lingering.modifier===-2,"Strong recovery penalty");
      await actor.createEmbeddedDocuments("ActiveEffect",[{name:"Strong Blind (Raise) · 1/2 successes",transfer:false,
        flags:{[be]:{lingeringProgress:blindness.uuid}}}]);
      check(blindMod(["attack"])===-2,"Raised Blind one recovery success");
      await actor.deleteEmbeddedDocuments("ActiveEffect",actor.effects.map(e=>e.id));
      const suffocate=await pack("effects").getDocument(find("earth-suffocate").flags[bp].applyEffects.base.split(".").at(-1));
      await api.applyEffectTemplate(suffocate,actor);
      const restricted=(...flags)=>rollRestricted(actor,()=>api.makeRollContext(actor,null,flags,{kind:"trait"}));
      check(restricted("requires-mouth")&&!restricted("notice"),"Suffocate roll restrictions");
      await actor.deleteEmbeddedDocuments("ActiveEffect",actor.effects.map(e=>e.id));
      await actor.createEmbeddedDocuments("ActiveEffect",maneuverEffects());
      check(restricted("elemental-hurl"),"Normal Disarm");
      const edge=(await pack("edges").getDocuments()).find(e=>e.getFlag(id,"key")==="leg-work");
      await actor.createEmbeddedDocuments("Item",[edge.toObject()]);
      check(!restricted("elemental-hurl"),"Leg Work bypass");
      check(blindMod(["elemental-weapon"])===-1,"Leg Work Disarm penalty");
    } finally {
      await actor.delete();
    }
    return {packets,techniques:techniques.length,barrage:find("elemental-barrage").flags[bt].automation.shapes};
  });
  assert.deepEqual(result,{packets:["5d6x","5d6x","3d6x"],techniques:48,barrage:["cone"]});
  console.log(result);
} finally {
  await browser.close();
}
