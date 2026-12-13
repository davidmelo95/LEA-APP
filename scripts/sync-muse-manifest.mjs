// Run AFTER adding new Muse files to both voice folders. Never rewrites or deletes MP3s.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const manifest='src/audio/recordedFiles.ts';
const names=dir=>readdirSync(dir).filter(f=>f.endsWith('.mp3')).sort();
const female=names('public/audio/femenina-natural'),male=names('public/audio/masculina');
if(JSON.stringify(female)!==JSON.stringify(male))throw Error('Las dos carpetas deben contener los mismos nombres.');
const old=[...readFileSync(manifest,'utf8').matchAll(/"([^"]+\.mp3)"/g)].map(m=>m[1]);
if(old.some(f=>!female.includes(f)))throw Error('No eliminar audios existentes.');
writeFileSync(manifest,'// Archivos presentes en ambas voces Muse; no inferidos.\nexport const MUSE_RECORDED_FILES: ReadonlySet<string> = new Set('+JSON.stringify(female,null,2)+');\n');
console.log('Grabaciones por voz:',female.length);
