import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PHONOLOGICAL_EXERCISES,DECODABLE_WORDS,ACTIVE_DECODABLE_WORDS} from '../data/curriculum';
import {ORGANIC_ART_KEYS} from '../art/OrganicCardArt';
import {RENDERED_ILLUSTRATION_KEYS} from '../art/EduIllustration';
import {eduMarkup} from '../art/visualAudit';

test('Regresión visual: fija los escenarios actuales y conserva arte no modificado',()=>{
 const snapshots={
  "src/art/RevisedWorldScenes.tsx": "9de901f78ae5b0dfb9a1042589001ce333cd9d2c",
  "src/art/WorldMotifArt.tsx": "40461d7e31782b3783dcd74d12c8213effcc138c",
  "src/art/WorldObjectArt.tsx": "4aeebcf6c96a3259be9cbbd04c062ff997a8b671",
  "src/data/worldMotifs.ts": "b137ba4c7648cfc035c7e1488ca0bbc941bac4a9",
  "src/data/worlds.ts": "b5b512f5f19722bd2a686f5a6a0c85f5e8876ed7",
  "src/data/rewardsCatalog.ts": "37305a87de5128f7fcb3cfec7422ced0052557bd",
  "src/art/WorldScenes32.tsx": "8f46982318a20571e7210a92965589bb6f424f61"
};
 for(const [file,expected] of Object.entries(snapshots)){
  const buffer=readFileSync(file);
  const actual=createHash('sha1').update('blob '+buffer.length+'\0').update(buffer).digest('hex');
  assert.equal(actual,expected,file);
 }
});
test('Preguntas de conteo silábico naturales, sin separar sílabas ni revelar el resultado',()=>{
 const counts=PHONOLOGICAL_EXERCISES.filter(p=>p.kind==='syllableCount');
 assert.equal(counts.length,570);
 for(const p of counts)assert.equal(p.promptSpoken,'¿Cuántas sílabas tiene la palabra '+p.promptWord.toLowerCase()+'?',p.id);
 assert.equal(DECODABLE_WORDS.length,500);
 assert.equal(ACTIVE_DECODABLE_WORDS.length,431);
});
test('Redibujos orgánicos mantienen las claves del banco y producen formas reales',()=>{
 assert.ok(ORGANIC_ART_KEYS.size>=25);
 for(const key of ORGANIC_ART_KEYS){
  assert.ok(RENDERED_ILLUSTRATION_KEYS.has(key),key);
  assert.match(eduMarkup(key),/<(?:path|ellipse)\b/);
 }
});

import { WORLDS } from '../data/worlds';
import { ACTORS } from '../art/RevisedWorldScenes';
 test('Fútbol conserva ID histórico y los actores solicitados están presentes',()=>{assert.equal(WORLDS.ninja.name,'Estadio de Fútbol');assert.equal(WORLDS.ninja.id,'ninja');assert.ok(WORLDS.ninja.objects.includes('balonCampeon'));assert.ok(ACTORS.oceano?.some(a=>a[0]==='cerditoManchas'));assert.ok(ACTORS.oceano?.some(a=>a[0]==='florTropical'&&a[4]==='fall'));assert.ok(ACTORS.sirenas?.some(a=>a[0]==='sirenaPelirroja'));});

import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {WorldScenes32} from '../art/WorldScenes32';
import {CONTINUOUS_DESIGNS,ILLUSTRATED_WORLDS} from '../art/ContinuousLandscape';
import {ORGANIC_WORLD_IDS,organicFrame} from '../art/organic/OrganicScene';
import {hasWorldObjectArt} from '../art/WorldObjectArt';
import {getWorldRewards} from '../data/rewardsCatalog';
import {worldMarkup} from '../art/visualAudit';

test('32 fondos horizontales únicos, sin máscara de paneles y con arte local válido',()=>{
 const ids=Object.keys(WORLDS);
 assert.equal(ids.length,32);
 assert.equal(Object.keys(CONTINUOUS_DESIGNS).length+ILLUSTRATED_WORLDS.length+ORGANIC_WORLD_IDS.length,32);
 const scenes=new Set<string>();
 for(const world of Object.values(WORLDS)){
  for(const aspect of [4/3,16/9,844/390]){
   const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world,isPortrait:false,aspect,reducedMotion:true}));
   assert.ok(scene.includes('data-world-panorama="'+world.id+'"'),world.id);
   assert.equal((scene.match(/data-world-panorama=/g)||[]).length,1,world.id);
   assert.ok(!/data-panorama-original|data-panorama-extensions|<mask\b/.test(scene),world.id);
   assert.ok(!scene.includes('data-missing-world-art'),world.id);
   if(aspect===16/9)scenes.add(scene);
  }
  if((ILLUSTRATED_WORLDS as readonly string[]).includes(world.id)){
   const bytes=readFileSync('public/world-landscape/'+world.id+'.webp');
   assert.equal(bytes.subarray(0,4).toString(),'RIFF');
   assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  }
 }
 assert.equal(scenes.size,32);
 for(const d of Object.values(CONTINUOUS_DESIGNS) as {props:readonly (readonly [Parameters<typeof hasWorldObjectArt>[0],...unknown[]])[]}[])for(const prop of d.props)assert.ok(hasWorldObjectArt(prop[0]),prop[0]);
});
test('Hielo sin pingüino en actividades o premios; muñeco con zanahoria, isla sin criatura y menos motivos en móvil',()=>{
 assert.ok(WORLDS.hielo.objects.includes('munecoNieve'));assert.ok(!WORLDS.hielo.objects.includes('pinguino'));
 assert.equal(getWorldRewards('hielo')[3].id,'hielo_r4');assert.equal(getWorldRewards('hielo')[3].objectKind,'munecoNieve');
 assert.ok(hasWorldObjectArt('munecoNieve'));
 assert.equal(getWorldRewards('reinoDragones')[0].id,'reinoDragones_r1');assert.equal(getWorldRewards('reinoDragones')[0].objectKind,'ramoIsla');
 assert.ok(!WORLDS.reinoDragones.objects.includes('amigoIsla'));
 assert.equal(worldMarkup('amigoIsla'),worldMarkup('ramoIsla'));
 const portrait=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.reinoDragones,isPortrait:true,aspect:390/844}));
 const landscape=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.reinoDragones,isPortrait:false,aspect:16/9}));
 assert.equal((portrait.match(/data-island-prop=/g)||[]).length,3);assert.equal((landscape.match(/data-island-prop=/g)||[]).length,7);
 assert.ok(!/data-island-prop="amigoIsla"/.test(portrait+landscape));
});

test('Bosque de las Hadas aprobado: SVG, escala al 50%, pelo azul oscuro y 16 luciérnagas',()=>{
 assert.equal(WORLDS.hadas.name,'Bosque de las Hadas');
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.hadas,isPortrait:false,aspect:16/9}));
 assert.match(scene,/data-organic-scene="hadas"/);
 assert.match(scene,/data-landscape-medium="organic-svg"/);
 assert.doesNotMatch(scene,/<(?:img|image)\b|data-landscape-image=|<script\b/);
 assert.match(scene,/data-landscape-animated="fairy-green" transform="translate\(226 249\) rotate\(0\) scale\(0\.39\)"/);
 assert.match(scene,/data-landscape-animated="fairy-blue" transform="translate\(769 186\) rotate\(0\) scale\(0\.375\)"/);
 assert.match(scene,/data-fairy-hair="dark-blue"[^>]*fill="#344b74"/);
 assert.equal((scene.match(/data-landscape-animated="firefly"/g)||[]).length,16);
 assert.equal((scene.match(/data-landscape-animated="petal"/g)||[]).length,7);
 assert.equal((scene.match(/class="lea-scenery-organic-wingL"/g)||[]).length,2);
 assert.ok(!scene.includes('href="#art-'));
 for(const kind of ['fairy-green','fairy-blue','house','swing','firefly','flower']) assert.ok(scene.includes('data-organic-touch="'+kind+'"'),kind);
 assert.equal((scene.match(/data-fairy-wings=/g)||[]).length,2);
});

test('Marco orgánico adapta bordes sin recortar la altura ni escalar personajes horizontalmente',()=>{
 for(const aspect of [4/3,16/9,20/9,844/390]){
  const f=organicFrame({width:1000,height:562},aspect*690,690);
  const [x,y,w,h]=f.viewBox.split(' ').map(Number);
  assert.ok(Math.abs(w/h-aspect)<1e-8);
  assert.equal(y,0);assert.equal(h,562);
  assert.equal(f.transform('left'), 'translate('+x+' 0)');
  assert.equal(f.transform('right'), 'translate('+(-x)+' 0)');
  assert.ok(!f.transform('left-soft').includes('scale'));
  assert.ok(!f.transform('right-soft').includes('scale'));
 }
});

test('Reino de las Sirenas: escenario orgánico completo y ocho tipos de reacciones',()=>{
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.sirenas,isPortrait:false,aspect:16/9}));
 assert.match(scene,/data-organic-scene="sirenas"/);
 assert.match(scene,/data-landscape-medium="organic-svg"/);
 assert.doesNotMatch(scene,/<(?:img|image)\b|data-landscape-image=|<script\b/);
 assert.match(scene,/data-mermaid-hair="red"/);
 assert.match(scene,/data-mermaid-tail="green"/);
 assert.match(scene,/data-mermaid-top="purple-shells"/);
 assert.equal((scene.match(/data-landscape-animated="fish"/g)||[]).length,8);
 assert.equal((scene.match(/data-landscape-animated="bubble"/g)||[]).length,20);
 assert.equal((scene.match(/data-organic-touch=/g)||[]).length,20);
 assert.match(scene,/data-mermaid-fin="complete"/);
 assert.match(scene,/data-palace-material="shells-and-starfish"/);
 assert.match(scene,/data-palace-reference="scallop-bridge"/);
 assert.equal((scene.match(/data-landscape-animated="lobster"/g)||[]).length,1);
 for(const kind of ['mermaid','fish','turtle','coral','clam','starfish','reef-palace','lobster']) assert.ok(scene.includes('data-organic-touch="'+kind+'"'),kind);
 assert.ok(!scene.includes('href="#art-'));
});

test('Palacio de Hielo: SVG local, nieve, muñeco sin sombrero y seis reacciones',()=>{
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.hielo,isPortrait:false,aspect:16/9}));
 assert.match(scene,/data-organic-scene="hielo"/);
 assert.match(scene,/data-landscape-medium="organic-svg"/);
 assert.doesNotMatch(scene,/<(?:img|image)\b|data-landscape-image=|<script\b/);
 assert.match(scene,/data-ice-palace="crystal"/);
 assert.match(scene,/data-palace-scale="1.28"/);
 assert.equal((scene.match(/data-snowflake-visible="true"/g)||[]).length,20);
 assert.match(scene,/data-organic-touch="winter-princess" data-safe-side="left"/);
 assert.match(scene,/data-organic-touch="winter-moose" data-safe-side="right"/);
 assert.match(scene,/data-organic-touch="snowman" data-safe-side="right"/);
 assert.equal((scene.match(/data-snow-origin="sky"/g)||[]).length,20);
 for(const aspect of [4/3,16/9,20/9]){
  const f=organicFrame({width:1000,height:562},aspect*690,690);
  const [left,,w]=f.viewBox.split(" ").map(Number);
  for(const x of [18,500,982]){
   const shift=Number(f.transform("snow-"+x).match(/translate\(([^ ]+)/)?.[1]);
   assert.ok(Math.abs((x+shift-left)/w-x/1000)<1e-8);
  }
 }
 assert.doesNotMatch(scene,/winter-rabbit/);
 assert.match(scene,/data-snowman-hat="none"/);
 assert.match(scene,/data-snowman-nose="carrot"/);
 assert.equal((scene.match(/data-landscape-animated="snowflake"/g)||[]).length,20);
 assert.equal((scene.match(/data-organic-touch=/g)||[]).length,14);
 for(const kind of ['ice-palace','winter-pine','snowman','winter-princess','ice-crystal','winter-moose']) assert.ok(scene.includes('data-organic-touch="'+kind+'"'),kind);
 assert.ok(!scene.includes('href="#art-'));
});

test('Aventura del Océano: velero crema, cerdito manchado, flores desde el cielo y SVG local',()=>{
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.oceano,isPortrait:false,aspect:16/9}));
 assert.match(scene,/data-organic-scene="oceano"/);
 assert.match(scene,/data-landscape-medium="organic-svg"/);
 assert.doesNotMatch(scene,/<(?:img|image)\b|data-landscape-image=|<script\b/);
 assert.match(scene,/data-ocean-boat="brown-cream"/);
 assert.match(scene,/data-ocean-pig="white-black"/);
 assert.match(scene,/data-pig-style="continuous-organic"/);
 assert.match(scene,/data-ocean-rooster="yellow-blue-red"/);
 assert.equal((scene.match(/data-animal-style="storybook"/g)||[]).length,2);
 assert.equal((scene.match(/data-tropical-plant="subtle"/g)||[]).length,6);
 assert.equal((scene.match(/data-landscape-animated="ocean-swell"/g)||[]).length,2);
 assert.match(scene,/data-ocean-sail="cream"/);
 assert.equal((scene.match(/data-flower-origin="sky"/g)||[]).length,16);
 assert.equal((scene.match(/data-organic-touch=/g)||[]).length,14);
 for(const kind of ['ocean-pig','ocean-boat','ocean-palm','ocean-shell','ocean-starfish','flower','ocean-rooster'])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),kind);
 assert.ok(!scene.includes('href="#art-'));
});

test('Bosque de la Torre Encantada: torre visible, camaleón y luces cálidas',()=>{
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.luciernagas,isPortrait:false,aspect:16/9}));
 assert.match(scene,/data-organic-scene="luciernagas"/);
 assert.match(scene,/data-tower-landmark="enchanted"/);
 assert.match(scene,/data-chameleon-color="green"/);
 assert.doesNotMatch(scene,/<(?:img|image)\b|data-landscape-image=|<script\b/);
 assert.equal((scene.match(/data-landscape-animated="tower-lantern"/g)||[]).length,8);
 assert.equal((scene.match(/data-landscape-animated="tower-firefly"/g)||[]).length,40);
 assert.equal((scene.match(/data-organic-touch=/g)||[]).length,58);
 assert.equal((scene.match(/data-firefly-glow="warm"/g)||[]).length,40);
 for(const kind of ['tower-window','chameleon','tower-lantern','tower-firefly','tower-butterfly','flower'])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),kind);
 assert.ok(!scene.includes('href="#art-'));
});

test('Bloque de cuento: cinco escenas SVG originales, referencias aisladas y reacciones',()=>{
 for(const id of ['guerreraDragon','bosque','baile','biblioteca','suenos'] as const){
  const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS[id],isPortrait:false,aspect:16/9}));
  assert.ok(scene.includes('data-organic-scene="'+id+'"'));
  assert.doesNotMatch(scene,/<(?:img|image|script)\b/);
  assert.ok((scene.match(/data-organic-touch=/g)||[]).length>=4);
  assert.ok(!scene.includes('href="#art-'));
  if(id==='baile'){assert.match(scene,/data-organic-touch="storybook-slipper"/);assert.match(scene,/data-organic-touch="storybook-clock"/);}
 }
});

test('Primavera oriental: cerezos, saltamontes azul y dragón original sin guerrera',()=>{
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.guerreraDragon,isPortrait:false,aspect:16/9}));
 assert.match(scene,/data-organic-scene="guerreraDragon"/);
 assert.match(scene,/data-spring-cricket="blue"/);
 assert.match(scene,/data-spring-dragon="original"/);
 assert.match(scene,/data-spring-landmark="pavilion"/);
 assert.match(scene,/data-organic-touch="spring-gong"/);
 assert.equal((scene.match(/data-spring-cherry=/g)||[]).length,2);
 assert.equal((scene.match(/data-organic-touch="spring-lantern"/g)||[]).length,2);
 assert.equal((scene.match(/data-spring-petal="falling"/g)||[]).length,12);
 assert.doesNotMatch(scene,/data-organic-touch="storybook-warrior"|data-organic-touch="storybook-dragon"|<(?:img|image|script)\b/);
});

test('Los cuatro mundos de cuento recuperan su identidad original',()=>{
 const expected={
  bosque:['storybook-apple','storybook-rabbit','storybook-deer','storybook-squirrel'],
  baile:['storybook-clock','storybook-slipper','storybook-chandelier'],
  biblioteca:['storybook-chair','storybook-tea','storybook-book','storybook-candle','storybook-library-clock'],
  suenos:['storybook-sleeping-rabbit','storybook-bridge','storybook-lotus','storybook-star','storybook-rabbit']
 } as const;
 for(const id of Object.keys(expected) as (keyof typeof expected)[]){
  const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS[id],isPortrait:false,aspect:16/9}));
  for(const kind of expected[id])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),id+': '+kind);
  assert.doesNotMatch(scene,/data-organic-touch="storybook-ball-princess"|data-organic-touch="storybook-sleeping-fox"|data-organic-touch="storybook-dream-castle"/);
 }
});

test('Detalles solicitados de bosque y sueños: cabaña, manzanas, aves, castillo y rosas',()=>{
 const forest=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.bosque,isPortrait:false,aspect:16/9}));
 assert.match(forest,/data-forest-cottage="true"/);
 assert.doesNotMatch(forest,/data-organic-touch="storybook-(target|arrow)"/);
 assert.equal((forest.match(/data-organic-touch="storybook-squirrel"/g)||[]).length,2);
 assert.ok((forest.match(/data-organic-touch="storybook-apple"/g)||[]).length>=4);
 assert.equal((forest.match(/class="lea-scenery-organic-bird-flight"/g)||[]).length,3);
 const dream=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.suenos,isPortrait:false,aspect:16/9}));
 assert.match(dream,/data-dream-castle="pastel"/);
 assert.equal((dream.match(/data-dream-rose="falling"/g)||[]).length,10);
 assert.equal((dream.match(/class="lea-scenery-organic-bird-flight"/g)||[]).length,3);
});

test('Mil Estrellas y Arquera: dos escenas orgánicas fieles a sus motivos',()=>{
 const stars=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.milEstrellas,isPortrait:false,aspect:16/9}));
 assert.match(stars,/data-organic-scene="milEstrellas"/);
 assert.match(stars,/data-desert-palace="domes"/);
 assert.match(stars,/data-desert-carpet="woven"/);
 assert.match(stars,/data-desert-lamp="gold"/);
 assert.equal((stars.match(/data-organic-touch="desert-lantern"/g)||[]).length,4);
 const archer=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.arquera,isPortrait:false,aspect:16/9}));
 assert.match(archer,/data-organic-scene="arquera"/);
 assert.match(archer,/data-archer-cottage="woodland"/);
 assert.match(archer,/data-archer-target="true"/);
 assert.equal((archer.match(/data-archer-arrow="horizontal"/g)||[]).length,2);
 assert.match(archer,/data-organic-touch="archer-deer"/);
 for(const scene of [stars,archer]){
  assert.doesNotMatch(scene,/<(?:img|image|script)\b/);
  assert.ok(!scene.includes('href="#art-'));
  const ids=[...scene.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
 }
});
test('Biblioteca: reloj montado y objetos sobre mesas sin cápsula',()=>{
 const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS.biblioteca,isPortrait:false,aspect:16/9}));
 for(const marker of ['data-library-clock-panel','data-library-tea-table','data-library-side-table'])assert.ok(scene.includes(marker));
 assert.equal((scene.match(/data-organic-touch="storybook-book"/g)||[]).length,1);
});

test('Cinco mundos de aventura: SVG local, motivos propios y reacciones',()=>{
 const expected={
  heroes:['hero-shield','hero-glider','hero-spider','hero-car','hero-lantern','hero-banner'],
  trueno:['thunder-hall','thunder-lightning','thunder-hammer','thunder-helmet','thunder-shield'],
  estrellasGuardianes:['guardian-observatory','guardian-rocket','guardian-satellite','guardian-crystal','guardian-star'],
  detectives:['detective-clock','detective-magnifier','detective-car','detective-lamp','detective-bat','detective-clue'],
  robots:['robot-blue','robot-gold','robot-battery','robot-gear','robot-console']
 } as const;
 for(const id of Object.keys(expected) as (keyof typeof expected)[]){
  for(const aspect of [4/3,16/9,844/390]){
   const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS[id],isPortrait:false,aspect}));
   assert.ok(scene.includes('data-organic-scene="'+id+'"'),id);
   assert.doesNotMatch(scene,/<(?:img|image|script)\b/);
   for(const kind of expected[id])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),id+': '+kind);
   const ids=[...scene.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
  }
 }
});

test('Segundo bloque de aventuras: cinco paisajes locales y sus motivos',()=>{
 const expected={
  velocidad:['racing-car-red','racing-car-blue','racing-signal','racing-flag','racing-medal'],
  plataformas:['platform-star','platform-coin','platform-pipe','platform-mushroom','platform-flower'],
  campeones:['champion-cup','champion-banner','champion-medal','champion-car','champion-shell'],
  espacio:['space-rocket','space-satellite','space-telescope','space-shooting-star','space-crystal'],
  dinosaurios:['dino-flier','dino-triceratops','dino-stegosaurus','dino-baby','dino-egg','dino-fern']
 } as const;
 for(const id of Object.keys(expected) as (keyof typeof expected)[]){
  for(const aspect of [4/3,16/9,844/390]){
   const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS[id],isPortrait:false,aspect}));
   assert.ok(scene.includes('data-organic-scene="'+id+'"'),id);
   assert.doesNotMatch(scene,/<(?:img|image|script)\b/);
   for(const kind of expected[id])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),id+': '+kind);
   const ids=[...scene.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
  }
 }
});

test('Tercer bloque de aventuras: cinco paisajes SVG y motivos históricos',()=>{
 const expected={
  juguetes:['toy-bear','toy-train','toy-kite','toy-car','toy-blocks','toy-ball'],
  monstruos:['monster-mint','monster-lilac','monster-door-mint','monster-door-lilac','monster-battery','monster-potion'],
  submarinos:['submarine-yellow','submarine-striped-fish','submarine-puffer','submarine-crab','submarine-shell','submarine-starfish'],
  construccion:['build-crane','build-excavator','build-truck','build-cone','build-helmet','build-bricks'],
  ninja:['soccer-ball','soccer-flag','soccer-cup','soccer-medal']
 } as const;
 for(const id of Object.keys(expected) as (keyof typeof expected)[]){
  for(const aspect of [4/3,16/9,844/390]){
   const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS[id],isPortrait:false,aspect}));
   assert.ok(scene.includes('data-organic-scene="'+id+'"'),id);
   assert.doesNotMatch(scene,/<(?:img|image|script)\b/);
   for(const kind of expected[id])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),id+': '+kind);
   const ids=[...scene.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
   if(id==='ninja')assert.equal((scene.match(/data-soccer-goal="true"/g)||[]).length,2);
  }
 }
});

test('Los 32 mundos tienen SVG orgánico; cinco últimos conservan sus motivos',()=>{
 assert.equal(ORGANIC_WORLD_IDS.length,32);
 assert.equal(new Set(ORGANIC_WORLD_IDS).size,32);
 assert.equal(Object.keys(CONTINUOUS_DESIGNS).length,0);
 const expected={
  deseos:['pond-bridge','pond-frog','pond-lotus-pink','pond-lotus-green','pond-firefly'],
  reinoDragones:['island-hut','island-boat','island-surf','island-ukulele','island-coconut','island-shell','island-starfish','island-bouquet'],
  legendarios:['legendary-headquarters','legendary-hero-blue','legendary-hero-green','legendary-car','legendary-shield'],
  caballeros:['knight-castle','knight-dragon','knight-character','knight-horse','knight-shield'],
  criaturas:['creature-unicorn','creature-dragon','creature-fairy','creature-egg','creature-butterfly','creature-flower']
 } as const;
 for(const id of Object.keys(expected) as (keyof typeof expected)[]){
  for(const aspect of [4/3,16/9,844/390]){
   const scene=renderToStaticMarkup(React.createElement(WorldScenes32,{world:WORLDS[id],isPortrait:false,aspect}));
   assert.ok(scene.includes('data-organic-scene="'+id+'"'),id);
   assert.doesNotMatch(scene,/<(?:img|image|script)\b/);
   for(const kind of expected[id])assert.ok(scene.includes('data-organic-touch="'+kind+'"'),id+': '+kind);
   const ids=[...scene.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
   if(id==='reinoDragones'){assert.equal((scene.match(/data-island-prop=/g)||[]).length,7);assert.doesNotMatch(scene,/amigoIsla/);}
  }
 }
});


import {TRACE_GUIDES,tracePracticePages,sampleTraceStroke,advancePracticeSegment} from '../data/strokes';
test('Trazos: cada guía de las siete categorías es realizable, incluidas palabras de varias letras',()=>{
 const categories=new Set(TRACE_GUIDES.map(g=>g.category));assert.equal(categories.size,7);
 for(const guide of TRACE_GUIDES){
  const pages=tracePracticePages(guide);
  assert.equal(pages.flatMap(p=>p.strokes).length,guide.strokes.length,guide.id);
  assert.equal(pages.length,1,guide.id+' guía completa en una sola hoja');assert.equal(pages[0].label,guide.label);
  for(const page of pages)for(const stroke of page.strokes){
   const pts=sampleTraceStroke(stroke,3);assert.ok(pts.length>=2,guide.id);
   for(const p of pts)assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100,guide.id);
   let hit=advancePracticeSegment(pts,0,stroke[0],stroke[0],10);
   if(pts.length>12)assert.ok(hit<pts.length,guide.id+' no se completa tocando el inicio');
   for(let i=1;i<stroke.length;i++)hit=advancePracticeSegment(pts,hit,stroke[i-1],stroke[i],10);
   assert.equal(hit,pts.length,guide.id+' camino completo');
   assert.equal(advancePracticeSegment(pts,hit,stroke[0],stroke[0],10),hit,guide.id+' conserva final');
  }
 }
});
test('Trazos: levantamientos y salida del área no revierten el avance ni exigen acabar en el punto exacto',()=>{
 const pts=sampleTraceStroke([{x:20,y:20},{x:20,y:80},{x:80,y:80}],3);
 const partial=advancePracticeSegment(pts,0,{x:20,y:20},{x:20,y:48});
 assert.ok(partial>0&&partial<pts.length);
 assert.equal(advancePracticeSegment(pts,partial,{x:90,y:5},{x:95,y:5}),partial);
 let next=advancePracticeSegment(pts,partial,{x:20,y:48},{x:20,y:80});
 next=advancePracticeSegment(pts,next,{x:20,y:80},{x:86,y:80});
 assert.equal(next,pts.length);
 assert.equal(advancePracticeSegment(pts,next,{x:86,y:80},{x:99,y:20}),pts.length);
});

import { computeMemoryGrid, computeBalancedSquareGrid } from './boardLayout';
test('computeMemoryGrid y computeBalancedSquareGrid mantienen proporciones equilibradas sin recorte en 8 resoluciones', () => {
  const viewports: ReadonlyArray<[number, number]> = [
    [528, 210], [600, 240], [700, 240], [800, 260],
    [870, 280], [980, 620], [1220, 650], [1840, 900],
  ];
  for (const totalCards of [4, 6, 8, 10, 12, 16, 20, 24]) {
    for (const [w, h] of viewports) {
      const g = computeMemoryGrid(totalCards, w, h);
      assert.ok(g.cols * g.rows >= totalCards, `${totalCards} @ ${w}x${h}`);
      assert.ok(g.cols * g.cardW + (g.cols - 1) * g.gap <= w + 1, `ancho ${totalCards} @ ${w}x${h}: ${JSON.stringify(g)}`);
      assert.ok(g.rows * g.cardH + (g.rows - 1) * g.gap <= h + 1, `alto ${totalCards} @ ${w}x${h}: ${JSON.stringify(g)}`);
      const ratio = g.cardW / g.cardH;
      assert.ok(ratio >= 0.7 && ratio <= 1.4, `ratio ${ratio} @ ${totalCards} ${w}x${h}`);
      assert.ok(Math.min(g.cardW, g.cardH) >= 34, `muy chica ${totalCards} @ ${w}x${h}: ${JSON.stringify(g)}`);
    }
  }
  for (const count of [4, 6]) {
    for (const [w, h] of viewports) {
      const sq = computeBalancedSquareGrid(count, w, h, 156);
      assert.ok(sq.cols * sq.rows >= count);
      assert.ok(sq.cols * sq.tileSize + (sq.cols - 1) * sq.gap <= w + 1);
      assert.ok(sq.rows * sq.tileSize + (sq.rows - 1) * sq.gap <= h + 1);
      assert.ok(sq.tileSize >= 36 && sq.tileSize <= 156);
    }
  }
});
