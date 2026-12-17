import {writeFileSync} from 'node:fs';
import {deflateSync} from 'node:zlib';
import {resolve} from 'node:path';

// Original book mark from LeaLogo, with the same green/lavender lettering.
// The vector and raster launcher variants come from one source of truth.
const book=[
[1,"M3 25Q3 17 13 17H49L56 24 64 17H99Q109 17 109 25V83Q109 91 99 92L69 97Q56 109 43 97L13 92Q3 91 3 83Z"],
[2,"M10 20Q10 14 19 14Q39 13 56 29Q73 13 93 14Q102 14 102 20V80Q102 86 93 86Q70 87 56 99Q42 87 19 86Q10 86 10 80Z"],
[3,"M16 11Q16 5 24 5Q42 5 56 19Q70 5 88 5Q96 5 96 11V73Q96 80 89 80Q70 80 56 95Q42 80 23 80Q16 80 16 73Z"],
[4,"M73 7Q80 4 86 5V26L80 22 73 27Z"],
[5,"M34 44Q34 38.5 38 38.5Q42 38.5 42 44Q42 49.5 38 49.5Q34 49.5 34 44Z"],
[5,"M70 44Q70 38.5 74 38.5Q78 38.5 78 44Q78 49.5 74 49.5Q70 49.5 70 44Z"],
[4,"M47 49Q49 47 51 49Q56 55 61 49Q64 47 65 50Q65 52 63 54Q56 62 49 54Q46 52 47 49Z"]];
const word=[
[6,"M32 84Q32 80 36 80Q40 80 40 84V105Q40 110 44 110Q48 110 48 114Q48 118 44 118Q32 118 32 107Z"],
[6,"M50 104Q50 91 63 91Q76 91 76 103Q76 107 72 107H58Q60 112 66 111Q70 110 73 112Q76 115 72 117Q67 120 60 118Q50 115 50 104Z"],
[0,"M58 101H68Q67 97 63 97Q59 97 58 101Z"],
[7,"M79 105Q79 91 92 91Q98 91 101 95Q103 91 107 92Q110 92 110 96V114Q110 118 106 118Q102 118 101 114Q97 119 91 119Q79 119 79 105Z"],
[0,"M87 105Q87 112 94 112Q101 112 101 105Q101 98 94 98Q87 98 87 105Z"],
[7,"M114 114Q114 109 119 109Q124 109 124 114Q124 119 119 119Q114 119 114 114Z"]];
const colors=["#f5eefc","#e17e64","#e8d8b9","#fff6e1","#67998c","#527b6d","#406d5f","#88699c","#000000"];
function poly(d){const t=d.match(/[A-Z]|-?\d+(?:\.\d+)?/g),p=[];let i=0,cmd="",x=0,y=0;const n=()=>Number(t[i++]);while(i<t.length){if(/[A-Z]/.test(t[i]))cmd=t[i++];if(cmd==="Z")break;if(cmd==="M"||cmd==="L"){x=n();y=n();p.push([x,y]);if(cmd==="M")cmd="L"}else if(cmd==="H"){x=n();p.push([x,y])}else if(cmd==="V"){y=n();p.push([x,y])}else if(cmd==="Q"){const a=n(),b=n(),c=n(),e=n(),sx=x,sy=y;for(let k=1;k<=16;k++){let z=k/16;p.push([(1-z)**2*sx+2*(1-z)*z*a+z*z*c,(1-z)**2*sy+2*(1-z)*z*b+z*z*e])}x=c;y=e}else throw Error(cmd)}return p}
function shapes(maskable,mono){const scale=maskable||mono?.75:1;const offset=(128-128*scale)/2;return [...book.map(([idx,d])=>[idx,d,.65,28,7]),...word.map(([idx,d])=>[idx,d,.85,-1,-1])].map(([idx,d,s,x,y])=>({idx:mono?(idx===0||idx===4||idx===5?0:8):idx,d,s:s*scale,x:x*scale+offset,y:y*scale+offset}));}
function svg(maskable,mono){const paths=shapes(maskable,mono).map(o=>'<path d="'+o.d+'" transform="translate('+o.x+' '+o.y+') scale('+o.s+')" fill="'+(mono?(o.idx===0?'#000':'#fff'):colors[o.idx])+'"/>').join("");return '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 128 128">'+(mono?'<defs><mask id="mark"><rect width="128" height="128" fill="#000"/>'+paths+'</mask></defs><rect width="128" height="128" fill="#000" mask="url(#mark)"/>':'<rect width="128" height="128" fill="'+colors[0]+'"/>'+paths)+'</svg>'}
function raster(size,maskable,mono){const a=new Uint8Array(size*size);for(const o of shapes(maskable,mono)){const p=poly(o.d).map(([x,y])=>[(x*o.s+o.x)*size/128,(y*o.s+o.y)*size/128]);const minY=Math.max(0,Math.floor(Math.min(...p.map(v=>v[1])))),maxY=Math.min(size-1,Math.ceil(Math.max(...p.map(v=>v[1]))));for(let y=minY;y<=maxY;y++){const yy=y+.5,xx=[];for(let j=0;j<p.length;j++){const [x1,y1]=p[j],[x2,y2]=p[(j+1)%p.length];if((y1>yy)!==(y2>yy))xx.push(x1+(yy-y1)*(x2-x1)/(y2-y1));}xx.sort((x,y)=>x-y);for(let k=0;k+1<xx.length;k+=2){const l=Math.max(0,Math.ceil(xx[k]-.5)),r=Math.min(size-1,Math.floor(xx[k+1]-.5));for(let x=l;x<=r;x++)a[y*size+x]=o.idx;}}}return a}
const crcTable=Array.from({length:256},(_,i)=>{let n=i;for(let j=0;j<8;j++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0});const u32=n=>Buffer.from([(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255]);
function chunk(name,bytes){const t=Buffer.from(name);let crc=0xffffffff;for(const v of t)crc=crcTable[(crc^v)&255]^(crc>>>8);for(const v of bytes)crc=crcTable[(crc^v)&255]^(crc>>>8);return Buffer.concat([u32(bytes.length),t,Buffer.from(bytes),u32((crc^0xffffffff)>>>0)])}
function png(size,maskable,mono){const pix=raster(size,maskable,mono),raw=new Uint8Array(size*(size+1));for(let y=0;y<size;y++)raw.set(pix.slice(y*size,(y+1)*size),y*(size+1)+1);const palette=colors.flatMap(s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)));return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",Buffer.concat([u32(size),u32(size),Buffer.from([8,3,0,0,0])])),chunk("PLTE",palette),...(mono?[chunk("tRNS",[0,255,255,255,255,255,255,255,255])]:[]),chunk("IDAT",deflateSync(raw)),chunk("IEND",[])])}
export function writeLauncherAssets(){const write=(name,contents)=>writeFileSync(resolve(process.cwd(),'public',name),contents);for(const [name,mask,mono] of [["icon.svg",false,false],["icon-maskable.svg",true,false],["icon-monochrome.svg",true,true]])write(name,svg(mask,mono));
for(const [old,size,mask,mono,name] of [["pwa-192x192.png",192,false,false,"lea-launcher-192.png"],["pwa-512x512.png",512,false,false,"lea-launcher-512.png"],["pwa-maskable-512x512.png",512,true,false,"lea-launcher-maskable-512.png"],["pwa-monochrome-512x512.png",512,true,true,"lea-launcher-monochrome-512.png"],["apple-touch-icon.png",180,false,false,"lea-apple-touch.png"]]){const data=png(size,mask,mono);write(old,data);write(name,data)}}
