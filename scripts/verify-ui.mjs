import { chromium } from 'playwright';
import { mkdir, writeFile, readdir, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base='http://127.0.0.1:4173';
const worldIds=['sirenas','hielo','hadas','guerreraDragon','bosque','baile','biblioteca','luciernagas','suenos','milEstrellas','oceano','arquera','deseos','reinoDragones','heroes','trueno','estrellasGuardianes','detectives','legendarios','velocidad','robots','plataformas','campeones','espacio','juguetes','dinosaurios','monstruos','submarinos','construccion','ninja','caballeros','criaturas'];
const sizes=[[568,320],[640,360],[844,390],[915,412],[1024,768],[1280,800],[1440,900],[1920,1080]];
const report={checks:[],errors:[],missing:[]};
await mkdir('ui-audit',{recursive:true});
for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,500));}
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
const page=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:1});
page.setDefaultTimeout(8000);
page.on('pageerror',e=>report.errors.push(e.message));
page.on('response',r=>{if(r.status()===404&&!r.url().endsWith('/favicon.ico'))report.missing.push(r.url());});
const groupName=process.env.VERIFY_UI_GROUP||'';
const isWorldsCheck=name=>/^Bloques de cuento y aventura|^Mundo /.test(name);
const isLevelsCheck=name=>/^Auditoría de las once áreas/.test(name);
const matchesGroup=name=>!groupName||(groupName==='worlds'?isWorldsCheck(name):groupName==='levels'?isLevelsCheck(name):groupName==='core'?!isWorldsCheck(name)&&!isLevelsCheck(name):(()=>{throw new Error('VERIFY_UI_GROUP desconocido: '+groupName);})());
const filterRe=process.env.VERIFY_UI_FILTER?new RegExp(process.env.VERIFY_UI_FILTER,'i'):null;
const check=async(name,fn)=>{if(!matchesGroup(name)||(filterRe&&!filterRe.test(name)))return;try{await fn();report.checks.push({name,ok:true});console.log('OK',name);}catch(e){report.checks.push({name,ok:false,error:String(e)});console.error('FAIL',name,String(e));}};
const home=async(world='hadas')=>{await page.goto(base+'/?autostart=1&world='+world);await page.getByTestId('home-screen').waitFor();};
const click=async(name)=>page.getByRole('button',{name}).first().click();
try{
 await check('Pulsación prolongada: sin menú ni selección en la interfaz, edición disponible',async()=>{
  await home();const root=page.getByTestId('home-screen');
  const result=await root.evaluate(el=>{
   const target=el.querySelector('button')||el;
   const dispatch=(node,type)=>!node.dispatchEvent(new Event(type,{bubbles:true,cancelable:true}));
   const input=document.createElement('input');el.appendChild(input);
   try{return {menu:dispatch(target,'contextmenu'),selection:dispatch(target,'selectstart'),style:getComputedStyle(target).userSelect,edit:!dispatch(input,'selectstart'),editStyle:getComputedStyle(input).userSelect};}
   finally{input.remove();}
  });
  assert.deepEqual(result,{menu:true,selection:true,style:'none',edit:true,editStyle:'text'});
 });
 await check('Estudio temático: entrada, familia M, sesiones y progreso común',async()=>{
  await page.setViewportSize({width:844,height:390});await home();
  const original=await page.evaluate(()=>localStorage.getItem('lea_app_db_v2'));
  try{
   await page.getByTestId('open-study-hub').click();await page.locator('[data-study-group="familias"]').click();
   await page.locator('[data-study-topic="family:M"]').click();
   const stage=page.getByTestId('active-gameplay-stage');
   assert.equal(await stage.getAttribute('data-study-topic'),'family:M');assert.equal(await stage.getAttribute('data-study-step'),'listen');
   await page.getByTestId('hud-home').click();await page.getByTestId('exit-confirm-modal').waitFor();await page.getByTestId('exit-stay-btn').click();
   for(let i=0;i<20;i++){
    if(await page.getByTestId('result-continue-btn').count())break;
    const progress=await page.locator('[data-hud-progress]').getAttribute('aria-label');
    const exercise=page.locator('[data-target-syllable]').first();await exercise.waitFor();const target=await exercise.getAttribute('data-target-syllable');
    assert.ok(['ma','me','mi','mo','mu'].includes(target),target);
    await exercise.locator('[data-answer-option="'+target+'"]').first().click();
    await page.waitForFunction(previous=>!!document.querySelector('[data-testid="result-continue-btn"]')||document.querySelector('[data-hud-progress]')?.getAttribute('aria-label')!==previous,progress,{timeout:12000});
   }
   await page.getByTestId('result-continue-btn').waitFor();
   const profile=await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(p=>p.id===db.activeProfileId)});
   assert.equal(profile.topicStudy['family:M'].sessions,1);assert.equal(profile.sessions.at(-1).studyTopicId,'family:M');
   assert.ok(['ma','me','mi','mo','mu'].some(id=>profile.itemMastery[id]?.area==='mono'));
   assert.ok(!profile.completedLevels.some(id=>id.startsWith('study_')));
   await page.getByTestId('result-continue-btn').click();
   assert.equal(await stage.getAttribute('data-study-topic'),'family:M');assert.equal(await stage.getAttribute('data-study-step'),'bubbles');
   await page.screenshot({path:'ui-audit/estudio-familia-m.png'});
  }finally{await page.evaluate(raw=>{if(raw)localStorage.setItem('lea_app_db_v2',raw);else localStorage.removeItem('lea_app_db_v2')},original);await home();}
 });
 await check('Pilotos: movimiento real independiente y preferencia de movimiento reducido',async()=>{
  for(const world of ['hadas','sirenas','hielo']){
   await page.setViewportSize({width:844,height:390});await home(world);
   const actors=page.locator('[data-landscape-animated] [class*="lea-scenery-"],[data-landscape-animated].lea-landscape-fall,[data-landscape-animated].lea-landscape-bubble');
   await actors.first().waitFor({state:'attached'});
   const states=await actors.evaluateAll(nodes=>nodes.map(n=>({name:getComputedStyle(n).animationName,state:getComputedStyle(n).animationPlayState,duration:getComputedStyle(n).animationDuration})));
   assert.ok(states.some(s=>s.name!=='none'&&s.state==='running'&&parseFloat(s.duration)>0),world+JSON.stringify(states));
   await page.emulateMedia({reducedMotion:'reduce'});
   try{assert.ok(await actors.evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')),world);}
   finally{await page.emulateMedia({reducedMotion:'no-preference'});}
  }
 });
 await check('Bosque de las Hadas: escena completa, referencias y personajes sin deformación',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
   await page.setViewportSize({width,height});await home('hadas');
   const art=page.locator('[data-organic-scene="hadas"]');await art.waitFor({state:'attached'});
   assert.equal(await page.locator('[data-landscape-image="hadas"]').count(),0);
   const geometry=await art.evaluate(svg=>{
    const frame=svg.getScreenCTM(),refs=[...svg.querySelectorAll('[href]')].map(n=>n.getAttribute('href'));
    const fairies=[...svg.querySelectorAll('[data-landscape-animated^="fairy-"]')].map(n=>{
     const r=n.getBoundingClientRect(),m=n.getScreenCTM();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,scaleX:Math.hypot(m.a,m.b),scaleY:Math.hypot(m.c,m.d)};
    });
    return {ratio:svg.viewBox.baseVal.width/svg.viewBox.baseVal.height,scaleX:Math.hypot(frame.a,frame.b),scaleY:Math.hypot(frame.c,frame.d),refs:refs.every(ref=>ref.startsWith('#')&&svg.contains(document.getElementById(ref.slice(1)))),fairies};
   });
   assert.ok(geometry.refs,'Referencias SVG rotas');
   assert.ok(Math.abs(geometry.ratio-width/height)<.02);
   assert.ok(Math.abs(geometry.scaleX-geometry.scaleY)<.001);
   assert.equal(geometry.fairies.length,2);
   for(const fairy of geometry.fairies){assert.ok(Math.abs(fairy.scaleX-fairy.scaleY)<.001);assert.ok(fairy.left>=0&&fairy.right<=width&&fairy.top>=0&&fairy.bottom<=height,JSON.stringify(fairy));}
   assert.equal(await art.locator('[data-landscape-animated="firefly"]').count(),16);
   await page.screenshot({path:'ui-audit/bosque-hadas-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:844,height:390});
 });
 await check('Bosque interactivo: alas unidas al cuerpo, reacción a toques y protección de controles',async()=>{
  await page.setViewportSize({width:1920,height:1080});await home('hadas');
  const art=page.locator('[data-organic-scene="hadas"]');
  for(const color of ['green','blue']){
   const fairy=art.locator('[data-organic-touch="fairy-'+color+'"]');
   const body=fairy.locator('.lea-organic-fairy-body');
   assert.equal(await body.count(),1);
   assert.equal(await body.locator('[data-fairy-wings="'+color+'"] path').count(),6);
   assert.ok(await body.evaluate(n=>n.querySelectorAll(':scope > path').length>10),'Cuerpo fuera de grupo');
   assert.equal(await body.locator('[data-organic-anchor]').count(),0);
   const ratio=await body.evaluate(n=>{const wing=n.querySelector('[data-fairy-wings]');return wing.getBBox().width/n.getBBox().width;});
   assert.ok(ratio>.7,'Alas diminutas o separadas');
  }
  const house=art.locator('[data-organic-touch="house"]');
  const box=await house.boundingBox();assert.ok(box);
  await page.mouse.click(box.x+box.width*.48,box.y+box.height*.27);
  await page.waitForFunction(()=>document.querySelector('[data-organic-touch="house"][data-organic-active="true"]'));
  assert.equal(await art.locator('[data-organic-burst="house"]').count(),1);
  await page.waitForFunction(()=>!document.querySelector('[data-organic-active]'));
  // Exercise every reaction with a stage-targeted click at each actor's real current coordinates.
  // Actual pointer input above also covers hit testing through the foreground layout.
  for(const kind of ['fairy-green','fairy-blue','swing','firefly','flower']){
   const fired=await art.evaluate((svg,kind)=>{
    const stage=svg.closest('[data-world-id]');
    for(const actor of svg.querySelectorAll('[data-organic-touch="'+kind+'"]')){
     const moving=actor.querySelector('[class^="lea-scenery-organic-"]')||actor;
     const b=moving.getBoundingClientRect();
     if(b.width<=0||b.height<=0)continue;
     stage.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
     if(actor.dataset.organicActive==='true')return true;
    }
    return false;
   },kind);
   assert.ok(fired,'No reacciona '+kind);
   await page.waitForFunction(k=>!document.querySelector('[data-organic-touch="'+k+'"][data-organic-active]'),kind);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.mouse.click(box.x+box.width*.48,box.y+box.height*.27);
  await page.waitForFunction(()=>document.querySelector('[data-organic-touch="house"][data-organic-active="true"]'));
  assert.equal(await art.locator('[data-organic-burst]').count(),0);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForFunction(()=>!document.querySelector('[data-organic-active]'));
  await page.getByRole('button',{name:'Elegir mundos'}).click();
  await page.getByRole('heading',{name:'Explorar mundos'}).waitFor();
  assert.equal(await art.locator('[data-organic-active]').count(),0);
  await page.setViewportSize({width:844,height:390});await home();
  await page.locator('[data-home-category="writing"]').click();await click(/Trazos suaves/);
  assert.equal(await page.locator('[data-world-id][data-gameplay-mode="true"]').getAttribute('data-ambient-interactions'),'false');
 });
 await check('Sirenas: composición continua, proporciones y reacciones submarinas',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
   await page.setViewportSize({width,height});await home('sirenas');
   const art=page.locator('[data-organic-scene="sirenas"]');await art.waitFor({state:'attached'});
   assert.equal(await page.locator('[data-landscape-image="sirenas"]').count(),0);
   const geometry=await art.evaluate(svg=>{
    const refs=[...svg.querySelectorAll('[href]')].map(n=>n.getAttribute('href'));
    const actor=svg.querySelector('[data-organic-touch="mermaid"]'),b=actor.getBoundingClientRect(),m=actor.getScreenCTM();
    return {refs:refs.every(ref=>ref.startsWith('#')&&svg.contains(document.getElementById(ref.slice(1)))),left:b.left,right:b.right,top:b.top,bottom:b.bottom,x:Math.hypot(m.a,m.b),y:Math.hypot(m.c,m.d)};
   });
   assert.ok(geometry.refs,'Referencia SVG inválida');
   assert.ok(Math.abs(geometry.x-geometry.y)<.001);
   assert.ok(geometry.left>=0&&geometry.right<=width&&geometry.top>=0&&geometry.bottom<=height,JSON.stringify(geometry));
   assert.equal(await art.locator('[data-mermaid-tail="green"]').count(),1);
   assert.equal(await art.locator('[data-palace-material="shells-and-starfish"]').count(),1);
   assert.equal(await art.locator('[data-palace-reference="scallop-bridge"]').count(),1);
   const fin=await art.locator('[data-mermaid-fin="complete"]').evaluate(n=>{const b=n.getBoundingClientRect();return {left:b.left,right:b.right,top:b.top,bottom:b.bottom};});
   assert.ok(fin.left>=0&&fin.right<=width&&fin.top>=0&&fin.bottom<=height,JSON.stringify(fin));
   const lobster=await art.locator('[data-organic-touch="lobster"]').evaluate(n=>{const b=n.getBoundingClientRect();return {left:b.left,right:b.right,top:b.top,bottom:b.bottom};});
   assert.ok(lobster.left>=0&&lobster.right<=width&&lobster.top>=0&&lobster.bottom<=height,JSON.stringify(lobster));
   await page.screenshot({path:'ui-audit/reino-sirenas-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:1920,height:1080});await home('sirenas');
  const art=page.locator('[data-organic-scene="sirenas"]');
  for(const kind of ['mermaid','fish','turtle','coral','clam','starfish','reef-palace','lobster']){
   const fired=await art.evaluate((svg,kind)=>{
    const stage=svg.closest('[data-world-id]');
    for(const actor of svg.querySelectorAll('[data-organic-touch="'+kind+'"]')){
     const moving=actor.querySelector('[class^="lea-scenery-organic-"]')||actor;
     const b=moving.getBoundingClientRect();
     if(b.width<=0||b.height<=0)continue;
     stage.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
     if(actor.dataset.organicActive==='true')return true;
    }
    return false;
   },kind);
   assert.ok(fired,'No reacciona '+kind);
   await page.waitForFunction(k=>!document.querySelector('[data-organic-touch="'+k+'"][data-organic-active]'),kind);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  try{assert.ok(await art.locator('[class*="lea-scenery-organic-"]').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));}
  finally{await page.emulateMedia({reducedMotion:'no-preference'});}
  await page.setViewportSize({width:844,height:390});
 });
 await check('Palacio de Hielo: paisaje vectorial, muñeco y seis reacciones',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
   await page.setViewportSize({width,height});await home('hielo');
   const art=page.locator('[data-organic-scene="hielo"]');await art.waitFor({state:'attached'});
   assert.equal(await page.locator('[data-landscape-image="hielo"]').count(),0);
   assert.equal(await art.locator('[data-ice-palace="crystal"]').count(),1);
   assert.equal(await art.locator('[data-snowman-hat="none"]').count(),1);
   assert.equal(await art.locator('[data-snowman-nose="carrot"]').count(),1);
   assert.equal(await art.locator('[data-landscape-animated="snowflake"]').count(),20);
   assert.equal(await art.locator('[data-snowflake-visible="true"]').count(),20);
   assert.equal(await art.locator('[data-palace-scale="1.28"]').count(),1);
   const geometry=await art.evaluate(svg=>{
    const refs=[...svg.querySelectorAll('[href]')].map(n=>n.getAttribute('href'));
    return {refs:refs.every(ref=>ref.startsWith('#')&&svg.contains(document.getElementById(ref.slice(1)))),actors:['snowman','winter-princess','winter-moose','ice-palace'].map(kind=>{const node=svg.querySelector('[data-organic-touch="'+kind+'"]'),b=node.getBoundingClientRect(),m=node.getScreenCTM();return {kind,left:b.left,right:b.right,top:b.top,bottom:b.bottom,x:Math.hypot(m.a,m.b),y:Math.hypot(m.c,m.d)};})};
   });
   assert.ok(geometry.refs,'Referencia SVG inválida');
   for(const b of geometry.actors){
    assert.ok(Math.abs(b.x-b.y)<.001,JSON.stringify(b));
    assert.ok(b.left>=0&&b.right<=width&&b.top>=0&&b.bottom<=height,JSON.stringify(b));
   }
   const princess=geometry.actors.find(b=>b.kind==='winter-princess'),snowman=geometry.actors.find(b=>b.kind==='snowman'),moose=geometry.actors.find(b=>b.kind==='winter-moose');
   assert.ok(princess.right<width*.25&&snowman.left>width*.55&&snowman.right+width*.015<moose.left,JSON.stringify({width,height,princess,snowman,moose}));
   const snowfall=await art.evaluate(svg=>{
    const nodes=[...svg.querySelectorAll('[data-snow-origin="sky"]')];
    const matrix=svg.getScreenCTM(),left=svg.viewBox.baseVal.x;
    const positions=nodes.map(n=>n.getScreenCTM().e).sort((a,b)=>a-b);
    const animation=nodes[0].firstElementChild.getAnimations()[0];
    const frames=animation?.effect?.getKeyframes()||[];
    return {count:nodes.length,positions,left:matrix.a*left+matrix.e,first:frames[0]?.transform,last:frames.at(-1)?.transform};
   });
   assert.equal(snowfall.count,20);
   assert.ok(snowfall.positions[0]<width*.04&&snowfall.positions.at(-1)>width*.96,JSON.stringify(snowfall));
   assert.ok(await art.locator('[data-snow-origin="sky"]>g').evaluateAll(ns=>ns.every(n=>parseFloat(getComputedStyle(n).animationDuration)>=20)));
   assert.match(snowfall.first||'',/-28px/);assert.match(snowfall.last||'',/590px/);
   const layout=()=>page.evaluate(()=>['[data-testid="home-screen"]','.lea-home-landscape','.lea-bottom-nav'].map(selector=>{const n=document.querySelector(selector),s=getComputedStyle(n);return [s.maxWidth,s.columnGap,s.gridTemplateColumns];}));
   const iceLayout=await layout();await home('hadas');assert.deepEqual(await layout(),iceLayout,'Hielo debe conservar el mismo diseño de menú');
   await home('hielo');
   const nav=await page.locator('nav').boundingBox(),left=await page.locator('.lea-home-welcome').boundingBox(),right=await page.locator('.lea-home-learning').boundingBox();
   assert.ok(nav&&left&&right&&left.x+left.width<=right.x+1&&Math.max(left.y+left.height,right.y+right.height)<=nav.y+2,'El paisaje no debe modificar el menú');
   await page.screenshot({path:'ui-audit/palacio-hielo-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:1920,height:1080});await home('hielo');
  const art=page.locator('[data-organic-scene="hielo"]');
  for(const kind of ['ice-palace','winter-pine','snowman','winter-princess','ice-crystal','winter-moose']){
   const fired=await art.evaluate((svg,kind)=>{
    const stage=svg.closest('[data-world-id]');
    for(const actor of svg.querySelectorAll('[data-organic-touch="'+kind+'"]')){
     const moving=actor.querySelector('[class^="lea-scenery-organic-"]')||actor;
     const b=moving.getBoundingClientRect();
     if(b.width<=0||b.height<=0)continue;
     stage.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
     if(actor.dataset.organicActive==='true')return true;
    }
    return false;
   },kind);
   assert.ok(fired,'No reacciona '+kind);
   await page.waitForFunction(k=>!document.querySelector('[data-organic-touch="'+k+'"][data-organic-active]'),kind);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  try{assert.ok(await art.locator('[class*="lea-scenery-organic-"]').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));}
  finally{await page.emulateMedia({reducedMotion:'no-preference'});}
  await page.setViewportSize({width:844,height:390});
 });
 await check('Aventura del Océano: paisaje continuo, actores y flores de cielo a suelo',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
   await page.setViewportSize({width,height});await home('oceano');
   const art=page.locator('[data-organic-scene="oceano"]');await art.waitFor({state:'attached'});
   assert.equal(await art.locator('[data-ocean-boat="brown-cream"]').count(),1);
   assert.equal(await art.locator('[data-ocean-pig="white-black"]').count(),1);
   assert.equal(await art.locator('[data-ocean-rooster="yellow-blue-red"]').count(),1);
   const durations=await art.locator('[data-flower-origin="sky"]>g').evaluateAll(ns=>ns.map(n=>parseFloat(getComputedStyle(n).animationDuration)));
   assert.ok(durations.every(d=>d>=30));
   const geometry=await art.evaluate(svg=>{
    const refs=[...svg.querySelectorAll('[href]')].map(n=>n.getAttribute('href'));
    const flowers=[...svg.querySelectorAll('[data-flower-origin="sky"]')];
    const positions=flowers.map(n=>n.getScreenCTM().e).sort((a,b)=>a-b);
    const frames=flowers[0].firstElementChild.getAnimations()[0]?.effect?.getKeyframes()||[];
    const actors=['ocean-pig','ocean-boat','ocean-rooster'].map(kind=>{const n=svg.querySelector('[data-organic-touch="'+kind+'"]'),b=n.getBoundingClientRect(),m=n.getScreenCTM();return {kind,left:b.left,right:b.right,top:b.top,bottom:b.bottom,x:Math.hypot(m.a,m.b),y:Math.hypot(m.c,m.d)};});
    return {refs:refs.every(ref=>ref.startsWith('#')&&svg.contains(document.getElementById(ref.slice(1)))),actors,count:flowers.length,positions,first:frames[0]?.transform,last:frames.at(-1)?.transform};
   });
   assert.ok(geometry.refs);assert.equal(geometry.count,16);
   assert.ok(geometry.positions[0]<width*.05&&geometry.positions.at(-1)>width*.95,JSON.stringify(geometry.positions));
   assert.match(geometry.first||'',/-30px/);assert.match(geometry.last||'',/590px/);
   for(const b of geometry.actors){assert.ok(Math.abs(b.x-b.y)<.001);assert.ok(b.left>=0&&b.right<=width&&b.top>=0&&b.bottom<=height,JSON.stringify(b));}
   assert.ok(geometry.actors[0].right<width*.3&&geometry.actors[1].left>width*.6);
   const layout=()=>page.evaluate(()=>['[data-testid="home-screen"]','.lea-home-landscape','.lea-bottom-nav'].map(selector=>{const n=document.querySelector(selector),s=getComputedStyle(n);return [s.maxWidth,s.columnGap,s.gridTemplateColumns];}));
   const oceanLayout=await layout();await home('hadas');assert.deepEqual(await layout(),oceanLayout);
   await home('oceano');await page.screenshot({path:'ui-audit/aventura-oceano-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:1920,height:1080});await home('oceano');
  const art=page.locator('[data-organic-scene="oceano"]');
  for(const kind of ['ocean-pig','ocean-boat','ocean-palm','ocean-shell','ocean-starfish','flower','ocean-rooster']){
   const fired=await art.evaluate((svg,kind)=>{
    const stage=svg.closest('[data-world-id]');
    for(const actor of svg.querySelectorAll('[data-organic-touch="'+kind+'"]')){
     const moving=actor.querySelector('[class^="lea-scenery-organic-"]')||actor;
     const b=moving.getBoundingClientRect();
     if(b.width<=0||b.height<=0)continue;
     stage.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
     if(actor.dataset.organicActive==='true')return true;
    }
    return false;
   },kind);
   assert.ok(fired,'No reacciona '+kind);
   await page.waitForFunction(k=>!document.querySelector('[data-organic-touch="'+k+'"][data-organic-active]'),kind);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  try{assert.ok(await art.locator('[class*="lea-scenery-organic-"]').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));}
  finally{await page.emulateMedia({reducedMotion:'no-preference'});}
  await page.setViewportSize({width:844,height:390});
 });
 await check('Torre Encantada: paisaje vectorial, camaleón y seis reacciones',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
   await page.setViewportSize({width,height});await home('luciernagas');
   const art=page.locator('[data-organic-scene="luciernagas"]');await art.waitFor({state:'attached'});
   assert.equal(await art.locator('[data-tower-landmark="enchanted"]').count(),1);
   assert.equal(await art.locator('[data-chameleon-color="green"]').count(),1);
   assert.equal(await art.locator('[data-landscape-animated="tower-lantern"]').count(),8);
   assert.equal(await art.locator('[data-landscape-animated="tower-firefly"]').count(),40);
   const lights=await art.evaluate(svg=>{
    const flies=[...svg.querySelectorAll('[data-firefly-glow="warm"]')].map(n=>({x:n.getScreenCTM().e,y:n.getScreenCTM().f}));
    const lamps=[...svg.querySelectorAll('[data-organic-touch="tower-lantern"]')].map(n=>({scale:Math.hypot(n.transform.baseVal.getItem(1).matrix.a,n.transform.baseVal.getItem(1).matrix.b),duration:parseFloat(getComputedStyle(n.firstElementChild).animationDuration)}));
    return {flies,lamps};
   });
   assert.ok(lights.lamps.every(n=>n.scale<=.6&&n.duration>=18));
   assert.ok(lights.flies.some(n=>n.x<width*.1)&&lights.flies.some(n=>n.x>width*.9)&&lights.flies.some(n=>n.x>width*.4&&n.x<width*.6));
   assert.ok(lights.flies.some(n=>n.y<height*.2)&&lights.flies.some(n=>n.y>height*.85));
   const geo=await art.evaluate(svg=>{
    const refs=[...svg.querySelectorAll('[href]')].map(n=>n.getAttribute('href'));
    const actors=['chameleon','tower-window'].map(kind=>{const n=svg.querySelector('[data-organic-touch="'+kind+'"]'),b=n.getBoundingClientRect(),m=n.getScreenCTM();return {kind,left:b.left,right:b.right,top:b.top,bottom:b.bottom,x:Math.hypot(m.a,m.b),y:Math.hypot(m.c,m.d)};});
    return {refs:refs.every(ref=>ref.startsWith('#')&&svg.contains(document.getElementById(ref.slice(1)))),actors};
   });
   assert.ok(geo.refs);
   for(const b of geo.actors){assert.ok(Math.abs(b.x-b.y)<.001);assert.ok(b.left>=0&&b.right<=width&&b.top>=0&&b.bottom<=height,JSON.stringify(b));}
   assert.ok(geo.actors[0].right<width*.35&&geo.actors[1].left>width*.65);
   await page.screenshot({path:'ui-audit/torre-encantada-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:1920,height:1080});await home('luciernagas');
  const art=page.locator('[data-organic-scene="luciernagas"]');
  for(const kind of ['tower-window','chameleon','tower-lantern','tower-firefly','tower-butterfly','flower']){
   const fired=await art.evaluate((svg,kind)=>{
    const stage=svg.closest('[data-world-id]');
    for(const actor of svg.querySelectorAll('[data-organic-touch="'+kind+'"]')){
     const moving=actor.querySelector('[class^="lea-scenery-organic-"]')||actor;
     const b=moving.getBoundingClientRect();
     if(b.width<=0||b.height<=0)continue;
     stage.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
     if(actor.dataset.organicActive==='true')return true;
    }
    return false;
   },kind);
   assert.ok(fired,'No reacciona '+kind);
   await page.waitForFunction(k=>!document.querySelector('[data-organic-touch="'+k+'"][data-organic-active]'),kind);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  try{assert.ok(await art.locator('[class*="lea-scenery-organic-"]').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));}
  finally{await page.emulateMedia({reducedMotion:'no-preference'});}
  await page.setViewportSize({width:844,height:390});
 });
 await check('Bloques de cuento y aventura: veintisiete composiciones sin modificar los menús',async()=>{
  for(const id of ['guerreraDragon','bosque','baile','biblioteca','suenos','milEstrellas','arquera','heroes','trueno','estrellasGuardianes','detectives','robots','velocidad','plataformas','campeones','espacio','dinosaurios','juguetes','monstruos','submarinos','construccion','ninja','deseos','reinoDragones','legendarios','caballeros','criaturas']){
   for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
    await page.setViewportSize({width,height});await home(id);
    const art=page.locator('[data-organic-scene="'+id+'"]');await art.waitFor({state:'attached'});
    assert.equal(await page.locator('[data-landscape-image="'+id+'"]').count(),0);
    const valid=await art.evaluate(svg=>[...svg.querySelectorAll('[href]')].every(n=>svg.contains(document.getElementById(n.getAttribute('href').slice(1)))));
    assert.ok(valid,id);
    assert.ok(await art.locator('[data-organic-touch]').count()>=4,id);
    if(id==='guerreraDragon'){
     assert.equal(await art.locator('[data-organic-touch="storybook-warrior"]').count(),0);
     assert.equal(await art.locator('[data-spring-cherry]').count(),2);
     assert.equal(await art.locator('[data-spring-petal="falling"]').count(),12);
     const spring=await art.evaluate(svg=>{
      const actors=['spring-cricket','spring-dragon','spring-gong'].map(kind=>{
       const n=svg.querySelector('[data-organic-touch="'+kind+'"]'),b=n.getBoundingClientRect(),m=n.getScreenCTM();
       return {kind,left:b.left,right:b.right,top:b.top,bottom:b.bottom,sx:Math.hypot(m.a,m.b),sy:Math.hypot(m.c,m.d)};
      });
      const petals=[...svg.querySelectorAll('[data-spring-petal]')].map(n=>parseFloat(getComputedStyle(n.firstElementChild).animationDuration));
      return {actors,petals};
     });
     for(const a of spring.actors){
      assert.ok(a.left>=0&&a.right<=width&&a.top>=0&&a.bottom<=height,JSON.stringify(a));
      assert.ok(Math.abs(a.sx-a.sy)<.001,JSON.stringify(a));
      assert.ok(a.kind==='spring-cricket'?a.left>width*.58:a.right<width*.42,JSON.stringify(a));
     }
     assert.ok(spring.petals.every(t=>t>=30&&t<=42));
    }
    if(id==='milEstrellas'){assert.equal(await art.locator('[data-desert-palace="domes"]').count(),1);assert.equal(await art.locator('[data-desert-lamp="gold"]').count(),1);}
    if(id==='arquera'){assert.equal(await art.locator('[data-archer-arrow="horizontal"]').count(),2);assert.equal(await art.locator('[data-archer-target="true"]').count(),1);}
    if(id==='biblioteca'){assert.equal(await art.locator('[data-library-tea-table]').count(),1);assert.equal(await art.locator('[data-organic-touch="storybook-book"]').count(),1);}
    const markers={heroes:'hero-spider',trueno:'thunder-hammer',estrellasGuardianes:'guardian-rocket',detectives:'detective-clock',robots:'robot-console',velocidad:'racing-car-red',plataformas:'platform-star',campeones:'champion-cup',espacio:'space-rocket',dinosaurios:'dino-triceratops',juguetes:'toy-train',monstruos:'monster-mint',submarinos:'submarine-yellow',construccion:'build-crane',ninja:'soccer-ball',deseos:'pond-frog',reinoDragones:'island-hut',legendarios:'legendary-headquarters',caballeros:'knight-castle',criaturas:'creature-unicorn'};
    if(id==='ninja')assert.equal(await art.locator('[data-soccer-goal="true"]').count(),2);
    if(markers[id])assert.equal(await art.locator('[data-organic-touch="'+markers[id]+'"]').count(),1);
    await page.screenshot({path:'ui-audit/bloque1-'+id+'-'+width+'x'+height+'.png'});
   }
   const art=page.locator('[data-organic-scene="'+id+'"]');
   const fired=await art.evaluate(svg=>{
    const stage=svg.closest('[data-world-id]');
    for(const actor of svg.querySelectorAll('[data-organic-touch]')){
     const moving=actor.querySelector('[class^="lea-scenery-organic-"]')||actor;
     const b=moving.getBoundingClientRect();
     if(b.width<=0||b.height<=0)continue;
     stage.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
     if(actor.dataset.organicActive==='true')return true;
    }
    return false;
   });
   assert.ok(fired,id+' sin respuesta');
   await page.emulateMedia({reducedMotion:'reduce'});
   try{assert.ok(await art.locator('[class*="lea-scenery-organic-"]').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));}
   finally{await page.emulateMedia({reducedMotion:'no-preference'});}
  }
  await page.setViewportSize({width:844,height:390});
 });
 await check('Inicio horizontal: dos columnas, botones y navegación sin superposición',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1280,800]]){
   await page.setViewportSize({width,height});await home();
   const left=await page.locator('.lea-home-welcome').boundingBox(),right=await page.locator('.lea-home-learning').boundingBox(),nav=await page.locator('nav').boundingBox();
   assert.ok(left&&right&&nav);
   assert.ok(left.x+left.width<=right.x+1,'Las columnas se superponen');
   assert.ok(Math.max(left.y+left.height,right.y+right.height)<=nav.y+2,'El menú tapa el contenido');
   await page.screenshot({path:'ui-audit/inicio-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:844,height:390});
 });
 await check('Orientación horizontal: pantalla de giro, actividad conservada y sin fondo vertical',async()=>{
  await home();await page.locator('[data-home-category="writing"]').click();await click(/Trazos suaves/);
  const stage=page.locator('[data-game-stage="escritura"]');await stage.waitFor();const id=await stage.getAttribute('data-trace-id');
  await page.setViewportSize({width:390,height:844});
  await page.getByTestId('rotate-screen').waitFor();await page.locator('[data-scene-world]').waitFor({state:'detached'});
  assert.equal(await page.locator('.lea-landscape-app').getAttribute('inert'),'');
  await page.screenshot({path:'ui-audit/girar-dispositivo.png'});
  await page.setViewportSize({width:844,height:390});await page.getByTestId('rotate-screen').waitFor({state:'detached'});await stage.waitFor();
  assert.equal(await stage.getAttribute('data-trace-id'),id);
 });
 await check('Atrás: selector de mundos, puerta de padres y pantallas anidadas',async()=>{
  await home();
  await page.getByRole('button',{name:'Elegir mundos'}).click();
  await page.getByRole('heading',{name:'Explorar mundos'}).waitFor();
  await page.goBack();
  await page.getByRole('heading',{name:'Explorar mundos'}).waitFor({state:'hidden'});
  await page.getByTestId('home-screen').waitFor();
  await page.getByTestId('open-parent-gate').click();
  await page.getByRole('dialog',{name:'Acceso para padres y madres'}).waitFor();
  await page.goBack();
  await page.getByRole('dialog',{name:'Acceso para padres y madres'}).waitFor({state:'hidden'});
  await page.getByTestId('home-screen').waitFor();
  await page.locator('[data-home-category="reading"]').click();
  await click(/Familias silábicas/);await page.locator('[data-family-progress="M"]').waitFor();
  await page.goBack();await page.getByRole('button',{name:/Familias silábicas/}).first().waitFor();
  await page.goBack();await page.getByTestId('home-screen').waitFor();
  await page.getByRole('button',{name:'Elegir mundos'}).click();
  await page.getByRole('heading',{name:'Explorar mundos'}).waitFor();
  await page.goBack();await page.getByRole('heading',{name:'Explorar mundos'}).waitFor({state:'hidden'});
  await page.getByTestId('home-screen').waitFor();
 });
 await check('Atrás consecutivo desde Abecedario no crea entradas artificiales',async()=>{
  await home();await page.locator('[data-home-category="reading"]').click();
  await click(/Abecedario/);await page.getByRole('button',{name:'Explorar las 27 letras',exact:true}).waitFor();
  const before=await page.evaluate(()=>history.length);
  await page.goBack();await page.getByRole('button',{name:/Abecedario/}).first().waitFor();
  await page.goBack();await page.getByTestId('home-screen').waitFor();
  assert.equal(await page.evaluate(()=>history.length),before);
 });

 await check('Cerrar selectores con sus botones no deja pantallas fantasma en el historial',async()=>{
  await home();
  for(let i=0;i<3;i++){
   await page.getByRole('button',{name:'Elegir mundos'}).click();
   await page.getByRole('heading',{name:'Explorar mundos'}).waitFor();
   await page.getByRole('button',{name:'Cerrar',exact:true}).click();
   await page.waitForFunction(()=>history.state?.depth===1&&!history.state?.overlay);
   await page.getByTestId('open-parent-gate').click();
   await page.getByRole('dialog',{name:'Acceso para padres y madres'}).waitFor();
   await page.getByRole('button',{name:'Volver al juego',exact:true}).click();
   await page.waitForFunction(()=>history.state?.depth===1&&!history.state?.overlay);
  }
  await page.locator('[data-home-category="reading"]').click();
  await click(/Abecedario/);
  await page.goBack();await page.getByRole('button',{name:/Abecedario/}).first().waitFor();
  await page.goBack();await page.getByTestId('home-screen').waitFor();
  assert.equal(await page.evaluate(()=>history.state?.depth),1);
 });
 await check('Inicio vuelve a la entrada raíz y no duplica el camino',async()=>{
  await home();await page.locator('[data-home-category="reading"]').click();
  await click(/Abecedario/);await click(/Explorar las 27 letras/);
  await page.locator('[data-game-stage="abcExplore"]').waitFor();
  await page.getByTestId('hud-back').click();
  await page.getByTestId('exit-confirm-modal').waitFor();await page.getByTestId('exit-confirm-btn').click();
  await page.getByRole('button',{name:'Explorar las 27 letras',exact:true}).waitFor();
  await page.goBack();await page.getByRole('button',{name:/Abecedario/}).first().waitFor();
  await page.goBack();await page.getByTestId('home-screen').waitFor();
  await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
  await page.locator('nav').getByRole('button',{name:'Inicio',exact:true}).click();
  await page.waitForFunction(()=>location.hash==='#home'&&history.state?.depth===1);
  await page.locator('[data-home-category="reading"]').click();
  await page.goBack();await page.getByTestId('home-screen').waitFor();
  assert.equal(await page.evaluate(()=>history.state?.depth),1);
 });

 await check('Atrás en actividad con progreso: permanecer y salir sin premios tardíos',async()=>{
  await home();await page.locator('[data-home-category="reading"]').click();await click(/Familias silábicas/);
  await page.locator('[data-family-progress="M"]').waitFor();
  await click(/^Completa la palabra$/);await page.locator('[data-mono-syllable="ma"]').click();
  const stage=page.locator('[data-game-stage="monoComplete"]');await stage.waitFor();
  await stage.locator('[data-answer-option="ma"]').first().click();
  await page.goBack();
  await page.getByTestId('exit-confirm-modal').waitFor();
  await page.waitForFunction(()=>history.state?.leaView?.kind==='play');
  await page.getByTestId('exit-stay-btn').click();
  await page.getByTestId('active-gameplay-stage').waitFor();
  await page.getByTestId('hud-back').click();
  await page.getByTestId('exit-confirm-modal').waitFor();
  await page.getByTestId('exit-confirm-btn').click();
  await page.locator('[data-family-progress="M"]').waitFor();
  await page.waitForTimeout(850);
  assert.equal(await page.getByTestId('session-result-card').count(),0);
  assert.equal(await page.getByTestId('active-gameplay-stage').count(),0);
  await page.goBack();await page.getByRole('button',{name:/Familias silábicas/}).first().waitFor();
  await page.goBack();await page.getByTestId('home-screen').waitFor();
 });
 await check('Android simulado: color solicitado negro durante cambios de mundo',async()=>{
  const android=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 16; moto edge 60 neo) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36'});
  try{
   for(const world of ['sirenas','baile','ninja']){
    await android.goto(base+'/?autostart=1&world='+world);
    await android.getByTestId('home-screen').waitFor();
    await android.waitForFunction(()=>document.querySelector('meta[name="theme-color"]')?.content==='#000000');
    assert.equal(await android.locator('.lea-system-inset').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)');
    assert.equal(await android.locator('html').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)');
   }
  }finally{await android.close();}
 });
 await check('Manifiesto PWA: barra nativa solicitada en negro',async()=>{
  await home();const href=await page.locator('link[rel="manifest"]').getAttribute('href');
  assert.ok(href);const manifest=await page.evaluate(async href=>await (await fetch(href)).json(),href);
  assert.equal(manifest.theme_color,'#000000');
  assert.equal(manifest.background_color,'#000000');
  assert.equal(manifest.orientation,'landscape');assert.equal(manifest.display,'fullscreen');
  for(const icon of manifest.icons){assert.match(icon.src,/lea-launcher/);const png=await page.evaluate(async src=>{const bytes=new Uint8Array(await (await fetch(src)).arrayBuffer());return {magic:Array.from(bytes.slice(0,8)),hasTransparency:new TextDecoder().decode(bytes).includes('tRNS')}},icon.src);assert.deepEqual(png.magic,[137,80,78,71,13,10,26,10]);if(icon.purpose==='monochrome')assert.ok(png.hasTransparency,'Monochrome icon must have a transparent mask');}
  assert.equal(await page.locator('.lea-system-inset').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(0, 0, 0)');
 });
 await check('Tarjetas: palabra visible, botón de escucha separado y controles dentro de pantalla',async()=>{
  await page.setViewportSize({width:844,height:390});await home();await page.locator('[data-home-category="reading"]').click();await click(/Vocales y sonidos/);
  const phon=page.locator('[data-game-stage="phonological"]');await phon.waitFor();
  assert.ok(await phon.locator('.lea-picture-label').first().innerText());
  assert.ok(await phon.locator('.lea-audio-pill').count()>0);
  const choices=phon.locator('[data-answer-option]:has(svg[data-art-key])');
  assert.ok(await choices.evaluateAll(nodes=>nodes.every(n=>n.querySelector('.lea-picture-label')?.textContent?.trim())));
  await phon.locator('.lea-audio-pill').first().click();
  for(const [width,height] of [[568,320],[640,360],[844,390]]){
   await page.setViewportSize({width,height});await page.waitForTimeout(100);
   const bounds=await phon.locator('.lea-picture-label,.lea-audio-pill').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};}));
   assert.ok(bounds.every(b=>b.x>=-1&&b.y>=-1&&b.right<=width+1&&b.bottom<=height+1),JSON.stringify(bounds));
   await page.screenshot({path:'ui-audit/tarjetas-fonologia-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:844,height:390});await home();await page.locator('[data-home-category="reading"]').click();await click(/Formar palabras/);
  const word=page.locator('[data-game-stage="buildWord"]');await word.waitFor();
  assert.ok(await word.locator('.lea-picture-label').first().innerText());
  assert.ok(await word.locator('.lea-audio-pill').count()>0);
  await page.screenshot({path:'ui-audit/tarjeta-palabra.png'});
  await home();
 });
 await check('Abecedario: navegación y 27 letras',async()=>{
  await home();await page.locator('[data-home-category="reading"]').click();await click(/Abecedario/);await click(/Explorar las 27 letras/);
  await page.locator('[data-game-stage="abcExplore"]').waitFor();
  assert.equal(await page.locator('.lea-alphabet-card').count(),27);
 });
 if(await page.locator('[data-game-stage="abcExplore"]').count()){
  for(const [width,height] of sizes)await check('Abecedario '+width+'x'+height,async()=>{
   await page.setViewportSize({width,height});await page.waitForTimeout(120);
   const bounds=await page.locator('.lea-alphabet-card').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,r:r.right,b:r.bottom,w:r.width,h:r.height};}));
   await page.screenshot({path:'ui-audit/abc-'+width+'x'+height+'.png'});
   assert.equal(bounds.length,27);
   assert.ok(await page.locator('.lea-alphabet-card').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).backgroundColor==='rgb(255, 255, 255)')),'las tarjetas deben ser blancas');
   assert.ok(bounds.every(b=>b.x>=-1&&b.y>=-1&&b.r<=width+1&&b.b<=height+1&&b.w>0&&b.h>0),JSON.stringify(bounds.filter(b=>b.b>height+1||b.r>width+1||b.w<=0||b.h<=0)));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+2),'hay scroll vertical');
  });
 }
 await page.setViewportSize({width:844,height:390});
 await check('Trazo: no terminar antes del final',async()=>{
  await home();await page.locator('[data-home-category="writing"]').click();await click(/Trazos suaves/);
  const stage=page.locator('[data-game-stage="escritura"]');await stage.waitFor();
  const strokes=JSON.parse(await stage.getAttribute('data-trace-strokes'));
  const canvas=stage.locator('canvas');const rect=await canvas.boundingBox();assert.ok(rect);
  const xy=p=>[rect.x+rect.width*p.x/100,rect.y+rect.height*p.y/100];
  const first=strokes[0];await page.mouse.move(...xy(first[0]));await page.mouse.down();
  await page.mouse.move(...xy(first[1]),{steps:20});
  assert.ok(Number(await stage.getAttribute('data-trace-progress'))<100);
  for(const p of first.slice(2))await page.mouse.move(...xy(p),{steps:24});
  assert.ok(Number(await stage.getAttribute('data-trace-progress'))<100,'éxito antes de levantar dedo');
  await page.mouse.up();
  for(const stroke of strokes.slice(1)){await page.mouse.move(...xy(stroke[0]));await page.mouse.down();for(const p of stroke.slice(1))await page.mouse.move(...xy(p),{steps:30});await page.mouse.up();}
  assert.equal(await stage.getAttribute('data-trace-progress'),'100');
  await page.screenshot({path:'ui-audit/trazo.png'});
 });
 await check('Trazos: palabra completa y reanudar con lápiz',async()=>{
  await home();await page.locator('[data-home-category="writing"]').click();await page.locator('[data-category-item="silabas"]').click();
  const stage=page.locator('[data-game-stage="escritura"]');await stage.waitFor();
  const pages=Number(await stage.getAttribute('data-trace-pages'));assert.equal(pages,1);
  const strokes=JSON.parse(await stage.getAttribute('data-trace-checkpoints'));
  const rect=await stage.locator('canvas').boundingBox();assert.ok(rect);
  const xy=p=>[rect.x+rect.width*p.x/100,rect.y+rect.height*p.y/100];
  let lifted=false;
  for(let s=0;s<strokes.length;s++){
   const cursor=JSON.parse(await stage.getAttribute('data-trace-cursor'));assert.equal(cursor.stroke,s,'orden de trazos');
   const stroke=strokes[s];const before=Number(await stage.getAttribute('data-trace-progress'));
   const cut=!lifted&&stroke.length>=12?Math.floor(stroke.length/2):stroke.length-1;
   await page.mouse.move(...xy(stroke[cursor.point]??stroke[0]));await page.mouse.down();
   for(const pt of stroke.slice(cursor.point+1,cut+1))await page.mouse.move(...xy(pt),{steps:2});
   await page.mouse.up();
   assert.ok(Number(await stage.getAttribute('data-trace-progress'))>=before);
   if(cut<stroke.length-1){
    lifted=true;
    const next=JSON.parse(await stage.getAttribute('data-trace-cursor'));
    if(next.stroke===s){await page.mouse.move(...xy(stroke[Math.min(next.point,stroke.length-1)]));await page.mouse.down();for(const pt of stroke.slice(next.point+1))await page.mouse.move(...xy(pt),{steps:2});await page.mouse.up();}
   }
  }
  assert.equal(await stage.getAttribute('data-trace-progress'),'100');
 });
 await check('Laberinto: arrastre continuo, paredes y tesoro',async()=>{
  await page.setViewportSize({width:1024,height:600});await home();await page.locator('[data-home-category="games"]').click();await page.locator('[data-category-item="logica"]').click();await page.locator('[data-activity-card="maze"]').click();
  const board=page.locator('.lea-maze-board');await board.waitFor();
  const cells=await board.locator('[data-maze-cell]').evaluateAll(nodes=>nodes.map(n=>({id:Number(n.dataset.mazeCell),links:n.dataset.mazeOpen.split(',').filter(Boolean).map(Number),x:n.getBoundingClientRect().x+n.getBoundingClientRect().width/2,y:n.getBoundingClientRect().y+n.getBoundingClientRect().height/2})));
  const goal=cells.length-1,queue=[[0]],seen=new Set([0]);let path;
  while(queue.length){const p=queue.shift(),last=p.at(-1);if(last===goal){path=p;break}for(const n of cells[last].links){if(!seen.has(n)){seen.add(n);queue.push([...p,n])}}}
  assert.ok(path&&path.length>2);assert.equal(seen.size<=cells.length,true);
  await page.mouse.move(cells[0].x,cells[0].y);await page.mouse.down();
  for(const id of path.slice(1))await page.mouse.move(cells[id].x,cells[id].y,{steps:5});
  await page.mouse.up();await board.locator('[data-maze-cell="'+goal+'"][data-maze-current="true"]').waitFor();
  await page.screenshot({path:'ui-audit/laberinto-arrastre.png'});
  await page.setViewportSize({width:844,height:390});
 });
 await check('Trazos de dos cifras y escritura de oraciones en espacios',async()=>{
  await home();await page.locator('[data-home-category="writing"]').click();await page.getByRole('button',{name:'Números del 10 al 99',exact:true}).click();
  const trace=page.locator('[data-game-stage="escritura"]');await trace.waitFor();assert.match(await trace.getAttribute('data-trace-id'),/^num_[1-9][0-9]$/);assert.equal(await trace.getAttribute('data-trace-pages'),'1');
  assert.equal(await trace.getByRole('button',{name:'Color arcoíris',exact:true}).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:'ui-audit/trazo-dos-cifras.png'});
  await home();await page.locator('[data-home-category="writing"]').click();await page.getByRole('button',{name:'Completa oraciones',exact:true}).click();
  const stage=page.locator('[data-game-stage="writing-text"]');await stage.waitFor();assert.ok(await stage.locator('[data-writing-blank]').count());assert.ok(await stage.locator('svg[role="img"]').count());
  const cell=stage.locator('.lea-writing-ink').first();const size=await cell.boundingBox();assert.ok(size&&size.width>=64&&size.height>=72,JSON.stringify(size));
  await stage.getByRole('button',{name:'Revisar',exact:true}).click();assert.ok(await stage.locator('[data-uncertain="true"]').count());
  await stage.getByRole('button',{name:/Usar teclado para letra/}).first().click();assert.ok(await stage.locator('.lea-writing-letter-input').count());
  await stage.getByRole('button',{name:'Teclado',exact:true}).click();
  const first=stage.locator('input').first();await first.fill('ZZZZ');await stage.getByRole('button',{name:'Revisar',exact:true}).click();assert.ok((await stage.getByRole('status').innerText()).length);
  if(await stage.getByRole('button',{name:'Ver ayuda',exact:true}).isEnabled()){await stage.getByRole('button',{name:'Ver ayuda',exact:true}).click();const blanks=stage.locator('[data-writing-blank]');for(let i=0;i<await blanks.count();i++){const b=blanks.nth(i);await b.locator('input').fill((await b.locator('div.text-center').innerText()).toLowerCase());}await stage.getByRole('button',{name:'Revisar',exact:true}).click();await stage.getByText('¡Muy bien escrito!',{exact:true}).waitFor();}
  await page.screenshot({path:'ui-audit/escritura-oraciones.png'});
 });
 await check('Trazos: controles y papel completos al girar a tablet',async()=>{
  await home();await page.locator('[data-home-category="writing"]').click();await click(/Trazos suaves/);
  const stage=page.locator('[data-game-stage="escritura"]');await stage.waitFor();
  const id=await stage.getAttribute('data-trace-id');
  for(const [width,height] of [[844,390],[1024,768],[1280,800]]){
   await page.setViewportSize({width,height});await page.locator('.lea-trace-wide').waitFor();await page.waitForTimeout(160);
   assert.equal(await stage.getAttribute('data-trace-id'),id);
   const box=await stage.boundingBox();assert.ok(box);
   const elements=await stage.locator('canvas,[data-trace-dock],button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {name:n.getAttribute('aria-label')||n.textContent||n.tagName,x:r.x,y:r.y,r:r.right,b:r.bottom,w:r.width,h:r.height};}));
   assert.ok(elements.every(e=>e.w>0&&e.h>0&&e.x>=box.x-2&&e.y>=box.y-2&&e.r<=box.x+box.width+2&&e.b<=box.y+box.height+2),JSON.stringify(elements));
   const canvas=await stage.locator('canvas').boundingBox();assert.ok(Math.abs(canvas.width/canvas.height-1.2)<.04,JSON.stringify(canvas));
   const pixels=await stage.locator('canvas').evaluate(n=>{const b=n.getBoundingClientRect(),dpr=devicePixelRatio;return {w:n.width,h:n.height,expectedW:Math.round(b.width*dpr),expectedH:Math.round(b.height*dpr)}});
   assert.equal(pixels.w,pixels.expectedW,JSON.stringify(pixels));assert.equal(pixels.h,pixels.expectedH,JSON.stringify(pixels));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await page.screenshot({path:'ui-audit/trazo-'+width+'x'+height+'.png'});
  }
  const cdp=await page.context().newCDPSession(page);
  try{
   await cdp.send('Emulation.setDeviceMetricsOverride',{width:1024,height:768,deviceScaleFactor:2,mobile:false});
   await page.waitForFunction(()=>{const n=document.querySelector('[data-game-stage="escritura"] canvas');if(!n)return false;const b=n.getBoundingClientRect();return devicePixelRatio===2&&n.width===Math.round(b.width*2)&&n.height===Math.round(b.height*2)});
   assert.equal(await stage.getAttribute('data-trace-id'),id);
   await page.screenshot({path:'ui-audit/trazo-hidpi.png'});
  }finally{await cdp.send('Emulation.clearDeviceMetricsOverride');await cdp.detach()}
  await page.setViewportSize({width:844,height:390});
 });
 await check('Estrellas: sin recorte',async()=>{
  await home();await page.locator('[data-home-category="math"]').click();await click(/Burbujas mágicas y números/);await click(/Estrellas de números/);
  const stage=page.getByTestId('magical-star-stage');await stage.waitFor();
  await page.waitForTimeout(400);
  const items=stage.locator('[data-testid^="floating-star-"]');assert.ok(await items.count()>=3);
  const box=await stage.boundingBox();const stars=await items.evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,r:r.right,b:r.bottom,bg:getComputedStyle(n).backgroundColor};}));
  assert.ok(stars.every(s=>s.x>=box.x-2&&s.y>=box.y-2&&s.r<=box.x+box.width+2&&s.b<=box.y+box.height+2),JSON.stringify(stars));
  await page.screenshot({path:'ui-audit/estrellas.png'});
 });
 await check('Estrellas de suma: sin recorte',async()=>{
  await home();await page.locator('[data-home-category="math"]').click();await click(/^Sumas/);await click(/Estrellas de suma/);
  const stage=page.getByTestId('magical-star-stage');await stage.waitFor();
  await page.waitForTimeout(400);
  const items=stage.locator('[data-testid^="floating-star-"]');assert.ok(await items.count()>=3);
  const box=await stage.boundingBox();const stars=await items.evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,r:r.right,b:r.bottom,bg:getComputedStyle(n).backgroundColor};}));
  assert.ok(stars.every(s=>s.x>=box.x-2&&s.y>=box.y-2&&s.r<=box.x+box.width+2&&s.b<=box.y+box.height+2),JSON.stringify(stars));
  await page.screenshot({path:'ui-audit/estrellas-suma.png'});
  const equation=await page.locator('.lea-math-pill').innerText(),nums=equation.match(/\d+/g).map(Number);
  assert.ok(nums.length>=2,equation);const target=nums[0]+nums[1];
  await stage.getByTestId('floating-star-'+target).click({force:true});
  const correct=stage.locator('[data-star-correct="true"]');await correct.waitFor();assert.equal(await correct.count(),1);
  assert.equal(await correct.locator('.lea-star-success-rays i').count(),8);
  await page.screenshot({path:'ui-audit/estrella-acierto.png'});
 });
 await check('Luna y preferencias persistentes de mundos',async()=>{
  await home();
  assert.equal(await page.locator('[data-companion-costume] svg').count(),1);
  await click('Elegir mundos');await page.locator('[data-world-preference="nino"]').click();
  const boys=worldIds.slice(worldIds.indexOf('heroes')).filter(w=>w!=='criaturas');
  assert.ok(boys.includes(await page.locator('[data-scene-world]').getAttribute('data-scene-world')));
  await click('Cerrar');
  await page.goto(base+'/?autostart=1');await page.getByTestId('home-screen').waitFor();
  assert.ok(boys.includes(await page.locator('[data-scene-world]').getAttribute('data-scene-world')),'preferencia no persistió');
  await click('Elegir mundos');await page.locator('[data-world-preference="nina"]').click();
  const girls=[...worldIds.slice(0,worldIds.indexOf('heroes')),'criaturas'];
  assert.ok(girls.includes(await page.locator('[data-scene-world]').getAttribute('data-scene-world')));
  await click('Cerrar');await page.locator('[data-home-category="math"]').click();await click(/Números y conteo/);
  await page.getByTestId('active-gameplay-stage').waitFor();
  assert.ok(girls.includes(await page.locator('[data-scene-world]').getAttribute('data-scene-world')));
 });
 await check('Aviso offline no cubre controles',async()=>{
  await home();
  await page.evaluate(()=>window.dispatchEvent(new Event('offline')));
  const status=page.getByRole('status').filter({hasText:'Modo sin internet activo'});
  await status.waitFor({state:'attached'});
  const bounds=await status.boundingBox();
  assert.ok(!bounds||(bounds.width<=2&&bounds.height<=2),'aviso offline tapa controles');
  await page.locator('[data-home-category="reading"]').click();
  await page.evaluate(()=>window.dispatchEvent(new Event('online')));
 });
 await check('Aventura: cuatro caminos y etapas de tres niveles',async()=>{
  await home();await page.locator('nav').getByRole('button',{name:'Aventura'}).click();
  await page.getByTestId('adventure-redesign').waitFor();
  assert.equal(await page.locator('[data-adventure-group]').count(),4);
  await page.locator('[data-adventure-group="math"]').click();
  assert.equal(await page.locator('[data-map-area]').count(),3);
  assert.equal(await page.locator('[data-level-card]').count(),3);
  await page.getByRole('button',{name:'Siguiente etapa'}).click();
  assert.equal(await page.locator('[data-level-card]').count(),3);
  await page.screenshot({path:'ui-audit/aventura.png'});
 });
 await check('Tesoros: colecciones, mascotas, vestidor y persistencia',async()=>{
  await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
  await page.getByTestId('collection-menu').waitFor();
  assert.equal(await page.locator('[data-album-tab]').count(),6);
  assert.equal(await page.locator('[data-reward-card]').count(),0);
  await page.locator('[data-album-tab="tesoros"]').click();
  assert.equal(await page.locator('[data-album-section="tesoros"]').count(),1);
  assert.equal(await page.locator('[data-album-tab]').count(),0);
  assert.equal(await page.locator('[data-reward-card]').count(),10);
  await page.getByLabel('Elegir colección de mundo').selectOption('hielo');
  assert.equal(await page.locator('[data-reward-card]').count(),10);
  await page.screenshot({path:'ui-audit/tesoros.png'});
  await page.goBack();await page.getByTestId('collection-menu').waitFor();
  await page.locator('[data-album-tab="mascotas"]').click();
  assert.equal(await page.locator('[data-avatar-option]').count(),4);
  await page.getByRole('button',{name:'Niño',exact:true}).click();
  assert.equal(await page.locator('[data-avatar-option]').count(),4);
  await page.screenshot({path:'ui-audit/mascotas-nino.png'});
  await page.locator('[data-avatar-option="leonLeo"]').click();
  await page.goBack();await page.getByTestId('collection-menu').waitFor();
  await page.locator('[data-album-tab="vestidor"]').click();
  assert.equal(await page.locator('[data-wardrobe-view="items"]').getAttribute('aria-pressed'),'true');
  assert.ok(await page.locator('[data-outfit-option="auto"]').count());
  assert.equal(await page.locator('[data-outfit-option]').count(),1);
  assert.equal(await page.locator('[data-wardrobe-slot] svg').count(),6);
  assert.equal(await page.locator('[data-wearable-id]').count(),49);
  await page.locator('[data-wardrobe-view="outfits"]').click();
  assert.equal(await page.locator('[data-wardrobe-view="outfits"]').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('[data-wearable-id]').count(),0);
  assert.ok(await page.locator('[data-outfit-option]:disabled').count()>0);
  assert.equal(await page.locator('[data-outfit-option]').count(),33);
  assert.ok(await page.locator('.lea-live-dressing').isVisible());
  await page.locator('[data-wardrobe-view="items"]').click();
  await page.screenshot({path:'ui-audit/vestidor.png'});
  await home();
  assert.equal(await page.locator('[data-pet-id]').getAttribute('data-pet-id'),'leonLeo');
  await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
  await page.locator('[data-album-tab="mascotas"]').click();
  await page.getByRole('button',{name:'Niña',exact:true}).click();
  await page.screenshot({path:'ui-audit/mascotas-nina.png'});
  await page.locator('[data-avatar-option="conejitaLuna"]').click();
 });
 await check('Vestidor ampliado: seis prendas combinadas, colores y persistencia',async()=>{
  await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="vestidor"]').click();
  await page.getByTestId('wardrobe-expanded').waitFor();assert.equal(await page.locator('[data-wardrobe-slot]').count(),6);
  for(const slot of ['head','face','clothes','back','neck','hand']){await page.locator('[data-wardrobe-slot="'+slot+'"]').click();await page.locator('[data-wearable-id][data-earned="true"]').first().click();await page.locator('[data-wearable-color="2"]').click();}
  const db=await page.evaluate(()=>JSON.parse(localStorage.getItem('lea_app_db_v2')));const p=db.profiles.find(p=>p.id===db.activeProfileId);
  assert.equal(Object.keys(p.rewardProgress.wardrobe).length,6);
  assert.equal(await page.locator('.lea-live-dressing [data-wearable-fitted]').count(),6);
  await page.locator('[data-wardrobe-slot="head"]').click();await page.locator('[data-wearable-id][data-earned="false"]').first().click();await page.getByRole('button',{name:'Elegir como próximo regalo'}).click();
  assert.ok(await page.getByRole('button',{name:'✓ Mi próximo regalo'}).count());
  await page.screenshot({path:'ui-audit/vestidor-ampliado.png'});
  await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="vestidor"]').click();
  assert.equal(await page.locator('[data-wardrobe-slot]').filter({hasText:'✓'}).count(),6);
  await page.goBack();await page.getByTestId('collection-menu').waitFor();await page.locator('[data-album-tab="casita"]').click();await page.getByTestId('pet-room').waitFor();assert.equal(await page.locator('[data-room-slot]').count(),8);assert.equal(await page.locator('[data-room-slot]:has(svg)').count(),8);assert.equal(await page.locator('[data-furniture-id]').count(),9);await page.screenshot({path:'ui-audit/casita.png'});
  await page.goBack();await page.getByTestId('collection-menu').waitFor();await page.locator('[data-album-tab="logros"]').click();await page.getByTestId('learning-trophies').waitFor();const trophyIds=new Set();for(let n=0;n<40;n++){for(const id of await page.locator('[data-trophy-id]').evaluateAll(ns=>ns.map(el=>el.getAttribute('data-trophy-id'))))trophyIds.add(id);const next=page.getByTestId('learning-trophies').getByRole('button',{name:'Siguiente',exact:true});if(await next.isDisabled())break;await next.click();}assert.equal(trophyIds.size,40);await page.screenshot({path:'ui-audit/trofeos.png'});
  await page.goBack();await page.getByTestId('collection-menu').waitFor();await page.locator('[data-album-tab="estampitas"]').click();await page.getByTestId('sticker-album').waitFor();assert.equal(await page.locator('.lea-sticker-index button').count(),16);await page.screenshot({path:'ui-audit/estampitas.png'});
  await page.goBack();await page.getByTestId('collection-menu').waitFor();await page.locator('nav').getByRole('button',{name:'Aventura'}).click();await page.getByTestId('magic-missions').waitFor();await page.getByTestId('story-shelf').waitFor();await page.screenshot({path:'ui-audit/misiones-cuentos.png',fullPage:true});
 });
 await check('Álbum: deslizar hacia ambos lados, límites y desplazamiento vertical',async()=>{
  await page.setViewportSize({width:844,height:390});await home();
  await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="estampitas"]').click();
  const book=page.locator('.lea-book-wide');await book.waitFor();await book.scrollIntoViewIfNeeded();
  const gesture=async(dx,dy)=>{const b=await book.boundingBox();assert.ok(b);const x=b.x+b.width/2,y=Math.max(20,Math.min(365,b.y+Math.min(b.height/2,100)));await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy,{steps:8});await page.mouse.up()};
  assert.equal(await book.getAttribute('data-album-page'),'1');
  await gesture(-100,0);assert.equal(await book.getAttribute('data-album-page'),'2');await page.waitForTimeout(350);
  await gesture(100,0);assert.equal(await book.getAttribute('data-album-page'),'1');
  await gesture(100,0);assert.equal(await book.getAttribute('data-album-page'),'1');
  await gesture(4,65);assert.equal(await book.getAttribute('data-album-page'),'1');
  assert.equal(await book.evaluate(n=>getComputedStyle(n).touchAction),'pan-y');
  await page.locator('.lea-sticker-index button').last().click();assert.equal(await book.getAttribute('data-album-page'),'4');
  await book.scrollIntoViewIfNeeded();await gesture(-100,0);assert.equal(await book.getAttribute('data-album-page'),'4');
 });
 await check('Vestidor: quitar prenda con primera tarjeta y conservar el resto',async()=>{
  await page.setViewportSize({width:844,height:390});await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="vestidor"]').click();
  const remove=page.locator('[data-remove-wearable="head"]');assert.equal(await page.locator('.lea-wardrobe-items>button').first().getAttribute('data-remove-wearable'),'head');
  await page.locator('[data-wearable-id][data-earned="true"]').first().click();await remove.click();
  assert.equal(await remove.getAttribute('aria-pressed'),'true');
  const p=await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(p=>p.id===db.activeProfileId)});
  assert.equal(p.rewardProgress.wardrobe.head,undefined);
  await page.goBack();await page.getByTestId('collection-menu').waitFor();await page.locator('[data-album-tab="estampitas"]').click();
  assert.equal(await page.locator('[data-sticker-id]').count(),16);
  assert.equal(await page.locator('.lea-book-leaf').count(),2);
 });
 await check('Casita: arrastrar desde catálogo y conservar posición tras recargar',async()=>{
  await page.setViewportSize({width:1280,height:800});await home();
  // Fixture: an already-purchased bed, without weakening the new reward economy.
  const original=await page.evaluate(()=>localStorage.getItem('lea_app_db_v2'));
  try{
  await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));const p=db.profiles.find(p=>p.id===db.activeProfileId);p.rewardProgress.earnedIds=[...new Set([...p.rewardProgress.earnedIds,'shop_room_bed'])];p.updatedAt=Date.now()+10000;db.updatedAt=p.updatedAt;localStorage.setItem('lea_app_db_v2',JSON.stringify(db));});
  await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="casita"]').click();
  const earned=page.locator('[data-furniture-id][data-earned="true"]').first();await earned.scrollIntoViewIfNeeded();const id=await earned.getAttribute('data-furniture-id');
  const b=await earned.boundingBox(),room=await page.locator('.lea-room-preview>svg').boundingBox();assert.ok(b&&room);
  await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(room.x+room.width*.72,room.y+room.height*.62,{steps:12});await page.mouse.up();
  const saved=async()=>page.evaluate(id=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));const p=db.profiles.find(p=>p.id===db.activeProfileId),slot=Object.keys(p.rewardProgress.room).find(k=>p.rewardProgress.room[k]===id);return {slot,pos:p.rewardProgress.roomPositions?.[slot]}},id);
  const before=await saved();assert.ok(before.slot&&before.pos&&before.pos.x>0,JSON.stringify(before));
  await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="casita"]').click();
  assert.deepEqual(await saved(),before);await page.setViewportSize({width:640,height:360});assert.deepEqual(await saved(),before);
  await page.screenshot({path:'ui-audit/casita-arrastre.png'});await page.setViewportSize({width:844,height:390});
  }finally{await page.evaluate(raw=>localStorage.setItem('lea_app_db_v2',raw),original);await home();}
 });
 await check('Vestidor y casita: vista previa visible durante edición móvil',async()=>{
  await home();await page.setViewportSize({width:640,height:360});await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="vestidor"]').click();
  await page.locator('[data-wardrobe-slot="clothes"]').click();await page.locator('[data-wearable-id][data-earned="true"]').first().click();
  await page.locator('[data-wearable-color="1"]').scrollIntoViewIfNeeded();
  const preview=await page.locator('.lea-live-dressing').boundingBox();assert.ok(preview&&preview.y>=-3&&preview.y+preview.height<=360,'vista previa del avatar fuera de pantalla '+JSON.stringify(preview));
  assert.equal(await page.locator('.lea-live-dressing [data-companion-costume]').getAttribute('data-companion-costume'),'personal');
  await page.screenshot({path:'ui-audit/vestidor-movil.png'});
  await page.goBack();await page.getByTestId('collection-menu').waitFor();await page.locator('[data-album-tab="casita"]').click();await page.getByTestId('pet-room').waitFor();assert.equal(await page.locator('[data-room-hotspot]').count(),0);await page.locator('[data-room-slot="lamp"]').click();
  assert.equal(await page.locator('[data-room-slot="lamp"]').getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'Ampliar casita'}).click();assert.equal(await page.getByTestId('pet-room').getAttribute('data-expanded'),'true');assert.ok(await page.locator('.lea-room-catalog').isHidden());await page.getByRole('button',{name:'Volver al catálogo'}).click();assert.equal(await page.getByTestId('pet-room').getAttribute('data-expanded'),'false');
  await page.locator('[data-furniture-id]').first().scrollIntoViewIfNeeded();
  const room=await page.locator('.lea-live-room').boundingBox();assert.ok(room&&room.y>=-3&&room.y+room.height<=360,'vista previa de casita fuera de pantalla '+JSON.stringify(room));
  await page.screenshot({path:'ui-audit/casita-movil.png'});
  await page.setViewportSize({width:844,height:390});
 });
 await check('Actividades visuales, Inicio protegido y abecedario cuadrado',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1280,800]]){
   await page.setViewportSize({width,height});await home();
   await page.locator('[data-home-category="math"]').click();
   await page.locator('[data-category-item="sumas"]').click();
   assert.equal(await page.locator('[data-activity-card="sumVisual"] .lea-activity-drawing svg').count(),2);
   assert.equal(await page.locator('[data-activity-card="sumStars"] .lea-activity-star').count(),2);
   await page.locator('[data-activity-card="sumVisual"] .lea-activity-speak').click();
   assert.equal(await page.locator('[data-activity-card="sumVisual"]').count(),1);
   await page.locator('[data-activity-card="sumVisual"] .lea-activity-launch').click();
   await page.getByTestId('hud-home').click();await page.getByTestId('exit-confirm-modal').waitFor();
   await page.getByTestId('exit-stay-btn').click();assert.equal(await page.getByTestId('active-gameplay-stage').count(),1);
   await page.getByTestId('hud-home').click();await page.getByTestId('exit-confirm-btn').click();await page.getByTestId('home-screen').waitFor();
   await page.locator('[data-home-category="reading"]').click();
   await page.locator('[data-category-item="abc"]').click();
   await page.locator('[data-activity-card="abcExplore"] .lea-activity-launch').click();
   const tiles=page.locator('.lea-alphabet-card');assert.equal(await tiles.count(),27);
   const rects=await tiles.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,b:r.bottom}}));
   assert.ok(rects.every(r=>Math.abs(r.w-r.h)<=2&&r.b<=height+2),JSON.stringify(rects));
   await page.screenshot({path:'ui-audit/abc-cuadrado-'+width+'x'+height+'.png'});
  }
  await home();await page.setViewportSize({width:844,height:390});
 });
 await check('Colección: proporciones estables al ampliar el ancho',async()=>{
  const measure=async(width,height)=>{await page.setViewportSize({width,height});await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.getByTestId('collection-menu').waitFor();
   const doors=await page.locator('[data-album-tab]').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {width:r.width,height:r.height,ratio:r.width/r.height}}));
   assert.ok(doors.every(b=>b.width>=80&&b.height>=60&&b.ratio>=1.25&&b.ratio<=2.05),JSON.stringify(doors));
   await page.locator('[data-album-tab="vestidor"]').click();
   const tiles=await page.locator('.lea-wardrobe-items>button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {width:r.width,height:r.height}}));
   assert.ok(tiles.length>1&&tiles.every(b=>b.width<=114&&b.height>=b.width*.85),JSON.stringify(tiles));
   await page.goBack();await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="tesoros"]').click();
   const treasures=await page.locator('[data-reward-card]').evaluateAll(ns=>ns.map(n=>{const b=n.getBoundingClientRect();return {width:b.width,height:b.height}}));
   assert.equal(treasures.length,10);assert.ok(treasures.every(b=>b.width<=148&&b.height>=b.width*.95),JSON.stringify(treasures));
   await page.goBack();await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="estampitas"]').click();
   const stamps=await page.locator('.lea-book-stamps .lea-sticker').evaluateAll(ns=>ns.map(n=>{const b=n.getBoundingClientRect();return {width:b.width,height:b.height}}));
   assert.equal(stamps.length,16);assert.ok(stamps.every(b=>b.width/b.height<=1.05),JSON.stringify(stamps));
   return {doors,tiles,treasures,stamps};
  };
  const standard=await measure(1280,800),wide=await measure(1920,800);
  assert.ok(Math.abs(standard.tiles[0].width-wide.tiles[0].width)<=2,'No estirar prendas al aumentar ancho');
  assert.ok(Math.abs(standard.treasures[0].width-wide.treasures[0].width)<=2,'No estirar tesoros al ampliar ancho');
  assert.ok(Math.abs(standard.doors[0].width-wide.doors[0].width)<=2,'Menú de colección estable');
  await measure(640,360);await page.setViewportSize({width:844,height:390});await home();
 });
 await check('Colección: seis salas sin desbordamiento y navegación en varios tamaños',async()=>{
  for(const [width,height] of [[640,360],[844,390],[1024,768],[1280,800],[1920,1080]]){
   await home();await page.setViewportSize({width,height});await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
   await page.getByTestId('collection-menu').waitFor();assert.equal(await page.locator('[data-album-tab] svg').count(),6);
   await page.screenshot({path:'ui-audit/coleccion-menu-'+width+'x'+height+'.png'});
   for(const section of ['tesoros','vestidor','mascotas','casita','logros','estampitas']){
    await page.locator('[data-album-tab="'+section+'"]').click();await page.locator('[data-album-section="'+section+'"]').waitFor();
    assert.equal(await page.locator('[data-album-tab]').count(),0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'desborda '+section+' '+width);
    if(section==='vestidor'||section==='casita'){const box=await page.locator('.lea-editor-preview').boundingBox();assert.ok(box&&box.width>=160&&box.height>=150,JSON.stringify(box));}
    await page.screenshot({path:'ui-audit/coleccion-'+section+'-'+width+'x'+height+'.png'});
    await page.goBack();await page.getByTestId('collection-menu').waitFor();
   }
  }
  await home();await page.setViewportSize({width:844,height:390});
 });
 await check('Diseños aprobados: vestidor, casita y trofeos dentro del área visible',async()=>{
  try {
   for(const [width,height] of [[568,320],[640,360],[740,360],[844,390],[915,412],[1024,768],[1280,800],[1920,1080]]){
    await page.setViewportSize({width,height});await home();await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
    for(const section of ['vestidor','casita','logros']){
     await page.locator('[data-album-tab="'+section+'"]').click();await page.locator('[data-album-section="'+section+'"]').waitFor();
     const panels=section==='logros'?page.getByTestId('learning-trophies'):page.locator('.lea-editor-preview,.lea-editor-catalog');
     const boxes=await panels.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,right:r.right}}));
     assert.ok(boxes.every(b=>b.x>=-2&&b.y>=-2&&b.b<=height+2&&b.right<=width+2&&b.h>0),section+' '+width+'x'+height+' '+JSON.stringify(boxes));
     if(section==='casita'&&width>height){assert.ok(Math.abs(boxes[0].w-boxes[1].w)<=2&&Math.abs(boxes[0].h-boxes[1].h)<=2,JSON.stringify(boxes));}
     if(section==='vestidor'){assert.equal(await page.locator('.lea-wardrobe-filters > *').count(),3);assert.ok(await page.locator('.lea-wardrobe-catalog-body').evaluate(el=>el.clientHeight>0&&getComputedStyle(el).overflowY==='auto'));}
     if(section==='logros'){assert.ok(await page.locator('[data-trophy-id]').count()>0);assert.ok(await page.locator('[data-trophy-id]').evaluateAll(ns=>ns.every(n=>{const r=n.getBoundingClientRect();return r.bottom<=innerHeight+2&&r.right<=innerWidth+2}))); }
     await page.screenshot({path:'ui-audit/aprobado-'+section+'-'+width+'x'+height+'.png'});
     await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
    }
   }
  }finally{await page.setViewportSize({width:844,height:390});await home();}
 });
 await check('Responsividad móvil horizontal y pantalla de giro',async()=>{
  const original=await page.evaluate(()=>localStorage.getItem('lea_app_db_v2'));
  const clearNav=(selectors)=>page.evaluate(sels=>{
   const nav=document.querySelector('.lea-bottom-nav')?.getBoundingClientRect();
   if(!nav)return [];
   const hits=[];
   for(const el of document.querySelectorAll(sels)){
    const r=el.getBoundingClientRect();
    const ox=Math.max(0,Math.min(r.right,nav.right)-Math.max(r.left,nav.left));
    const oy=Math.max(0,Math.min(r.bottom,nav.bottom)-Math.max(r.top,nav.top));
    if(r.width>0&&r.height>0&&ox>8&&oy>6)hits.push({text:(el.innerText||'').trim().slice(0,30),oy:Math.round(oy)});
   }
   return hits;
  },selectors);
  try{
   for(const [width,height] of [[320,568],[360,640],[390,844],[768,1024]]){
    await page.setViewportSize({width,height});await page.goto(base+'/?autostart=1&world=hadas');
    await page.getByTestId('rotate-screen').waitFor();await page.waitForTimeout(120);
    const dim=await page.evaluate(()=>({w:innerWidth,h:innerHeight,sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight}));
    assert.ok(dim.sw<=dim.w+2&&dim.sh<=dim.h+2,'rotate-screen desborda '+width+'x'+height+' '+JSON.stringify(dim));
   }
   await page.setViewportSize({width:390,height:844});await page.getByTestId('rotate-screen').waitFor();
   await page.setViewportSize({width:844,height:390});
   await page.getByTestId('rotate-screen').waitFor({state:'detached'});
   await page.getByTestId('home-screen').waitFor();
   assert.equal(await page.getByTestId('rotate-screen').count(),0);
   for(const [width,height] of [[568,320],[640,360]]){
    await page.setViewportSize({width,height});await home();await page.waitForTimeout(120);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'home horiz '+width+'x'+height);
    assert.deepEqual(await clearNav('.lea-home-welcome, .lea-home-learning'),[],'home solapa nav '+width+'x'+height);
    await page.getByRole('button',{name:'Elegir mundos'}).click();
    await page.getByRole('heading',{name:'Explorar mundos'}).waitFor();
    const wp=await page.locator('.lea-preview-panel').evaluate(el=>{const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,h:innerHeight,ch:el.clientHeight,sh:el.scrollHeight}});
    assert.ok(wp.top>=-2&&wp.bottom<=wp.h+2&&wp.sh<=wp.ch+3,'world-preview '+width+'x'+height+' '+JSON.stringify(wp));
    await page.getByRole('button',{name:'Cerrar',exact:true}).click();
    await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.getByTestId('collection-menu').waitFor();
    assert.deepEqual(await clearNav('[data-album-tab]'),[],'collection-menu solapa nav '+width+'x'+height);
    await page.locator('[data-album-tab="casita"]').click();await page.locator('[data-album-section="casita"]').waitFor();await page.waitForTimeout(120);
    const casita=await page.evaluate(()=>{
     const pr=document.querySelector('.lea-room-preview')?.getBoundingClientRect();
     const svg=document.querySelector('.lea-room-preview > svg');
     const ctm=svg?.getScreenCTM();
     const svgW=ctm?ctm.a*360:0,svgH=ctm?ctm.d*300:0,svgBottom=ctm?ctm.f+svgH:0;
     const pet=document.querySelector('.lea-room-pet')?.getBoundingClientRect();
     const tabsClip=[...document.querySelectorAll('.lea-room-category-tab')].filter(t=>t.scrollWidth>t.clientWidth+2).map(t=>t.textContent?.trim());
     const catH=document.querySelector('.lea-house-catalog-body')?.clientHeight??0;
     const rm=[...document.querySelectorAll('button')].find(b=>b.textContent?.trim()==='Quitar decoración')?.getBoundingClientRect();
     return {lx:pr?Math.abs(pr.width-svgW):99,ly:pr?Math.abs(pr.height-svgH):99,petOver:pet?pet.bottom-svgBottom:99,tabsClip,catH,rmBottom:rm?rm.bottom:999,vh:innerHeight};
    });
    assert.ok(casita.lx<=6&&casita.ly<=6&&casita.petOver<=2&&casita.tabsClip.length===0&&casita.catH>=(height<=320?80:82)&&casita.rmBottom<=casita.vh+2,'casita '+width+'x'+height+' '+JSON.stringify(casita));
    await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
    await page.locator('[data-album-tab="vestidor"]').click();await page.locator('[data-album-section="vestidor"]').waitFor();
    const vest=await page.evaluate(()=>({filters:document.querySelectorAll('.lea-wardrobe-filters > *').length,catH:document.querySelector('.lea-wardrobe-catalog-body')?.clientHeight??0}));
    assert.ok(vest.filters===3&&vest.catH>=80,'vestidor '+width+'x'+height+' '+JSON.stringify(vest));
    await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
    await page.locator('[data-album-tab="logros"]').click();await page.locator('[data-album-section="logros"]').waitFor();
    const tr=await page.locator('[data-trophy-id]').evaluateAll(ns=>({rows:new Set(ns.map(n=>Math.round(n.getBoundingClientRect().top/10))).size,clip:ns.some(n=>{const r=n.getBoundingClientRect();return r.bottom>innerHeight+2||r.right>innerWidth+2})}));
    assert.ok(tr.rows>=2&&!tr.clip,'logros '+width+'x'+height+' '+JSON.stringify(tr));
    await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
    await page.locator('[data-album-tab="mascotas"]').click();await page.locator('[data-album-section="mascotas"]').waitFor();
    const pets=await page.locator('[data-avatar-option]').evaluateAll(ns=>({count:ns.length,rows:new Set(ns.map(n=>Math.round(n.getBoundingClientRect().top/10))).size,fit:ns.every(n=>{const r=n.getBoundingClientRect();return r.bottom<=innerHeight+2&&r.right<=innerWidth+2})}));
    assert.ok(pets.count===4&&pets.rows===1&&pets.fit,'mascotas '+width+'x'+height+' '+JSON.stringify(pets));
    await home();await page.locator('nav').getByRole('button',{name:'Padres'}).click();
    const gate=page.getByRole('dialog',{name:'Acceso para padres y madres'});await gate.waitFor();
    const ag=await gate.locator('.lea-adult-gate-card').evaluate(el=>{const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,h:innerHeight,ch:el.clientHeight,sh:el.scrollHeight}});
    assert.ok(ag.top>=-2&&ag.bottom<=ag.h+2&&ag.sh<=ag.ch+3,'adult-gate '+width+'x'+height+' '+JSON.stringify(ag));
    await gate.getByRole('button',{name:'Volver al juego'}).click();
   }
   await page.evaluate(()=>{
    const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));
    const p=db.profiles.find(p=>p.id===db.activeProfileId);
    p.parentUnlockAllLevels=true;p.fixedMechanicMode=true;p.accessibility.reducedMotion=true;p.updatedAt=Date.now()+10000;db.updatedAt=p.updatedAt;
    localStorage.setItem('lea_app_db_v2',JSON.stringify(db));
   });
   const openLv=async(group,area,n)=>{
    await home();await page.locator('nav').getByRole('button',{name:'Aventura'}).click();
    await page.locator('[data-adventure-group="'+group+'"]').click();await page.locator('[data-map-area="'+area+'"]').click();
    for(let i=0;i<Math.floor((n-1)/3);i++)await page.getByRole('button',{name:'Siguiente etapa'}).click();
    await page.getByRole('button',{name:'Jugar nivel '+n,exact:true}).click();
    await page.getByTestId('active-gameplay-stage').waitFor();
   };
   await openLv('math','sumas',15);
   for(const [width,height] of [[568,320],[640,360]]){
    await page.setViewportSize({width,height});await page.waitForTimeout(160);
    const sum=await page.evaluate(()=>{
     const stars=[...document.querySelectorAll('[data-testid^="floating-star-"], [data-testid^="floating-bubble-"]')];
     const overlaps=[];
     for(let i=0;i<stars.length;i++)for(let j=i+1;j<stars.length;j++){const a=stars[i].getBoundingClientRect(),b=stars[j].getBoundingClientRect(),ox=Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left)),oy=Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));if(ox>4&&oy>4)overlaps.push([stars[i].dataset.testid,stars[j].dataset.testid]);}
     const pet=document.querySelector('.lea-ambient-pet');
     const petClip=pet&&getComputedStyle(pet).visibility!=='hidden'&&pet.getBoundingClientRect().bottom>innerHeight+2;
     return {overlaps,petClip};
    });
    assert.ok(sum.overlaps.length===0&&!sum.petClip,'sumas15 '+width+'x'+height+' '+JSON.stringify(sum));
   }
   await openLv('writing','escritura',15);
   await page.setViewportSize({width:568,height:320});await page.waitForTimeout(140);
   const td=await page.locator('.lea-trace-dock').evaluate(el=>({ch:el.clientHeight,sh:el.scrollHeight}));
   assert.ok(td.sh<=td.ch+3,'trace-dock 568x320 '+JSON.stringify(td));
  }finally{await page.evaluate(raw=>{if(raw)localStorage.setItem('lea_app_db_v2',raw);else localStorage.removeItem('lea_app_db_v2')},original);await page.setViewportSize({width:844,height:390});await home();}
 });
 await check('Iteración 2: premios en celebración, HUD unificado, tarjetas 1:1, mascota libre y juegos adaptativos',async()=>{
  await home();
  const original=await page.evaluate(()=>localStorage.getItem('lea_app_db_v2'));
  try{
   // 1. Real session completion -> ResultCard SVG art, +N stars badge, persistence after reload.
   await page.setViewportSize({width:568,height:320});
   await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));const p=db.profiles.find(p=>p.id===db.activeProfileId);p.fixedMechanicMode=true;p.updatedAt=Date.now()+10000;db.updatedAt=p.updatedAt;localStorage.setItem('lea_app_db_v2',JSON.stringify(db));});
   await home();
   const beforeEarned=await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(p=>p.id===db.activeProfileId).rewardProgress?.earnedIds??[];});
   await page.locator('[data-home-category="reading"]').click();await click(/Familias silábicas/);
   await click(/^Escucha y elige$/);await page.locator('[data-mono-family="M"]').click();
   await page.getByTestId('active-gameplay-stage').waitFor();
   // 9. Unified HUD topbar heights across 4 representative horizontal viewports.
   for(const [width,height] of [[568,320],[740,360],[844,390],[1280,800]]){
    await page.setViewportSize({width,height});await page.waitForTimeout(100);
    const hud=await page.evaluate(()=>{
     const ids=['hud-back','hud-home','hud-hint','hud-audio'];
     const rects={};
     for(const id of ids){const el=document.querySelector('[data-testid="'+id+'"]');if(el){const r=el.getBoundingClientRect();if(r.width>0&&r.height>0)rects[id]={w:r.width,h:r.height};}}
     return rects;
    });
    const heights=Object.values(hud).map(r=>r.h);
    assert.ok(heights.length>=3&&hud['hud-back']&&hud['hud-home'],'HUD incompleto '+JSON.stringify(hud));
    assert.ok(Math.max(...heights)-Math.min(...heights)<=1,'Alturas HUD desiguales '+width+'x'+height+' '+JSON.stringify(hud));
    assert.ok(hud['hud-back'].w>=hud['hud-home'].w*1.35,'Regresar debe ser más ancho '+width+'x'+height+' '+JSON.stringify(hud));
   }
   await page.setViewportSize({width:568,height:320});
   for(let i=0;i<20;i++){
    if(await page.getByTestId('result-continue-btn').count())break;
    const progress=await page.locator('[data-hud-progress]').getAttribute('aria-label');
    const exercise=page.locator('[data-target-syllable]').first();await exercise.waitFor();const target=await exercise.getAttribute('data-target-syllable');
    await exercise.locator('[data-answer-option="'+target+'"]').first().click();
    await page.waitForFunction(previous=>!!document.querySelector('[data-testid="result-continue-btn"]')||document.querySelector('[data-hud-progress]')?.getAttribute('aria-label')!==previous,progress,{timeout:12000});
   }
   await page.getByTestId('result-celebration').waitFor();
   assert.ok(await page.locator('[data-result-reward-kind]').getAttribute('data-result-reward-kind'));
   assert.ok(await page.locator('.lea-result-reward svg').count()>=1);
   const credit=await page.getByTestId('result-credited-stars').innerText();
   assert.match(credit,/^\+\d+ ★$/);
   const afterEarned=await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(p=>p.id===db.activeProfileId).rewardProgress?.earnedIds??[];});
   assert.ok(afterEarned.length>=beforeEarned.length);
   await page.goto(base+'/?autostart=1');await page.getByTestId('home-screen').waitFor();
   const reloadedEarned=await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(p=>p.id===db.activeProfileId).rewardProgress?.earnedIds??[];});
   assert.deepEqual(reloadedEarned,afterEarned,'Premios persistieron tras recargar');

   // 3, 4, 5. Tesoros padding, Vestidor/Conjuntos/Casita 1:1 tiles without visible status labels.
   await page.setViewportSize({width:568,height:320});await home();
   await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="tesoros"]').click();await page.locator('[data-album-section="tesoros"]').waitFor();
   const trPad=await page.locator('.lea-world-treasure-tile').first().evaluate(el=>{const s=getComputedStyle(el);return {l:parseFloat(s.paddingLeft),r:parseFloat(s.paddingRight)};});
   assert.ok(trPad.l>=7&&trPad.r>=7,'Padding horizontal insuficiente en Tesoros '+JSON.stringify(trPad));
   await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
   const checkSquares=async(selector,label)=>{
    const items=await page.locator(selector).evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,text:(n.innerText||'').trim(),aria:n.getAttribute('aria-label')||''};}));
    assert.ok(items.length>0,label+' vacío');
    assert.ok(items.every(i=>Math.abs(i.w-i.h)<=2),label+' no es 1:1 '+JSON.stringify(items.slice(0,3)));
    assert.ok(items.every(i=>!/\b(Ganado|Por ganar|Puesto|Colocado)\b/i.test(i.text)),label+' conserva leyenda de estado '+JSON.stringify(items.filter(i=>/\b(Ganado|Por ganar|Puesto|Colocado)\b/i.test(i.text)).slice(0,3)));
    assert.ok(items.every(i=>i.aria.length>0),label+' sin aria-label');
   };
   await page.locator('[data-album-tab="vestidor"]').click();await page.locator('[data-album-section="vestidor"]').waitFor();
   await checkSquares('[data-wearable-id]','vestidor-items');
   await page.locator('[data-wardrobe-view="outfits"]').click();await page.locator('.lea-outfit-grid').waitFor();
   await checkSquares('.lea-outfit-grid > button','vestidor-outfits');
   assert.ok(await page.locator('.lea-live-dressing').isVisible());
   await page.locator('[data-wardrobe-view="items"]').click();
   await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();

   // 6. Casita 1:1 tiles + draggable pet (normal, expanded clamp, reload & resize).
   await page.setViewportSize({width:1280,height:800});
   await page.locator('[data-album-tab="casita"]').click();await page.getByTestId('pet-room').waitFor();
   await checkSquares('[data-furniture-id]','casita-items');
   const pet=page.locator('[data-room-pet="true"]');
   const readPet=async()=>({x:Number(await pet.getAttribute('data-pet-x')),y:Number(await pet.getAttribute('data-pet-y'))});
   const initialPet=await readPet();
   const roomBox=await page.locator('.lea-room-preview > svg').boundingBox();
   const petBox=await pet.boundingBox();assert.ok(roomBox&&petBox);
   await page.mouse.move(petBox.x+petBox.width/2,petBox.y+petBox.height/2);await page.mouse.down();
   await page.mouse.move(roomBox.x+roomBox.width*.70,roomBox.y+roomBox.height*.28,{steps:10});await page.mouse.up();
   await page.waitForTimeout(80);
   const movedPet=await readPet();
   assert.ok(Math.abs(movedPet.x-initialPet.x)>15||Math.abs(movedPet.y-initialPet.y)>15,'Mascota no se movió '+JSON.stringify({initialPet,movedPet}));
   await page.getByRole('button',{name:'Ampliar casita'}).click();await page.waitForTimeout(80);
   const expRoom=await page.locator('.lea-room-preview > svg').boundingBox();
   const expPet=await pet.boundingBox();assert.ok(expRoom&&expPet);
   await page.mouse.move(expPet.x+expPet.width/2,expPet.y+expPet.height/2);await page.mouse.down();
   await page.mouse.move(expRoom.x+expRoom.width+40,expRoom.y-30,{steps:10});await page.mouse.up();
   await page.waitForTimeout(80);
   const clampedPet=await readPet();
   assert.ok(clampedPet.x>=0&&clampedPet.x<=306&&clampedPet.y>=0&&clampedPet.y<=240,'Mascota fuera de límites '+JSON.stringify(clampedPet));
   await page.getByRole('button',{name:'Volver al catálogo'}).click();
   await page.goto(base+'/?autostart=1');await page.getByTestId('home-screen').waitFor();
   await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.locator('[data-album-tab="casita"]').click();await page.getByTestId('pet-room').waitFor();
   assert.deepEqual(await readPet(),clampedPet,'Posición de mascota no persistió tras recargar');
   await page.setViewportSize({width:640,height:360});await page.waitForTimeout(80);
   assert.deepEqual(await readPet(),clampedPet,'Posición de mascota cambió al redimensionar');

   // 8, 10, 11, 12. Writing illustration visible, dynamic Memorama (12/24), Classify nest, OddOne square.
   await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));const p=db.profiles.find(p=>p.id===db.activeProfileId);p.parentUnlockAllLevels=true;p.fixedMechanicMode=true;p.accessibility.reducedMotion=true;p.updatedAt=Date.now()+10000;db.updatedAt=p.updatedAt;localStorage.setItem('lea_app_db_v2',JSON.stringify(db));});
   await page.setViewportSize({width:568,height:320});await home();
   await page.getByTestId('open-study-hub').click();await page.locator('[data-study-group="escritura"]').click();
   await page.locator('[data-study-topic="writing:text:word:1"]').click();
   await page.locator('[data-game-stage="writing-text"]').waitFor();await page.waitForTimeout(100);
   const artBox=await page.locator('.lea-writing-art svg').first().boundingBox();
   assert.ok(artBox&&artBox.width>0&&artBox.height>0,'Ilustración oculta en Escribe la palabra 568x320 '+JSON.stringify(artBox));
   const openLv=async(group,area,n)=>{
    await home();await page.locator('nav').getByRole('button',{name:'Aventura'}).click();
    await page.locator('[data-adventure-group="'+group+'"]').click();await page.locator('[data-map-area="'+area+'"]').click();
    for(let i=0;i<Math.floor((n-1)/3);i++)await page.getByRole('button',{name:'Siguiente etapa'}).click();
    await page.getByRole('button',{name:'Jugar nivel '+n,exact:true}).click();
    await page.getByTestId('active-gameplay-stage').waitFor();await page.waitForTimeout(120);
   };
   for(const lv of [10,15]){
    await openLv('games','memorama',lv);
    const cards=await page.locator('.lea-memory-board [data-answer-option]').evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,right:r.right,bottom:r.bottom};}));
    const expected=lv===10?12:24;
    assert.equal(cards.length,expected,'Memorama lv '+lv+' cartas');
    assert.ok(cards.every(c=>c.w/c.h>=0.7&&c.w/c.h<=1.42&&c.right<=570&&c.bottom<=322),'Memorama lv '+lv+' desbalanceado/recortado '+JSON.stringify(cards[0]));
   }
   await openLv('games','logica',6);
   assert.equal(await page.locator('.lea-classify-nest').count(),1,'Falta nido en Clasificar');
   assert.ok(await page.locator('.lea-classify-polaroid').count()>=2,'Faltan ejemplos Polaroid en Clasificar');
   assert.equal(await page.locator('.lea-classify-tray').count(),1,'Falta bandeja en Clasificar');
   assert.ok(await page.locator('.lea-classify-card').count()>=2,'Faltan tarjetas de opción en Clasificar');
   await openLv('games','logica',3);
   const oddTiles=await page.locator('.lea-odd-one-tile').evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,right:r.right,bottom:r.bottom};}));
   assert.ok(oddTiles.length>=4&&oddTiles.every(t=>Math.abs(t.w-t.h)<=2&&t.right<=570&&t.bottom<=322),'El diferente no es cuadrado o recorta '+JSON.stringify(oddTiles));
  }finally{await page.evaluate(raw=>{if(raw)localStorage.setItem('lea_app_db_v2',raw);else localStorage.removeItem('lea_app_db_v2')},original);await page.setViewportSize({width:844,height:390});await home();}
 });
 await check('Panel parental reorganizado en siete secciones',async()=>{
  await home();await page.locator('nav').getByRole('button',{name:'Padres'}).click();
  const gate=page.getByRole('dialog',{name:'Acceso para padres y madres'});await gate.waitFor();
  const challenge=await gate.locator('label[for="adult-math-input"]').innerText();const numbers=challenge.match(/\d+/g).map(Number);
  await gate.locator('#adult-math-input').fill(String(numbers[0]+numbers[1]));await gate.getByRole('button',{name:'Entrar',exact:true}).click();
  await page.getByTestId('parent-redesign').waitFor();assert.equal(await page.locator('[data-parent-tab]').count(),8);
  await page.screenshot({path:'ui-audit/padres-menu.png'});
  for(const tab of ['progreso','perfiles','aprendizaje','voz','mundos','accesibilidad','premios','respaldo']){
   await page.locator('[data-parent-tab="'+tab+'"]').click();assert.ok(!(await page.locator('[data-testid="parent-redesign"]').innerText()).includes('img_w_'));await page.screenshot({path:'ui-audit/padres-'+tab+'.png'});await page.getByRole('button',{name:'Todos los ajustes'}).click();
  }
 });
 await check('Padres: volver a bloquear y restaurar una prenda',async()=>{
  await page.locator('[data-parent-tab="premios"]').click();await page.getByTestId('parent-rewards').waitFor();
  await page.getByTestId('parent-rewards').locator('input[type=checkbox][aria-label]').first().check();
  await page.getByTestId('parent-relock-selected').click();await page.getByTestId('parent-confirm-relock').click();
  const read=()=>page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(p=>p.id===db.activeProfileId).rewardProgress.economy.relocked});
  assert.ok(Object.keys(await read()).length>0);await page.getByRole('button',{name:/Por recuperar/}).click();
  await page.getByTestId('parent-rewards').locator('input[type=checkbox][aria-label]').first().check();await page.getByTestId('parent-relock-selected').click();await page.getByTestId('parent-confirm-relock').click();
  assert.equal(Object.keys(await read()).length,0);await page.getByRole('button',{name:'Todos los ajustes'}).click();
 });
 await check('Ayudas por materia persistentes y conteo autónomo o guiado',async()=>{
  const openParent=async()=>{
    await home();await page.locator('nav').getByRole('button',{name:'Padres'}).click();
    const gate=page.getByRole('dialog',{name:'Acceso para padres y madres'});await gate.waitFor();
    const numbers=(await gate.locator('label[for="adult-math-input"]').innerText()).match(/\d+/g).map(Number);
    await gate.locator('#adult-math-input').fill(String(numbers[0]+numbers[1]));await gate.getByRole('button',{name:'Entrar',exact:true}).click();
    await page.locator('[data-parent-tab="aprendizaje"]').click();
    await page.locator('[data-learning-aids]').waitFor();
  };
  const startCount=async()=>{await home();await page.locator('[data-home-category="math"]').click();await click(/Números y conteo/);const stage=page.locator('[data-game-stage="count"]');await stage.waitFor();return stage;};
  await openParent();assert.equal(await page.locator('[data-aid-area]').count(),11);
  await page.locator('select[data-aid-audio="numeros"]').selectOption('independent');
  await page.locator('select[data-aid-visual="numeros"]').selectOption('minimal');
  await page.locator('select[data-aid-audio="mono"]').selectOption('guided');
  await page.screenshot({path:'ui-audit/ayudas-por-materia.png'});
  const independent=await startCount();
  assert.equal(await independent.getAttribute('data-count-audio-enabled'),'false');
  assert.equal(await independent.getAttribute('data-count-total-visible'),'false');
  await independent.locator('.lea-obj-btn').first().click();
  assert.ok(!(await independent.locator('.lea-feedback-bar').innerText()).match(/Contados:\s*\d/));
  assert.equal(await independent.locator('.lea-obj-hit').count(),0);
  await page.screenshot({path:'ui-audit/conteo-autonomo.png'});
  await openParent();
  assert.equal(await page.locator('select[data-aid-audio="mono"]').inputValue(),'guided');
  assert.equal(await page.locator('select[data-aid-visual="numeros"]').inputValue(),'minimal');
  await page.locator('select[data-aid-audio="numeros"]').selectOption('guided');
  await page.locator('select[data-aid-visual="numeros"]').selectOption('guided');
  const guided=await startCount();
  assert.equal(await guided.getAttribute('data-count-audio-enabled'),'true');
  assert.equal(await guided.getAttribute('data-count-total-visible'),'true');
  await guided.locator('.lea-obj-btn').first().click();
  assert.match(await guided.locator('.lea-feedback-bar').innerText(),/Contados:\s*1/);
  await page.screenshot({path:'ui-audit/conteo-guiado.png'});
  await openParent();await click('Restablecer ayudas recomendadas');await home();
 });
 const visualReport=JSON.parse(await readFile('ui-audit/auditoria-grafica.json','utf8'));
 report.worldGeometry=[];
 report.illustrationQuality=[];
 for(const world of worldIds)await check('Mundo '+world+' · escenarios, actividades y tesoros',async()=>{
  const catalog=visualReport.worlds.find(w=>w.id===world);assert.ok(catalog);
  await page.setViewportSize({width:844,height:390});await home(world);
  await page.locator('[data-scene-world="'+world+'"]').waitFor();
  await page.addStyleTag({content:'.lea-theme-actor,.lea-theme-actor *{animation:none!important;transition:none!important}'});
  const theme=await page.locator('meta[name="theme-color"]').getAttribute('content');assert.match(theme,/^#[0-9a-f]{6}$/i);
  for(const [width,height] of [[320,568],[390,844],[844,390],[1024,768],[1280,800]]){
   await page.setViewportSize({width,height});
   const panorama=page.locator('[data-world-panorama="'+world+'"]');
   await panorama.waitFor({state:width>height?'attached':'detached'});await page.waitForTimeout(120);
   if(width>height){assert.equal(await panorama.count(),1);assert.equal(await page.locator('[data-panorama-original], [data-panorama-extensions]').count(),0,'No deben existir paneles laterales ni escenario vertical en horizontal');assert.equal(await page.locator('[data-continuous-world="'+world+'"]').count(),1);const img=page.locator('img[data-landscape-image="'+world+'"]');if(await img.count()){const detail=await img.evaluate(async image=>{await image.decode();const rect=image.getBoundingClientRect(),style=getComputedStyle(image);return {naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,renderWidth:rect.width,renderHeight:rect.height,devicePixelRatio,filter:style.filter,objectFit:style.objectFit};});assert.ok(detail.naturalWidth>0&&detail.naturalHeight>0,'Fondo ilustrado no cargado: '+world);assert.equal(detail.filter,'none');assert.equal(detail.objectFit,'cover');report.illustrationQuality.push({world,width,height,...detail,masterResolutionMet:detail.naturalWidth>=2560&&detail.naturalHeight>=1440});}const geom=await panorama.evaluate(n=>{const m=n.getScreenCTM();return {view:n.viewBox.baseVal.width/n.viewBox.baseVal.height,x:Math.hypot(m.a,m.b),y:Math.hypot(m.c,m.d)};});assert.ok(Math.abs(geom.x-geom.y)<.001,JSON.stringify(geom));assert.ok(Math.abs(geom.view-width/height)<.02,JSON.stringify(geom));}
   const geometry=await page.locator('[data-theme-actor]').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {kind:n.getAttribute('data-theme-actor'),left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};}));
   assert.equal(geometry.length,0);
    if(width<=height){await page.getByTestId('rotate-screen').waitFor();assert.equal(await page.locator('[data-scene-world]').count(),0);}else{assert.equal(await page.getByTestId('rotate-screen').count(),0);}
    if(width>height&&['hadas','sirenas','hielo','guerreraDragon','bosque','baile','biblioteca','luciernagas','suenos','milEstrellas','oceano'].includes(world))assert.ok(await page.locator('[data-landscape-animated]').count()>0,'Faltan animaciones ambientales '+world);
   assert.ok(geometry.every(g=>g.width>0&&g.height>0),JSON.stringify(geometry));
   if(world==='reinoDragones'){const props=await page.locator('[data-island-prop]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-island-prop')));assert.ok(!props.includes('amigoIsla'));assert.equal(props.length,width>height?7:0);}
   report.worldGeometry.push({world,width,height,actors:geometry});
   assert.equal(await page.locator('[data-missing-world-art],[data-missing-illustration]').count(),0);
   await page.screenshot({path:'ui-audit/mundo-'+world+'-'+width+'x'+height+'.png'});
  }
  await page.setViewportSize({width:844,height:390});
  await page.locator('[data-home-category="math"]').click();await click(/Números y conteo/);
  const count=page.locator('[data-game-stage="count"]');await count.waitFor();
  const objects=await count.locator('[data-world-art]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-world-art')));
  assert.ok(await count.locator('svg').count()>0);
  await page.screenshot({path:'ui-audit/actividad-'+world+'.png'});
  await home(world);await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
  await page.locator('[data-album-tab="tesoros"]').click();await page.getByLabel('Elegir colección de mundo').selectOption(world);
  await page.locator('[data-reward-card="'+world+'_r1"]').waitFor();
  const rewards=await page.locator('[data-reward-card]').evaluateAll(nodes=>nodes.map(n=>({id:n.getAttribute('data-reward-card'),kind:n.querySelector('[data-world-art]')?.getAttribute('data-world-art')})));
  assert.deepEqual(rewards.map(r=>r.id),catalog.rewards.map(r=>r.id));
  await page.screenshot({path:'ui-audit/tesoros-'+world+'.png'});
 });
 await check('Hojas de contacto: geometría real de los dibujos SVG',async()=>{
  const sheet=await browser.newPage({viewport:{width:1120,height:900},deviceScaleFactor:1});
  report.illustrationBounds=[];
  try{
   const files=(await readdir('ui-audit')).filter(f=>/^(vocabulario|motivos)-\d+\.html$/.test(f)).sort();
   assert.equal(files.length,17);
   for(const file of files){
    await sheet.setContent(await readFile('ui-audit/'+file,'utf8'));
    const boxes=await sheet.locator('.tile svg').evaluateAll(nodes=>nodes.map(svg=>{const b=svg.getBBox();return {key:svg.getAttribute('data-art-key')||svg.getAttribute('data-world-art'),x:b.x,y:b.y,width:b.width,height:b.height};}));
    assert.ok(boxes.length>0&&boxes.every(b=>Number.isFinite(b.width)&&b.width>0&&b.height>0),file);
    assert.equal(await sheet.locator('[data-missing-illustration],[data-missing-world-art]').count(),0);
    report.illustrationBounds.push({file,drawings:boxes.length,outsideViewBox:boxes.filter(b=>b.x<-2||b.y<-2||b.x+b.width>66||b.y+b.height>66)});
    await sheet.screenshot({path:'ui-audit/'+file.replace('.html','.png'),fullPage:true});
   }
  }finally{await sheet.close();}
 });
 await check('Familias silábicas: variedad contextual y objetivos de familia conservados',async()=>{
  await home();await page.locator('[data-home-category="reading"]').click();await click(/Familias silábicas/);
  await page.locator('[data-family-progress="M"]').waitFor();
  await click(/^Completa la palabra$/);await page.locator('[data-mono-syllable="ma"]').click();
  const stage=page.locator('[data-game-stage="monoComplete"]');await stage.waitFor();
  assert.equal(await stage.getAttribute('data-target-syllable'),'ma');
  assert.ok(['complete','wordSound'].includes(await stage.getAttribute('data-practice-style')));
  assert.ok(await stage.locator('[data-practice-example]').count());
  const choices=await stage.locator('[data-answer-option]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-answer-option')));
  assert.ok(choices.every(s=>['ma','me','mi','mo','mu'].includes(s)));
  await page.screenshot({path:'ui-audit/monosilabo-ma-contexto.png'});
 });
 await check('Composición creativa y retos matemáticos: acceso con evidencia previa',async()=>{
  await home();
  // Synthetic fixture only in the isolated browser of this CI run.
  await page.evaluate(()=>{
   const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));
   const p=db.profiles.find(p=>p.id===db.activeProfileId);
   const now=Date.now()+10000;
   p.itemMastery={...p.itemMastery};
   for(const family of 'mpsltnd')for(const vowel of 'aeiou'){
    const id=family+vowel;
    p.itemMastery[id]={itemId:id,category:'syllable',area:'mono',skillId:'read_syllables',attempts:3,correct:3,firstTryCorrect:3,assistedCorrect:0,recentAutonomous:[true,true,true],historicalMastery:100,recentMastery:100,mastery:100,confusions:{},lastPracticedAt:now,nextReviewAt:now+60000};
   }
   p.completedLevels=[...new Set([...(p.completedLevels??[]),...Array.from({length:15},(_,i)=>'sumas_lv_'+(i+1)),...Array.from({length:15},(_,i)=>'numeros_lv_'+(i+1))])];
   p.advancedMathSuccesses={sumas_30:2,sumas_50:2};p.updatedAt=now;db.updatedAt=now;
   localStorage.setItem('lea_app_db_v2',JSON.stringify(db));
  });
  await home();await page.locator('[data-home-category="reading"]').click();await click(/Familias silábicas/);
  await click(/Crear mi propia oración/);
  const composer=page.locator('[data-game-stage="sentenceCompose"]');await composer.waitFor();
  for(let i=0;i<3;i++)await composer.locator('button.lea-tile-3d').first().click();
  assert.ok(await composer.getByRole('button',{name:'Escuchar y terminar mi oración'}).isEnabled());
  await page.screenshot({path:'ui-audit/crea-oracion.png'});
  await home();await page.locator('[data-home-category="math"]').click();await click(/^Sumas/);
  await click(/Hasta 100/);await page.getByTestId('magical-star-stage').waitFor();
  await page.screenshot({path:'ui-audit/reto-hasta-100.png'});
 });

 await check('Auditoría de las once áreas y los 165 niveles en seis resoluciones',async()=>{
  await page.setViewportSize({width:844,height:390});await home();
  const original=await page.evaluate(()=>localStorage.getItem('lea_app_db_v2'));
  const cases=[];report.responsiveLevels=cases;
  try{
   await page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));const p=db.profiles.find(p=>p.id===db.activeProfileId);p.parentUnlockAllLevels=true;p.fixedMechanicMode=true;p.completedLevels=[];p.accessibility.reducedMotion=true;p.updatedAt=Date.now()+10000;db.updatedAt=p.updatedAt;localStorage.setItem('lea_app_db_v2',JSON.stringify(db))});
   await home();
   const groups={reading:['abc','mono','silabas','cuentos'],writing:['escritura'],math:['numeros','sumas','restas'],games:['memorama','rompecabezas','logica']};
   for(const [group,areas] of Object.entries(groups))for(const area of areas)for(let n=1;n<=15;n++){
    try{
     await page.setViewportSize({width:844,height:390});await home();await page.locator('nav').getByRole('button',{name:'Aventura'}).click();
     await page.locator('[data-adventure-group="'+group+'"]').click();await page.locator('[data-map-area="'+area+'"]').click();
     for(let i=0;i<Math.floor((n-1)/3);i++)await page.getByRole('button',{name:'Siguiente etapa'}).click();
     await page.getByRole('button',{name:'Jugar nivel '+n,exact:true}).click();
     const stage=page.getByTestId('active-gameplay-stage');await stage.waitFor();
     for(const [width,height] of [[320,568],[360,640],[412,915],[568,320],[844,390],[1280,800]]){
      await page.setViewportSize({width,height});await page.waitForTimeout(80);
      const geometry=await stage.evaluate(root=>{const rect=root.getBoundingClientRect();const controls=[...root.querySelectorAll('button:not(:disabled), canvas, [data-answer-option]')].filter(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&!n.closest('[aria-hidden="true"]')});const intentionalScroll=n=>{for(let a=n.parentElement;a&&a!==root;a=a.parentElement){const s=getComputedStyle(a);if(['auto','scroll'].includes(s.overflowY)&&a.scrollHeight>a.clientHeight+3)return a;}return null};
      const label=n=>n.getAttribute('aria-label')||n.getAttribute('data-answer-option')||n.textContent?.trim().slice(0,40)||n.tagName;
      const visible=controls.filter(n=>!intentionalScroll(n)&&!n.closest('[data-testid="magical-star-stage"],[data-testid="magical-bubble-stage"]'));
      const answerControls=visible.filter(n=>n.matches('button[data-answer-option]'));
      const overlaps=[];
      for(let i=0;i<answerControls.length;i++)for(let j=i+1;j<answerControls.length;j++){const a=answerControls[i],b=answerControls[j];if(a.contains(b)||b.contains(a))continue;const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),w=Math.max(0,Math.min(x.right,y.right)-Math.max(x.left,y.left)),h=Math.max(0,Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top));if(w*h>Math.min(x.width*x.height,y.width*y.height)*.22)overlaps.push([label(a),label(b)]);}
      const smallTargets=answerControls.filter(n=>{const r=n.getBoundingClientRect();return Math.min(r.width,r.height)<34}).map(label);
      return {width:innerWidth,height:innerHeight,stageWidth:rect.width,stageHeight:rect.height,horizontal:root.scrollWidth>root.clientWidth+3,overlaps,smallTargets,clipped:controls.filter(n=>{if(intentionalScroll(n))return false;const r=n.getBoundingClientRect();if(r.left<-2||r.right>innerWidth+2||r.top<-2||r.bottom>innerHeight+2)return true;for(let a=n.parentElement;a&&a!==root.parentElement;a=a.parentElement){const s=getComputedStyle(a),b=a.getBoundingClientRect();if((s.overflowX==='hidden'||s.overflowX==='clip')&&(r.left<b.left-3||r.right>b.right+3))return true;if((s.overflowY==='hidden'||s.overflowY==='clip')&&(r.top<b.top-3||r.bottom>b.bottom+3))return true;}return false}).map(n=>n.getAttribute('aria-label')||n.getAttribute('data-answer-option')||n.textContent?.slice(0,40)||n.tagName)}});
      let zoomVerified=false;
      if(area==='rompecabezas'&&width>height&&geometry.smallTargets.length){
       const zoom=stage.getByRole('button',{name:'Ampliar tablero',exact:true});await zoom.click();
       const min=await stage.locator('.lea-puzzle-board button').evaluateAll(nodes=>Math.min(...nodes.map(n=>{const r=n.getBoundingClientRect();return Math.min(r.width,r.height)})));
       assert.ok(min>=40,'Tablero ampliado con espacios pequeños: '+min);await stage.getByRole('button',{name:'Ver tablero completo',exact:true}).click();zoomVerified=true;
      }
      cases.push({area,level:n,width,height,...geometry,zoomVerified,ok:!geometry.horizontal&&geometry.clipped.length===0&&geometry.overlaps.length===0&&(geometry.smallTargets.length===0||zoomVerified)});
      if(n===1||n===15||geometry.clipped.length||geometry.horizontal||geometry.overlaps.length)await page.screenshot({path:'ui-audit/fit-'+area+'-'+n+'-'+width+'x'+height+'.png'});
     }
    }catch(e){cases.push({area,level:n,ok:false,error:String(e)})}
   }
   assert.equal(new Set(cases.map(c=>c.area+'-'+c.level)).size,165);
   assert.equal(cases.length,990,'Deben ejecutarse las seis resoluciones por cada nivel');
   report.layoutWarnings=cases.filter(c=>c.overlaps?.length||c.smallTargets?.length).map(c=>({area:c.area,level:c.level,width:c.width,height:c.height,overlaps:c.overlaps,smallTargets:c.smallTargets}));
   const failures=cases.filter(c=>!c.ok);assert.equal(failures.length,0,JSON.stringify(failures.slice(0,12)));
  }finally{await page.evaluate(raw=>localStorage.setItem('lea_app_db_v2',raw),original);await page.setViewportSize({width:844,height:390});await home()}
 });
 await check('Iteración 3: gestos en Trofeos, recompensa única con navegación directa, audio sin silencios, variedad en El diferente y Ajustes compactos',async()=>{
  const original=await page.evaluate(()=>localStorage.getItem('lea_app_db_v2'));
  try{
   await page.setViewportSize({width:568,height:320});
   const resetProfile=async(patch)=>{
    await page.evaluate(pPatch=>{
     const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));
     const p=db.profiles.find(x=>x.id===db.activeProfileId);
     Object.assign(p,pPatch);
     p.parentUnlockAllLevels=true;
     p.fixedMechanicMode=true;
     p.updatedAt=Date.now()+10000;
     db.updatedAt=p.updatedAt;
     localStorage.setItem('lea_app_db_v2',JSON.stringify(db));
    },patch);
    await home();
   };
   const readRp=()=>page.evaluate(()=>{const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));return db.profiles.find(x=>x.id===db.activeProfileId).rewardProgress??{};});
   const playMonoSession=async()=>{
    await page.locator('[data-home-category="reading"]').click();
    await page.locator('[data-category-item="mono"]').click();
    await page.getByRole('button',{name:/^Escucha y elige$/}).click();
    await page.locator('[data-mono-family="M"]').click();
    await page.getByTestId('active-gameplay-stage').waitFor();
    for(let i=0;i<16;i++){
     if(await page.getByTestId('result-continue-btn').count())break;
     const progress=await page.locator('[data-hud-progress]').getAttribute('aria-label');
     const ex=page.locator('[data-target-syllable]').first();await ex.waitFor();
     const target=await ex.getAttribute('data-target-syllable');
     await ex.locator('[data-answer-option="'+target+'"]').first().click();
     await page.waitForFunction(prev=>!!document.querySelector('[data-testid="result-continue-btn"]')||document.querySelector('[data-hud-progress]')?.getAttribute('aria-label')!==prev,progress,{timeout:12000});
    }
    await page.getByTestId('result-celebration').waitFor();
   };

   // 1. Trofeos swipe gestures, tap safety, boundary clamps, and reducedMotion
   await resetProfile({accessibility:{reducedMotion:false,quietAmbient:false,showCompanion:true,vibrationEnabled:false}});
   await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();
   await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="logros"]').click();
   await page.getByTestId('learning-trophies').waitFor();
   const vitrine=page.locator('.lea-trophy-vitrine');
   const vbox=await vitrine.boundingBox();
   const swipeVitrine=async(dx,dy,pointerType='touch')=>{
    await page.evaluate(({x,y,dx,dy,pointerType})=>{
     const el=document.querySelector('.lea-trophy-vitrine');
     el.dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,isPrimary:true,pointerType,button:0,clientX:x,clientY:y,bubbles:true}));
     el.dispatchEvent(new PointerEvent('pointerup',{pointerId:1,isPrimary:true,pointerType,button:0,clientX:x+dx,clientY:y+dy,bubbles:true}));
    },{x:vbox.x+vbox.width/2,y:vbox.y+vbox.height/2,dx,dy,pointerType});
    await page.waitForTimeout(180);
   };
   assert.equal(await vitrine.getAttribute('data-trophy-page'),'1');
   await swipeVitrine(90,0,'touch');assert.equal(await vitrine.getAttribute('data-trophy-page'),'1','Clamp inicio Trofeos');
   await swipeVitrine(8,3,'touch');assert.equal(await vitrine.getAttribute('data-trophy-page'),'1','Toque no cambia página');
   await swipeVitrine(-90,0,'touch');assert.equal(await vitrine.getAttribute('data-trophy-page'),'2','Swipe izquierda avanza');
   assert.equal(await vitrine.getAttribute('data-page-turn'),'next');
   await swipeVitrine(90,0,'mouse');assert.equal(await vitrine.getAttribute('data-trophy-page'),'1','Swipe derecha mouse regresa');
   assert.equal(await vitrine.getAttribute('data-page-turn'),'prev');
   const nextBtn=page.getByRole('button',{name:'Siguiente'});
   for(let i=0;i<25&&!(await nextBtn.isDisabled());i++)await nextBtn.click();
   const lastPage=await vitrine.getAttribute('data-trophy-page');
   await swipeVitrine(-90,0,'touch');assert.equal(await vitrine.getAttribute('data-trophy-page'),lastPage,'Clamp final Trofeos');

   // 2. Estampitas 0 internal clipping & row-2 fits + Tesoros tabs no clipping at 568x320
   await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="estampitas"]').click();
   await page.locator('[data-collection-room="estampitas"]').waitFor();
   await page.waitForTimeout(160);
   const est=await page.evaluate(()=>{
    const book=document.querySelector('[data-collection-room="estampitas"] .lea-book-wide');
    const bBot=book.getBoundingClientRect().bottom-parseFloat(getComputedStyle(book).borderBottomWidth||'0');
    const cards=[...document.querySelectorAll('[data-collection-room="estampitas"] .lea-book-stamps .lea-sticker')];
    return {count:cards.length,clipped:cards.filter(el=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1).length,maxBot:Math.max(...cards.map(el=>el.getBoundingClientRect().bottom)),bBot};
   });
   assert.ok(est.count>0&&est.clipped===0&&est.maxBot<=est.bBot+2,'Estampitas recortadas '+JSON.stringify(est));
   await page.getByTestId('hud-back').click();await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="tesoros"]').click();await page.locator('[data-album-section="tesoros"]').waitFor();
   const trClip=await page.locator('[data-collection-room="tesoros"] .lea-treasure-controls .lea-collection-tabs button').evaluateAll(bs=>bs.filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent));
   assert.equal(trClip.length,0,'Pestañas Tesoros recortadas '+JSON.stringify(trClip));

   // 3. 6-round session: exact 1 new collectible, 0 .lea-next-gift, single clickable card navigates + inView highlight + reload persistence
   await page.evaluate(()=>{
    const db=JSON.parse(localStorage.getItem('lea_app_db_v2'));
    const p=db.profiles.find(x=>x.id===db.activeProfileId);
    p.completedLevels=[];
    p.rewardProgress={...(p.rewardProgress??{}),earnedIds:p.rewardProgress?.earnedIds??[],dispenser:{shortSessionProgress:0,recentCategories:[],pendingMeritIds:[]}};
    p.updatedAt=Date.now()+10000;db.updatedAt=p.updatedAt;
    localStorage.setItem('lea_app_db_v2',JSON.stringify(db));
   });
   await resetProfile({sessionLength:6});
   const rp0=await readRp();
   const earned0=new Set(rp0.earnedIds??[]);
   await playMonoSession();
   assert.equal(await page.locator('.lea-next-gift').count(),0,'No debe existir .lea-next-gift duplicada');
   const prizeCard=page.locator('button.lea-result-prize-card');
   await prizeCard.waitFor();
   const rpAfter6=await readRp();
   const gained6=(rpAfter6.earnedIds??[]).filter(id=>!earned0.has(id)&&!id.startsWith('start_'));
   assert.equal(gained6.length,1,'Sesión de 6 debe otorgar exactamente 1 premio nuevo '+JSON.stringify(gained6));
   await prizeCard.click();
   await page.waitForTimeout(550);
   const hl=await page.evaluate(()=>{const el=document.querySelector('[data-reward-highlight="true"]');if(!el)return null;const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,inView:r.top>=0&&r.bottom<=window.innerHeight+1};});
   assert.ok(hl&&hl.inView,'Premio resaltado debe quedar visible '+JSON.stringify(hl));
   await page.goto(base+'/?autostart=1');await page.getByTestId('home-screen').waitFor();
   assert.deepEqual((await readRp()).earnedIds,rpAfter6.earnedIds,'Recompensa no debe duplicarse al recargar');

   // 4. 4-round session cadence: 1st gives 0 + short-session-progress hint, 2nd gives exact 1 new collectible
   await resetProfile({sessionLength:4});
   const earnedBefore4=new Set((await readRp()).earnedIds??[]);
   await playMonoSession();
   await page.getByTestId('short-session-progress').waitFor();
   const earnedAfter4a=(await readRp()).earnedIds??[];
   assert.equal(earnedAfter4a.filter(id=>!earnedBefore4.has(id)&&!id.startsWith('start_')).length,0,'1ra sesión de 4 no debe otorgar coleccionable');
   await resetProfile({sessionLength:4});
   await playMonoSession();
   const earnedAfter4b=(await readRp()).earnedIds??[];
   assert.equal(earnedAfter4b.filter(id=>!earnedBefore4.has(id)&&!id.startsWith('start_')).length,1,'2da sesión de 4 debe otorgar exactamente 1 coleccionable');

   // 5. oddOne variety trait attribute present & distinct traits across completed game session; game excluded from guaranteed collectible
   await resetProfile({sessionLength:4});
   const beforeGameEarned=new Set((await readRp()).earnedIds??[]);
   await home();await page.locator('nav').getByRole('button',{name:'Aventura'}).click();
   await page.locator('[data-adventure-group="games"]').click();await page.locator('[data-map-area="logica"]').click();
   await page.getByRole('button',{name:'Jugar nivel 3',exact:true}).click();
   await page.getByTestId('active-gameplay-stage').waitFor();
   const traitsSeen=[];
   for(let r=0;r<8;r++){
    if(await page.getByTestId('result-continue-btn').count())break;
    const prog=await page.locator('[data-hud-progress]').getAttribute('aria-label');
    const targetTile=page.locator('.lea-odd-one-tile[data-answer-option="odd_target"]');
    await targetTile.waitFor();
    const tr=await targetTile.getAttribute('data-odd-trait');
    if(tr)traitsSeen.push(tr);
    await targetTile.click();
    await page.waitForFunction(prev=>!!document.querySelector('[data-testid="result-continue-btn"]')||document.querySelector('[data-hud-progress]')?.getAttribute('aria-label')!==prev,prog,{timeout:12000});
   }
   await page.getByTestId('result-celebration').waitFor({timeout:12000});
   assert.ok(traitsSeen.length>=3&&new Set(traitsSeen).size>=2,'El diferente debe alternar rasgos '+JSON.stringify(traitsSeen));
   assert.equal(((await readRp()).earnedIds??[]).filter(id=>!beforeGameEarned.has(id)&&!id.startsWith('start_')).length,0,'Juego no debe otorgar premio garantizado');

   // 6. ParentPanel compact density at 568x320: 8/8 tabs, 2/2 voices, 4/4 accessibility toggles, 0 overflow, Muse export present
   await home();await page.locator('nav').getByRole('button',{name:'Padres'}).click();
   const gate=page.getByRole('dialog',{name:'Acceso para padres y madres'});await gate.waitFor();
   const nums=(await gate.locator('label[for="adult-math-input"]').innerText()).match(/\d+/g).map(Number);
   await gate.locator('#adult-math-input').fill(String(nums[0]+nums[1]));await gate.getByRole('button',{name:'Entrar',exact:true}).click();
   await page.getByTestId('parent-redesign').waitFor();
   const inViewCheck=async sel=>page.locator(sel).evaluateAll(els=>els.filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.top>=0&&r.bottom<=window.innerHeight+1;}).length);
   assert.equal(await inViewCheck('[data-parent-tab]'),8,'8/8 pestañas visibles en Ajustes 568x320');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth),0);
   await page.locator('[data-parent-tab="voz"]').click();await page.waitForTimeout(120);
   assert.equal(await inViewCheck('[data-voice-card]'),2,'2/2 voces oficiales visibles en 568x320');
   assert.equal(await page.getByTestId('export-missing-audio').count(),1);
   await page.getByRole('button',{name:'Todos los ajustes'}).click();
   await page.locator('[data-parent-tab="accesibilidad"]').click();await page.waitForTimeout(120);
   assert.equal(await inViewCheck('[data-testid="parent-redesign"] input[type="checkbox"]'),4,'4/4 interruptores accesibilidad visibles en 568x320');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth),0);
   await page.getByRole('button',{name:'Todos los ajustes'}).click();
   // Check reducedMotion on Trofeos
   await resetProfile({accessibility:{reducedMotion:true,quietAmbient:false,showCompanion:true,vibrationEnabled:false}});
   await page.locator('nav').getByRole('button',{name:'Tesoros'}).click();await page.getByTestId('collection-menu').waitFor();
   await page.locator('[data-album-tab="logros"]').click();await page.getByTestId('learning-trophies').waitFor();
   assert.equal(await page.locator('.lea-trophy-vitrine').getAttribute('data-reduced-motion'),'true');
  }finally{await page.evaluate(raw=>{if(raw)localStorage.setItem('lea_app_db_v2',raw);else localStorage.removeItem('lea_app_db_v2');},original);await page.setViewportSize({width:844,height:390});await home();}
 });
 await check('Respaldo manual: exportar todos los perfiles, cancelar, restaurar y recuperar tras recargar',async()=>{
  const backupPage=await browser.newPage({viewport:{width:844,height:390},acceptDownloads:true});
  try{
   const openBackup=async()=>{
    await backupPage.goto(base+'/?autostart=1&world=sirenas');
    await backupPage.getByTestId('home-screen').waitFor();
    await backupPage.waitForFunction(()=>!!localStorage.getItem('lea_app_db_v2'));
    await backupPage.getByTestId('open-parent-gate').click();
    const gate=backupPage.getByRole('dialog',{name:'Acceso para padres y madres'});await gate.waitFor();
    const numbers=(await gate.locator('label[for="adult-math-input"]').innerText()).match(/\d+/g).map(Number);
    await gate.locator('#adult-math-input').fill(String(numbers[0]+numbers[1]));await gate.getByRole('button',{name:'Entrar',exact:true}).click();
    await backupPage.locator('[data-parent-tab="respaldo"]').click();
   };
   const getDB=()=>backupPage.evaluate(()=>JSON.parse(localStorage.getItem('lea_app_db_v2')));
   await openBackup();
   const original=await getDB();
   const sample=structuredClone(original);
   const child=sample.profiles[0];child.name='Prueba de respaldo';child.audio.voiceVolume=.42;
   child.totalStarsEarned=42;child.worldRotation.favorites=['sirenas','oceano'];
   child.learningAids={...child.learningAids,mono:{audio:'guided',visual:'minimal'}};
   const second=structuredClone(child);second.id='profile_backup_second';second.name='Segundo perfil';second.audio.voiceVolume=.62;
   sample.profiles.push(second);sample.activeProfileId=second.id;
   const file={name:'lea-test-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(sample))};
   await backupPage.locator('input[type=file]').setInputFiles(file);
   await backupPage.getByTestId('backup-confirm').waitFor();
   await backupPage.getByTestId('backup-restore-cancel').click();
   assert.deepEqual(await getDB(),original,'cancelar no cambia los datos');
   await backupPage.locator('input[type=file]').setInputFiles(file);
   await backupPage.getByTestId('backup-restore-confirm').click();
   await backupPage.getByText('Respaldo completo restaurado y guardado correctamente.',{exact:true}).waitFor();
   await openBackup();
   const restored=await getDB();
   assert.equal(restored.activeProfileId,second.id);
   assert.equal(restored.profiles.length,2);
   assert.equal(restored.profiles[0].audio.voiceVolume,.42);
   assert.equal(restored.profiles[1].audio.voiceVolume,.62);
   assert.equal(restored.profiles[0].totalStarsEarned,42);
   assert.deepEqual(restored.profiles[0].worldRotation.favorites,['sirenas','oceano']);
   assert.deepEqual(restored.profiles[0].learningAids.mono,{audio:'guided',visual:'minimal'});
   const downloadEvent=backupPage.waitForEvent('download');
   await backupPage.getByRole('button',{name:'Exportar respaldo',exact:true}).click();
   const download=await downloadEvent;
   const exported=JSON.parse(await readFile(await download.path(),'utf8'));
   assert.deepEqual(exported.profiles.map(p=>p.id),restored.profiles.map(p=>p.id));
   assert.equal(exported.activeProfileId,restored.activeProfileId);
   assert.equal(exported.profiles[1].audio.voiceVolume,.62);
   await backupPage.screenshot({path:'ui-audit/respaldo-integral.png'});
  }finally{await backupPage.close();}
 });
 await check('Fase 9: actividades reestructuradas es-MX en resoluciones horizontales',async()=>{
  const viewports=[
   {width:568,height:320},
   {width:640,height:360},
   {width:740,height:360},
   {width:844,height:390},
   {width:915,height:412},
   {width:1024,height:768},
   {width:1280,height:800},
   {width:1920,height:1080},
  ];
  const noOverflow=async label=>{
   const dx=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
   assert.ok(dx<=1,`${label}: overflow horizontal ${dx}px`);
  };
  try{
   // 1. Lectura: "Familias silábicas" y "Formar palabras", cero "Monosílabos", 8 resoluciones sin desbordamiento ni falta de audio en bocina
   for(const vp of viewports){
    await page.setViewportSize(vp);
    await home();
    await page.locator('[data-home-category="reading"]').click();
    await page.locator('[data-category-item="mono"]').waitFor();
    const bodyText=await page.locator('body').innerText();
    assert.ok(bodyText.includes('Familias silábicas'),`Lectura ${vp.width}x${vp.height}: falta Familias silábicas`);
    assert.ok(bodyText.includes('Formar palabras'),`Lectura ${vp.width}x${vp.height}: falta Formar palabras`);
    assert.ok(!/Monosílabos/i.test(bodyText),`Lectura ${vp.width}x${vp.height}: aún muestra Monosílabos`);
    await noOverflow(`Lectura ${vp.width}x${vp.height}`);
    if(vp.width===568){
     await page.locator('[data-activity-card="mono"] .lea-activity-speak').click();
     await page.waitForTimeout(180);
     const afterSpeak=await page.locator('body').innerText();
     assert.ok(!/Audio no disponible|audio faltante/i.test(afterSpeak),'Bocina de Familias silábicas reportó audio faltante');
     await page.screenshot({path:'ui-audit/fase9-lectura-568.png'});
    }
   }

   // 2. Familias silábicas: selector y ronda activa limpia
   await page.setViewportSize({width:640,height:360});
   await home();
   await page.locator('[data-home-category="reading"]').click();
   await page.locator('[data-category-item="mono"]').click();
   await page.getByText('Familias silábicas').first().waitFor();
   await noOverflow('Familias silábicas selector 640x360');
   await page.locator('[data-mono-family="M"]').click();
   await page.locator('[data-game-stage]').first().waitFor();
   await noOverflow('Familias silábicas ronda M 640x360');

   // 3. Abecedario: exactamente 27 letras (con ñ, sin ch/ll) y sin overflow en 568, 640, 844, 1024, 1920
   for(const vp of [{width:568,height:320},{width:640,height:360},{width:844,height:390},{width:1024,height:768},{width:1920,height:1080}]){
    await page.setViewportSize(vp);
    await home();
    await page.locator('[data-home-category="reading"]').click();
    await page.locator('[data-category-item="abc"]').click();
    await page.locator('[data-activity-card="abcExplore"] .lea-activity-launch').click();
    await page.locator('[data-game-stage="abcExplore"]').waitFor();
    const keys=await page.locator('[data-game-stage="abcExplore"] [data-answer-option]').evaluateAll(els=>els.map(e=>e.getAttribute('data-answer-option')));
    assert.equal(keys.length,27,`Abecedario ${vp.width}x${vp.height}: se esperaban 27 letras, got ${keys.length}`);
    assert.ok(keys.includes('nn'),'Abecedario debe incluir nn (Ñ)');
    assert.ok(!keys.includes('ch')&&!keys.includes('ll'),'Abecedario no debe incluir dígrafos ch/ll');
    const yTile=page.locator('[data-game-stage="abcExplore"] [data-answer-option="y"]');
    const yText=await yTile.innerText();
    assert.ok(/Yoyo/.test(yText)&&!/Yoyó/.test(yText),`Letra Y debe mostrar Yoyo, got: ${yText}`);
    if(vp.width===640){
     await yTile.click();
     await page.waitForTimeout(150);
     const afterY=await page.locator('body').innerText();
     assert.ok(!/Audio no disponible|audio faltante/i.test(afterY),'Letra Y reportó audio faltante');
     await page.screenshot({path:'ui-audit/fase9-abc-640.png'});
    }
    await noOverflow(`Abecedario ${vp.width}x${vp.height}`);
    if(vp.width===1024)await page.screenshot({path:'ui-audit/fase9-abc-1024.png'});
   }

   // 4. Cuentos: abrir primer cuento y verificar modalidad real (nunca lectura_autonoma ni vacío)
   await page.setViewportSize({width:844,height:390});
   await home();
   await page.locator('[data-home-category="reading"]').click();
   await page.locator('[data-category-item="cuentos"]').click();
   await page.locator('.lea-activity-grid [data-activity-card]').first().waitFor();
   await noOverflow('Cuentos grid 844x390');
   await page.locator('.lea-activity-grid [data-activity-card] .lea-activity-launch').first().click();
   await page.locator('[data-game-stage="cuentos"]').waitFor();
   const modality=await page.locator('[data-game-stage="cuentos"]').getAttribute('data-reading-modality');
   assert.equal(modality,'comprension_oral',`Modalidad esperada comprension_oral, got ${modality}`);
   await noOverflow('Cuentos activo 844x390');
   await page.screenshot({path:'ui-audit/fase9-cuentos-844.png'});

   // 5. Escritura -> Escribe palabras: mensaje de tildes opcionales y cuadros visibles en 568 y 1920
   for(const vp of [{width:568,height:320},{width:1920,height:1080}]){
    await page.setViewportSize(vp);
    await home();
    await page.locator('[data-home-category="writing"]').click();
    await page.locator('[data-activity-card="writing:writeWord"] .lea-activity-launch').click();
    await page.locator('[data-game-stage="writing-text"]').waitFor();
    const banner=(await page.locator('[data-hud-instruction="true"] .lea-question-card').innerText()).trim();
    assert.equal(banner,'Escucha y escribe la palabra.',`Banner inicial Escritura ${vp.width}x${vp.height}: ${banner}`);
    assert.ok(!banner.includes('¡Listos para jugar!'),`Destello de banner en Escritura ${vp.width}x${vp.height}`);
    const tip=await page.locator('.lea-writing-tip').innerText();
    assert.ok(tip.includes('Una letra por cuadro. Tildes opcionales.'),`Tip inesperado: ${tip}`);
    await noOverflow(`Escritura ${vp.width}x${vp.height}`);
    await page.screenshot({path:`ui-audit/fase9-escritura-${vp.width}.png`});
   }

   // 6. Lógica -> Clasificar: cuarentena §40 levantada tras Lote 3 ("Lugares" con extra_a173f550.mp3)
   await page.setViewportSize({width:844,height:390});
   await home();
   await page.locator('[data-home-category="games"]').click();
   await page.locator('[data-category-item="logica"]').click();
   await page.locator('[data-activity-card="classify"] .lea-activity-launch').click();
   await page.locator('[data-game-stage="logica"][data-logic-layout="classify"]').waitFor();
   const classifyText=await page.locator('body').innerText();
   assert.ok(!/Audio no disponible|audio faltante/i.test(classifyText),'Clasificar reportó audio faltante');
   await noOverflow('Clasificar 844x390');
  }finally{await page.setViewportSize({width:844,height:390});await home();}
 });
}finally{
 await browser.close();
 await writeFile('ui-audit/reporte.json',JSON.stringify(report,null,2));
 if(groupName)await writeFile('ui-audit/reporte-'+groupName+'.json',JSON.stringify(report,null,2));
}
console.log(JSON.stringify(report,null,2));
if(!report.checks.length||report.checks.some(c=>!c.ok)||report.errors.length||report.missing.length)process.exitCode=1;
