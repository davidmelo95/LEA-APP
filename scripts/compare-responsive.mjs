import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const base='http://127.0.0.1:4174',candidate='http://127.0.0.1:4175';
await mkdir('ui-regression',{recursive:true});
for(const url of [base,candidate]){
 let ready=false;
 for(let i=0;i<60;i++){try{if((await fetch(url)).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,500))}
 assert.ok(ready,'Preview unavailable: '+url);
}
const browser=await chromium.launch();
const report=[];
const settle=async p=>{await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(160)};
const measure=async(p,selectors)=>{
 await settle(p);
 return p.evaluate(selectors=>Object.fromEntries(selectors.map(s=>[s,[...document.querySelectorAll(s)].slice(0,6).map(n=>{const b=n.getBoundingClientRect(),cs=getComputedStyle(n);return {x:b.x,y:b.y,w:b.width,h:b.height,font:cs.fontSize,display:cs.display}})])),selectors);
};
const home=async(p,url)=>{await p.goto(url+'/?autostart=1&world=hadas');await p.getByTestId('home-screen').waitFor()};
const album=async(p,url,room)=>{await home(p,url);await p.getByTestId('open-rewards-album').click();await p.locator('[data-album-tab="'+room+'"]').click()};
try{
 for(const [width,height] of [[1024,768],[1280,800],[1920,1080]]){
  const oldContext=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),newContext=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
  const a=await oldContext.newPage(),b=await newContext.newPage();
  const compare=async(name,selectors)=>{
   const before=await measure(a,selectors),after=await measure(b,selectors),differences=[];
   for(const key of selectors){
    if(!before[key].length||before[key].length!==after[key].length){differences.push({key,before:before[key].length,after:after[key].length});continue}
    for(let i=0;i<before[key].length;i++){
     const x=before[key][i],y=after[key][i];
     if(['x','y','w','h'].some(k=>Math.abs(x[k]-y[k])>3)||x.font!==y.font||x.display!==y.display)differences.push({key,i,before:x,after:y});
    }
   }
   report.push({name,width,height,differences});
   await a.screenshot({path:'ui-regression/base-'+name+'-'+width+'x'+height+'.png'});
   await b.screenshot({path:'ui-regression/candidate-'+name+'-'+width+'x'+height+'.png'});
  };
  try{
   await home(a,base);await home(b,candidate);
   await compare('inicio',['[data-testid="lea-official-logo"]','.lea-home-welcome','.lea-home-learning','.lea-mascot-svg','.lea-category-tile','.lea-bottom-nav']);
   for(const [room,selectors] of [
    ['vestidor',['.lea-live-dressing','.lea-dressing-room','.lea-dressing-slots .lea-illustrated-slot','.lea-dressing-mode button','.lea-editor-catalog','.lea-wardrobe-items > button']],
    ['casita',['.lea-live-room','.lea-room-preview','.lea-room-categories','.lea-editor-catalog','[data-furniture-id]']]
   ]){
    await album(a,base,room);await album(b,candidate,room);
    await a.locator('.lea-editor-preview').waitFor();await b.locator('.lea-editor-preview').waitFor();
    await compare(room,selectors);
   }
  }finally{await oldContext.close();await newContext.close()}
 }
 const mobile=await browser.newContext({viewport:{width:890,height:400},deviceScaleFactor:1.5,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const p=await mobile.newPage();
 try{
  await p.goto(candidate+'/?world=hadas');await p.getByTestId('onboarding-wizard').waitFor();
  for(let i=1;i<=4;i++){
   const bounds=await measure(p,['.lea-onboarding-header','.lea-onboarding-footer']);
   assert.ok(bounds['.lea-onboarding-header'][0].y>=0);
   const f=bounds['.lea-onboarding-footer'][0];assert.ok(f.y+f.h<=401,JSON.stringify(f));
   await p.screenshot({path:'ui-regression/telefono-1335x600-onboarding-'+i+'.png'});
   if(i<4)await p.getByTestId('onboarding-next').tap();else await p.getByTestId('onboarding-finish').tap();
  }
  await p.getByTestId('home-screen').waitFor();await p.screenshot({path:'ui-regression/telefono-1335x600-inicio.png'});
  await p.locator('[data-home-category="writing"]').tap();await p.getByRole('button',{name:'Escribe oraciones',exact:true}).tap();
  await p.locator('[data-game-stage="writing-text"]').waitFor();await settle(p);
  const paper=await p.locator('.lea-writing-paper').evaluate(n=>({h:n.clientHeight,scroll:n.scrollHeight,w:n.clientWidth,sw:n.scrollWidth}));
  assert.ok(paper.scroll<=paper.h+4&&paper.sw<=paper.w+4,JSON.stringify(paper));
  await p.screenshot({path:'ui-regression/telefono-1335x600-escritura.png'});
  await home(p,candidate);await p.locator('[data-home-category="reading"]').tap();await p.getByRole('button',{name:'Sílabas y palabras',exact:true}).tap();
  await p.locator('[data-game-stage="buildWord"]').waitFor();await settle(p);
  const tiles=await measure(p,['.lea-build-word-choices > button']);assert.ok(tiles['.lea-build-word-choices > button'].every(t=>t.w<=100&&t.h<=72));
  await p.screenshot({path:'ui-regression/telefono-1335x600-silabas.png'});
  for(const room of ['vestidor','casita']){
   await album(p,candidate,room);await settle(p);
   const g=await measure(p,['.lea-editor-preview','.lea-editor-catalog','.lea-catalog-rail > .lea-collection-item-grid']);
   assert.ok(Object.values(g).flat().every(t=>t.y>=0&&t.y+t.h<=401&&t.h>=52),JSON.stringify(g));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+2));
   await p.screenshot({path:'ui-regression/telefono-1335x600-'+room+'.png'});
  }
 }finally{await mobile.close()}
}finally{await writeFile('ui-regression/comparacion.json',JSON.stringify(report,null,2));await browser.close()}
const differences=report.filter(r=>r.differences.length);
assert.equal(differences.length,0,JSON.stringify(differences.slice(0,5)));
console.log('Tablet/PC: geometry and typography unchanged in '+report.length+' comparisons');
