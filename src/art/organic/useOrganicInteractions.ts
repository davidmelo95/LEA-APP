import { useEffect, type RefObject } from 'react';

const SVG_NS = 'http://www.w3.org/2000/svg';
const WATER_TOUCHES = new Set(['mermaid','fish','turtle','coral','lobster','ocean-boat']);
const COLORS: Record<string,string> = {
  'fairy-green':'#cdecb0', 'fairy-blue':'#c1e2ff', house:'#ffe5a1',
  swing:'#f7e1b1', firefly:'#fff2ac', flower:'#f7c6d8',
  mermaid:'#c3e8d3', fish:'#e0f6f4', turtle:'#d9ebc7', coral:'#edc2d6',
  clam:'#fff1d9', starfish:'#f8cfb1', lobster:'#f2c5b6',
  'winter-pine':'#f3f9ff','snowman':'#e8d9f6','winter-princess':'#d8e8ff',
  'ice-crystal':'#d0efff','winter-moose':'#f5e5ee','ice-palace':'#fff0d7', 'reef-palace':'#fff1bd',
  'ocean-boat':'#ddf5ef','ocean-pig':'#f5d6d9','ocean-palm':'#e4edbd','ocean-shell':'#fbe0de','ocean-starfish':'#f9d0b2','ocean-rooster':'#f6dda7',
  'spring-cricket':'#a9cfe3','spring-dragon':'#ebbec0','spring-lantern':'#efd7aa',
  'chameleon':'#d6e7ad','tower-lantern':'#ffe6a2','tower-firefly':'#fff2ad','tower-window':'#ffe6b5','tower-butterfly':'#f2cce3',
};
const BLOCKED = 'button,a,input,select,textarea,label,nav,header,footer,[role="button"],[role="dialog"],[role="menu"],[contenteditable="true"],[data-game-stage],[data-testid="active-gameplay-stage"]';

function foregroundBlocks(target: Element, stage: Element) {
  if (target.closest(BLOCKED)) return true;
  // A full-screen transparent layout must not swallow scenery taps. Real cards,
  // text, artwork and controls keep their ordinary foreground behavior.
  for (let n: Element|null = target; n && n !== stage; n = n.parentElement) {
    if (n.matches('[data-scene-world]')) break;
    if (n.matches('svg,img,canvas,video,h1,h2,h3,h4,p,span')) return true;
    if ([...n.childNodes].some(child => child.nodeType === 3 && child.textContent?.trim())) return true;
    const style = getComputedStyle(n);
    if (style.backgroundImage !== 'none' || !['transparent','rgba(0, 0, 0, 0)'].includes(style.backgroundColor)) return true;
  }
  return false;
}

/** Finds the nearest visible marked actor, including its current animated position.
 * Never installs a full-screen pointer overlay. The foreground retains hit testing.
 */
export function findOrganicTouch(svg: SVGSVGElement, x: number, y: number) {
  let best: SVGGraphicsElement | undefined;
  let score = Infinity;
  for (const node of svg.querySelectorAll<SVGGraphicsElement>('[data-organic-touch]')) {
    const kind = node.dataset.organicTouch || '';
    // Use the animated child instead of its stationary wrapper.
    const moving = node.querySelector<SVGGraphicsElement>('[class^="lea-scenery-organic-"]') || node;
    const box = moving.getBoundingClientRect();
    if (!box.width || !box.height || !Number.isFinite(box.x)) continue;
    const pad = kind === 'house' ? 3 : Math.max(5, (32-Math.min(box.width,box.height))/2);
    if (x < box.left-pad || x > box.right+pad || y < box.top-pad || y > box.bottom+pad) continue;
    const distance = ((x-(box.left+box.width/2))/Math.max(16,box.width/2))**2 +
      ((y-(box.top+box.height/2))/Math.max(16,box.height/2))**2;
    if (distance < score) {best=node;score=distance;}
  }
  return best;
}

export function useOrganicInteractions(ref: RefObject<SVGSVGElement|null>, art: string) {
  useEffect(() => {
    const svg=ref.current, stage=svg?.closest<HTMLElement>('[data-world-id]');
    if (!svg || !stage) return;
    const timers = new Map<SVGGraphicsElement,number>();
    const effects = new Set<SVGGElement>();
    const onClick = (event: MouseEvent) => {
      if (event.detail===0 || event.defaultPrevented || stage.dataset.ambientInteractions!=='true' ||
          !(event.target instanceof Element) || foregroundBlocks(event.target,stage)) return;
      const node=findOrganicTouch(svg,event.clientX,event.clientY);
      if (!node || timers.has(node)) return;
      const kind=node.dataset.organicTouch || '';
      node.dataset.organicActive='true';
      if (kind==='storybook-candle') node.dataset.candleOut = node.dataset.candleOut==='true' ? 'false' : 'true';
      const reduced=!!stage.closest('.lea-reduced-motion,.lea-paused') || matchMedia('(prefers-reduced-motion: reduce)').matches;
      let burst: SVGGElement|undefined;
      const matrix=svg.getScreenCTM();
      if (matrix && !reduced && kind!=='storybook-candle') {
        const origin=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
        burst=document.createElementNS(SVG_NS,'g');
        burst.setAttribute('data-organic-burst',kind);
        burst.setAttribute('transform','translate('+origin.x+' '+origin.y+')');
        burst.setAttribute('pointer-events','none');
        for (let i=0;i<6;i++) {
          const p=document.createElementNS(SVG_NS,'path'), angle=i*Math.PI/3;
          p.setAttribute('d',WATER_TOUCHES.has(kind)?'M0 -6A6 6 0 1 1 0 6A6 6 0 1 1 0 -6Z':kind==='flower'?'M0 0Q8 -9 9 0Q5 8 0 0Z':'M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6Z');
          p.setAttribute('fill',COLORS[kind]||'#fff1c7');
          p.setAttribute('stroke','#fff9e8');
          p.setAttribute('stroke-width','.6');
          p.style.setProperty('--lea-burst-x',Math.cos(angle)*(25+i%2*12)+'px');
          p.style.setProperty('--lea-burst-y',Math.sin(angle)*(25+i%2*12)-12+'px');
          p.setAttribute('class','lea-organic-touch-particle');
          burst.appendChild(p);
        }
        svg.appendChild(burst);effects.add(burst);
      }
      const currentBurst=burst;
      timers.set(node,window.setTimeout(()=>{
        delete node.dataset.organicActive;
        if(currentBurst){currentBurst.remove();effects.delete(currentBurst);}
        timers.delete(node);
      },kind==='swing'?2000:1300));
    };
    stage.addEventListener('click',onClick);
    return ()=>{
      stage.removeEventListener('click',onClick);
      for(const [node,timer] of timers){clearTimeout(timer);delete node.dataset.organicActive;}
      for(const effect of effects) effect.remove();
    };
  },[ref,art]);
}
