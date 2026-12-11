import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
import {isDeepStrictEqual as equal} from "node:util";

const before = JSON.parse(execFileSync("git",["show","c691d11:content/packs.json"],{maxBuffer:24*1024*1024,encoding:"utf8"}));
const after = JSON.parse(readFileSync(new URL("../content/packs.json",import.meta.url)));
const scalar = value=>!value || typeof value!=="object" || Array.isArray(value);
const trackedRoster = new Set(["Aputik","Azuna Hayase","Meiko","Zairen Inoue","Raezan Kaji","Baijin","Sazana Mori","Oren Tsai","Goro Zheng"]);

function diff(old,next,path=[],out=[]) {
  if (equal(old,next)) return out;
  const byId = (a,b) => Array.isArray(a) && Array.isArray(b) &&
    [...a,...b].length && [...a,...b].every(i=>i && typeof i==="object" && (i._id||i.id));
  if (byId(old,next)) {
    const key=i=>i._id??i.id;
    for (const row of next) diff(old.find(i=>key(i)===key(row)),row,[...path,{id:key(row)}],out);
    for (const row of old) if (!next.some(i=>key(i)===key(row))) diff(row,undefined,[...path,{id:key(row)}],out);
  } else if (!scalar(next) && (!scalar(old) || old===undefined && path.length)) {
    for (const key of new Set([...Object.keys(old??{}),...Object.keys(next)])) diff(old?.[key],next[key],[...path,key],out);
  } else out.push({path,old,next});
  return out;
}

const updates = {};
for (const [name,docs] of Object.entries(after)) {
  for (const next of docs) {
    const old = before[name]?.find(d=>d._id===next._id);
    if (name==="pro-benders" && !trackedRoster.has(next.name)) continue;
    const changes=diff(old,next);
    if (!changes.length) continue;
    (updates[name]??=[]).push({id:next._id,key:next.flags?.["swade-pro-bending"]?.key,name:next.name,
      folder:next.documentName==="Folder",changes});
  }
}
writeFileSync(new URL("../content/rulebook-update.json",import.meta.url),JSON.stringify(updates)+"\n");
