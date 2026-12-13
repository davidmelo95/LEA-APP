import {mkdirSync,writeFileSync} from 'node:fs';
import {auditIllustrations,eduMarkup,worldMarkup,terrainMarkup,vocabulary} from '../src/art/visualAudit';
import {WORLD_LIST} from '../src/data/worlds';
import {getWorldRewards} from '../src/data/rewardsCatalog';
import {motifLabel} from '../src/data/worldMotifs';
import {ILLUSTRATION_CATALOG} from '../src/art/illustrationCatalog';
const report=auditIllustrations();
mkdirSync('ui-audit',{recursive:true});
writeFileSync('ui-audit/auditoria-grafica.json',JSON.stringify(report,null,2));
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const shell=(title:string,body:string)=>'<!doctype html><html lang="es"><meta charset="utf-8"><title>'+esc(title)+'</title><style>body{font:16px system-ui;background:#fffdf8;color:#40394b;margin:24px}h1{font-size:24px}h2{font-size:17px}section{break-inside:avoid;margin-bottom:18px}.sheet{display:grid;grid-template-columns:repeat(8,minmax(90px,1fr));gap:8px}.tile{border:1px solid #dfd5e4;background:white;border-radius:9px;padding:6px;display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:100px;text-align:center;overflow-wrap:anywhere}.tile span{font-size:12px}.tile small{font-size:10px;color:#655e6d}.world{display:grid;grid-template-columns:210px 1fr;gap:12px}.world .sheet{grid-template-columns:repeat(5,minmax(80px,1fr))}</style><h1>'+esc(title)+'</h1>'+body+'</html>';
const tile=(markup:string,label:string,key:string)=>'<div class="tile">'+markup+'<span>'+esc(label)+'</span><small>'+esc(key)+'</small></div>';
const sorted=[...vocabulary].sort((a,b)=>a.word.localeCompare(b.word,'es'));
for(let i=0;i<sorted.length;i+=80){
 const page=sorted.slice(i,i+80);
 writeFileSync('ui-audit/vocabulario-'+String(1+i/80).padStart(2,'0')+'.html',shell('Vocabulario ilustrado '+(i+1)+'–'+(i+page.length),'<div class="sheet">'+page.map(w=>tile(eduMarkup(w.artKey),w.word,w.artKey)).join('')+'</div>'));
}
const wordKeys=new Set(vocabulary.map(w=>w.artKey));
const other=report.educational.filter(a=>!wordKeys.has(a.key));
writeFileSync('ui-audit/vocabulario-09.html',shell('Otras ilustraciones educativas', '<div class="sheet">'+other.map(a=>tile(eduMarkup(a.key),a.word??a.key,a.key)).join('')+'</div>'));
for(let i=0;i<WORLD_LIST.length;i+=4){
 const page=WORLD_LIST.slice(i,i+4);
 writeFileSync('ui-audit/motivos-'+String(1+i/4).padStart(2,'0')+'.html',shell('Motivos, actividades y tesoros',page.map(w=>'<section><h2>'+esc(w.name)+'</h2><div class="world">'+terrainMarkup(w)+'<div><h2>Actividades</h2><div class="sheet">'+w.objects.map(k=>tile(worldMarkup(k),motifLabel(k),k)).join('')+'</div><h2>Tesoros</h2><div class="sheet">'+getWorldRewards(w.id).map(r=>tile(worldMarkup(r.objectKind),r.name,r.id)).join('')+'</div></div></div></section>').join('')));
}
const missing=report.educational.filter(a=>!a.registered||!a.drawn);
console.log(JSON.stringify({vocabulary:report.vocabularyCount,decodable:report.decodableCount,educationalKeys:report.educational.length,missing,worlds:report.worlds.length,worldMissing:report.worlds.flatMap(w=>w.missingArt),actorGaps:report.worlds.flatMap(w=>w.actorsMissingFromActivities),activitySlots:report.worlds.reduce((n,w)=>n+w.activities.length,0),rewardSlots:report.worlds.reduce((n,w)=>n+w.rewards.length,0)}));
if(missing.length||report.worlds.some(w=>w.missingArt.length||w.actorsMissingFromActivities.length||!w.terrainDrawn))process.exitCode=1;
