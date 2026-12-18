/** Fit actual handwriting groups to the measured paper, not the viewport.
 * Preserve words and drawing coordinates; paginate only if readable cells cannot fit.
 */
export interface WritingPageLayout { cell:number; pages:number[][] }
export function fitWritingPaper(words:string[], missing:number[], width:number,height:number,hint=false):WritingPageLayout {
 const ids=words.map((_,i)=>i);
 const w=Math.max(1,width-14), h=Math.max(1,height-14), blanks=new Set(missing);
 const dimensions=(i:number,cell:number)=>{
  if(!blanks.has(i))return {w:Math.min(w,words[i].length*10+12),h:24};
  const count=Array.from(words[i]).length;
  const per=cell+7, erase=34, pad=10;
  const capacity=Math.max(1,Math.floor((w-pad)/per));
  const rows=Math.max(1,Math.ceil((count*per+erase)/Math.max(per,capacity*per)));
  return {w:Math.min(w,count*per+erase+pad),h:rows*(Math.ceil(cell*1.08)+35)+pad+(hint?16:0)};
 };
 const pack=(list:number[],cell:number)=>{
  let used=0,rowWidth=0,rowHeight=0;
  for(const i of list){const d=dimensions(i,cell);if(rowWidth&&rowWidth+5+d.w>w){used+=rowHeight+5;rowWidth=0;rowHeight=0;}rowWidth+=(rowWidth?5:0)+d.w;rowHeight=Math.max(rowHeight,d.h);}
  return used+rowHeight;
 };
 for(let cell=84;cell>=46;cell-=2){if(pack(ids,cell)<=h)return {cell,pages:[ids]};}
 const cell=46,pages:number[][]=[];let page:number[]=[];
 for(const i of ids){if(page.length&&pack([...page,i],cell)>h){pages.push(page);page=[];}page.push(i);}
 if(page.length)pages.push(page);
 return {cell,pages:pages.length?pages:[[]]};
}
