import { writeFileSync, mkdirSync } from 'node:fs';
import { buildFullAudioCatalog } from '../src/audio/audioCatalog';
const catalog=buildFullAudioCatalog();const rows=[...new Map(catalog.filter(e=>e.status==='pendiente').map(e=>[e.fileName,{fileName:e.fileName,category:e.category,text:e.spokenText}])).values()];
mkdirSync('ui-audit',{recursive:true});writeFileSync('ui-audit/LEA-audios-pendientes-Muse.json',JSON.stringify(rows,null,2));
const q=(s:string)=>'"'+s.replaceAll('"','""')+'"';writeFileSync('ui-audit/LEA-audios-pendientes-Muse.csv','archivo,categoria,texto\n'+rows.map(r=>[r.fileName,r.category,r.text].map(q).join(',')).join('\n'));console.log('Locuciones pendientes del catálogo por voz: '+rows.length);
