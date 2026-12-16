import React from 'react';
import type {Wearable} from '../data/motivation';

// Original, scalable storybook silhouettes; the wardrobe and mascot share the same art.
export function atelierShape(item:Wearable,c:string):React.ReactNode {
 const dark='#756378',cream='#fff3dc',gold='#e6bd76',shadow='#796a8b';
 const s=item.shape;
 let art:React.ReactNode=null;
 if(item.slot==='head'){
 switch(s){
 case 'earmuffs':art=<><path d="M-30 13Q-37 -34 0 -36Q37 -34 30 13" fill="none" stroke={c} strokeWidth="7"/><ellipse cx="-34" cy="15" rx="10" ry="14" fill={c}/><ellipse cx="34" cy="15" rx="10" ry="14" fill={c}/><path d="M-38 11l7 8m65-8l7 8" stroke={cream} strokeWidth="3"/></>;break;
 case 'headband':art=<><path d="M-36 12Q0 -3 36 12L34 22Q0 7 -34 22Z" fill={c}/><path d="M28 16l18 -6 -5 15 -13 0" fill={c}/><path d="M-29 15Q0 2 29 15" stroke={cream} fill="none" strokeWidth="2"/></>;break;
 case 'hood':art=<><path d="M-41 25Q-43 -15 -20 -27Q0 -39 22 -26Q42 -16 41 25L30 17Q28 -5 0 -8Q-28 -5 -30 17Z" fill={c}/><path d="M-23 -26Q-7 -37 0 -28L10 -37 23 -25" fill={gold}/><path d="M-30 3Q0 -26 30 3" fill="none" stroke={cream} strokeWidth="3"/></>;break;
 case 'beret':case 'fedora':art=s==='beret'?<><path d="M-35 4Q-43 -20 -9 -27Q27 -34 36 -12Q39 0 22 5Z" fill={c}/><path d="M-29 2Q0 -4 30 2L27 9H-27Z" fill={shadow}/><path d="M-1 -27l4 -6" stroke={dark} strokeWidth="3"/></>:<><path d="M-24 0L-20 -24Q-8 -30 0 -22Q11 -31 21 -22L25 0" fill={c}/><ellipse cy="3" rx="38" ry="7" fill={c}/><path d="M-23 -5H23" stroke={shadow} strokeWidth="6"/></>;break;
 case 'sleepcap':art=<><path d="M-28 3Q-20 -28 7 -31Q30 -29 39 -5L22 -12 26 3Z" fill={c}/><path d="M-29 2Q0 -4 28 2V9H-29Z" fill={cream}/><circle cx="40" cy="-3" r="7" fill={cream}/><path d="M5 -25Q-8 -12 9 -8Q-12 -3 -14 -18Z" fill={gold}/></>;break;
 case 'turban':art=<><path d="M-34 7Q-42 -18 -15 -27Q0 -36 17 -26Q40 -18 34 7Z" fill={c}/><path d="M-31 -7Q-4 10 20 -24M-17 -24Q6 1 32 -6" stroke={cream} strokeWidth="4" fill="none"/><ellipse cy="-4" rx="6" ry="9" fill={gold}/></>;break;
 case 'visor':art=<><path d="M-32 8Q-31 -29 0 -30Q31 -29 32 8Z" fill={c}/><path d="M-34 -6Q0 -18 34 -6L30 9Q0 17 -30 9Z" fill="#8bb7cc" opacity=".86"/><path d="M-22 -5l14 -4" stroke={cream} strokeWidth="3"/></>;break;
 case 'propeller':art=<><path d="M-29 6Q-28 -24 0 -25Q28 -24 29 6Z" fill={c}/><path d="M-29 6H36" stroke={gold} strokeWidth="7"/><path d="M0 -25V-36" stroke={dark} strokeWidth="3"/><ellipse cy="-38" rx="24" ry="4" fill={gold}/></>;break;
 case 'horns':art=<><path d="M-29 6Q-30 -20 0 -23Q30 -20 29 6Z" fill={c}/><path d="M-24 -12Q-38 -18 -30 -37Q-17 -33 -12 -20M24 -12Q38 -18 30 -37Q17 -33 12 -20" fill={cream}/><path d="M-17 -1Q0 -10 17 -1" fill="none" stroke={gold} strokeWidth="3"/></>;break;
 case 'hardhat':art=<><path d="M-31 3Q-30 -29 0 -29Q30 -29 31 3Z" fill={c}/><path d="M-35 2H35V10H-35Z" fill={gold}/><path d="M-7 -28V-5H7V-28" fill={cream}/></>;break;
 }
 if(art)return <g transform="translate(90 48)" stroke={dark} strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">{art}</g>;
 }
 if(item.slot==='face'){
 if(s==='sleepmask')return <g transform="translate(90 77)" stroke={dark} strokeWidth="1.2"><path d="M-36 -6Q0 -16 36 -6L30 12Q14 19 0 8Q-14 19 -30 12Z" fill={c}/><path d="M-24 2q9 7 17 0M7 2q9 7 17 0" stroke={cream} strokeWidth="2.5" fill="none"/></g>;
 if(s==='visor')return <g transform="translate(90 77)" stroke={dark} strokeWidth="1.5"><path d="M-36 -11Q0 -17 36 -11L31 11Q0 16 -31 11Z" fill={c} fillOpacity=".45"/><path d="M-26 -6H-12M12 -6H26" stroke={cream} strokeWidth="3"/></g>;
 }
 if(item.slot==='clothes'){
 const base=<path d="M67 103Q90 115 113 103L120 118Q124 133 112 138Q90 145 68 138Q56 133 60 118Z" fill={c}/>;
 switch(s){
 case 'petal':art=<>{base}{[-24,-12,0,12,24].map((x,i)=><path key={x} d={'M'+(90+x)+' 116q-13 13 0 27q13 -14 0 -27'} fill={i%2?cream:c}/>)}<path d="M65 114Q90 128 115 114" stroke={gold} strokeWidth="3" fill="none"/></>;break;
 case 'scale':art=<>{base}{[0,1,2].map(y=><g key={y}>{[-16,0,16].map(x=><path key={x} d={'M'+(82+x+(y%2?7:0))+' '+(116+y*7)+'q8 9 16 0'} stroke={cream} fill="none" strokeWidth="2"/>)}</g>)}</>;break;
 case 'coat':art=<><path d="M67 102L83 111 97 111 113 102 122 138Q90 145 58 138Z" fill={c}/><path d="M67 103L78 120 90 111 102 120 113 103" fill={cream}/><path d="M90 114V141" stroke={dark}/>{[120,129,137].map(y=><circle key={y} cx="95" cy={y} r="2" fill={gold}/>)}</>;break;
 case 'kimono':art=<>{base}<path d="M67 104L98 139M113 104L78 139" stroke={cream} strokeWidth="6"/><path d="M61 128Q90 135 119 128" stroke={gold} strokeWidth="8"/><path d="M69 132H111" stroke={cream} strokeWidth="2"/></>;break;
 case 'ballgown':art=<><path d="M72 104Q90 115 108 104L113 119 132 141Q90 153 48 141L67 119Z" fill={c}/><path d="M69 119Q90 131 111 119M63 127Q90 139 117 127M55 138Q90 148 125 138" fill="none" stroke={cream} strokeWidth="2.5"/><ellipse cx="90" cy="119" rx="5" ry="4" fill={gold}/></>;break;
 case 'apron':art=<>{base}<path d="M75 106V117H105V106L111 136Q90 143 69 136L75 117" fill={cream}/><path d="M82 126H98V135H82Z" fill={c}/></>;break;
 case 'pajamas':art=<>{base}<path d="M76 107L90 118 104 107M90 118V142" stroke={cream} strokeWidth="3" fill="none"/>{[124,134].map(y=><circle key={y} cx="95" cy={y} r="2" fill={gold}/>)}<path d="M68 122l4 -5 4 5 -4 5Z M104 129l4 -5 4 5 -4 5Z" fill={cream}/></>;break;
 case 'sailor':art=<>{base}<path d="M66 104L90 124 114 104 110 119 90 130 70 119Z" fill={cream}/><path d="M90 124l-8 13 8 -3 8 3Z" fill={gold}/><path d="M65 134H115" stroke={cream} strokeWidth="2"/></>;break;
 case 'shirt':art=<>{base}<path d="M70 104L90 117 110 104 105 118 90 124 75 118Z" fill={cream}/><path d="M90 120V140" stroke={dark}/>{[69,108].map(x=><g key={x} transform={'translate('+x+' 130)'} fill={gold}>{[0,72,144,216,288].map(a=><ellipse key={a} cy="-4" rx="2.5" ry="4" transform={'rotate('+a+')'}/>)}<circle r="2" fill={cream}/></g>)}</>;break;
 case 'armor':art=<>{base}<path d="M65 110L76 105 90 112 104 105 115 110 109 128 90 139 71 128Z" fill={cream}/><path d="M70 119Q90 132 110 119M77 131Q90 139 103 131" stroke={c} strokeWidth="4" fill="none"/><path d="M90 114l7 7 -7 7 -7 -7Z" fill={gold}/></>;break;
 case 'jersey':art=<>{base}<path d="M76 105L90 115 104 105M63 117L70 123M117 117L110 123" stroke={cream} strokeWidth="4" fill="none"/><path d="M76 120V139M104 120V139" stroke={cream} strokeWidth="3"/>{item.world==='ninja'?<><path d="M86 119H94L90 130" fill="none" stroke={gold} strokeWidth="2.5"/><path d="M64 133H76M104 133H116" stroke={cream} strokeWidth="3"/></>:<circle cx="90" cy="127" r="6" fill={gold}/>}</>;break;
 case 'robot':art=<>{base}<path d="M68 111H112L115 134H65Z" fill={shadow}/><rect x="76" y="116" width="28" height="13" rx="5" fill={cream}/><circle cx="82" cy="122" r="3" fill={c}/><circle cx="98" cy="122" r="3" fill={gold}/><path d="M75 136H105" stroke={gold} strokeWidth="3"/></>;break;
 case 'spacesuit':case 'wetsuit':art=<>{base}<path d="M68 110L79 116 90 112 101 116 112 110M65 130Q90 139 115 130" stroke={cream} strokeWidth="5" fill="none"/>{s==='spacesuit'?<rect x="80" y="119" width="20" height="12" rx="3" fill={gold}/>:<path d="M90 114V140" stroke={gold} strokeWidth="3"/>}</>;break;
 case 'workvest':art=<>{base}<path d="M71 107L77 139M109 107L103 139M61 130H119" stroke={cream} strokeWidth="5" fill="none"/><path d="M90 115V141" stroke={dark}/><rect x="98" y="120" width="12" height="8" rx="2" fill={gold}/></>;break;
 }
 if(art)return <g stroke={dark} strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">{art}</g>;
 }
 if(item.slot==='back'){
 switch(s){
 case 'leaf':art=<>{[-1,1].map(k=><g key={k} transform={'translate(90 112) scale('+k+' 1)'}><path d="M0 0Q-65 -5 -67 -62Q-8 -59 0 0Z" fill={c}/><path d="M-8 -7L-58 -53M-36 -32l-4 -16m4 16l-19 -3" stroke={cream} strokeWidth="2.5" fill="none"/></g>)}</>;break;
 case 'feather':art=<>{[-1,1].map(k=><g key={k} transform={'translate(90 111) scale('+k+' 1)'}><path d="M0 0Q-23 -56 -66 -68Q-78 -42 -53 -20L-65 -23Q-63 4 -28 15Z" fill={c}/>{[0,1,2].map(i=><path key={i} d={'M-9 '+(i*8)+'Q-39 '+(-14+i*8)+' -59 '+(-48+i*11)} stroke={cream} strokeWidth="3" fill="none"/>)}</g>)}</>;break;
 case 'braid':art=<><path d="M117 51Q148 75 131 135" stroke={c} strokeWidth="15" fill="none"/>{[0,1,2,3,4].map(i=><ellipse key={i} cx={132+(i%2?3:-2)} cy={75+i*11} rx="8" ry="6" fill={i%2?gold:c} transform={'rotate('+ (i%2?30:-30)+' '+132+' '+(75+i*11)+')'}/>)}<path d="M123 129L138 135 124 142Z" fill={cream}/></>;break;
 case 'quiver':art=<g transform="rotate(16 130 100)"><path d="M117 82H143L139 139H121Z" fill={c}/><path d="M119 90H141M121 126H139" stroke={cream} strokeWidth="5"/>{[123,131,139].map((x,i)=><path key={x} d={'M'+x+' 84V'+(57+i*3)+'l-5 -8 5 3 5 -3 -5 8'} stroke={gold} strokeWidth="2.5" fill={gold}/>)}</g>;break;
 case 'rocket':art=item.world==='submarinos'?<><path d="M53 101H127V124H53Z" fill={shadow}/>{[49,131].map(x=><g key={x} transform={'translate('+x+' 110)'}><rect x="-12" y="-30" width="24" height="59" rx="11" fill={c}/><path d="M-9 -9H9M-9 15H9" stroke={cream} strokeWidth="5"/><path d="M0 -30V-36H9" stroke={gold} strokeWidth="4" fill="none"/></g>)}</>:<>{[43,137].map(x=><g key={x} transform={'translate('+x+' 107)'}><path d="M-12 -21Q0 -37 12 -21V19H-12Z" fill={c}/><path d="M-12 -5H12M-12 11H12" stroke={cream} strokeWidth="5"/><path d="M-7 20L0 35 7 20Z" fill={gold}/></g>)}<path d="M55 101H125V123H55Z" fill={shadow}/></>;break;
 case 'spikes':art=<path d="M52 133L31 113 45 111 37 89 56 96 56 69 72 85 90 64 108 85 124 69 124 96 143 89 135 111 149 113 128 133Z" fill={c}/>;break;
 }
 if(art)return <g stroke={dark} strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round">{art}</g>;
 }
 if(item.slot==='hand'){
 switch(s){
 case 'shell':art=<><path d="M-19 13Q-30 -16 0 -21Q27 -16 19 13L0 22Z" fill={c}/>{[-14,-7,0,7,14].map(x=><path key={x} d={'M0 17Q'+x+' 0 '+x+' -13'} stroke={cream} strokeWidth="2" fill="none"/>)}</>;break;
 case 'snowglobe':art=<><circle cy="-9" r="20" fill="#d7eaf2" stroke={c} strokeWidth="3"/><path d="M-13 -2L-5 -17 3 -3 10 -13 17 -2Z" fill={cream}/><path d="M-18 10H18L22 23H-22Z" fill={c}/><path d="M-13 -20l6 -4" stroke="white" strokeWidth="3"/></>;break;
 case 'fan':art=<><path d="M0 20L-24 -8Q0 -34 24 -8Z" fill={c}/>{[-20,-10,0,10,20].map(x=><path key={x} d={'M0 20L'+x+' '+(-20+Math.abs(x)/2)} stroke={cream} strokeWidth="2"/>)}<circle cy="20" r="3" fill={gold}/></>;break;
 case 'basket':art=<><path d="M-14 -5Q-14 -29 14 -5" fill="none" stroke={gold} strokeWidth="5"/><path d="M-22 -6H22L16 21H-16Z" fill={c}/><path d="M-18 3H18M-17 11H17M-8 -4L-5 19M8 -4L5 19" stroke={cream} strokeWidth="2" fill="none"/></>;break;
 case 'slipper':art=<path d="M-22 10Q-9 9 -8 -10L2 -18 9 2Q19 9 23 11L22 18H-5L-10 26H-15L-13 16H-22Z" fill="#b7ddec" stroke={c} strokeWidth="2"/>;break;
 case 'pillow':art=<><path d="M-21 -16Q0 -10 21 -16Q15 0 21 17Q0 11 -21 17Q-15 0 -21 -16Z" fill={c}/><path d="M4 -9Q-13 0 4 9Q-14 13 -15 0Q-14 -12 4 -9Z" fill={gold}/></>;break;
 case 'paddle':art=<g transform="rotate(27)"><path d="M0 -21V31" stroke={gold} strokeWidth="5"/><path d="M-10 -32Q0 -39 10 -32L7 -15Q0 -8 -7 -15Z" fill={c}/><path d="M0 -31V-15" stroke={cream} strokeWidth="2"/></g>;break;
 case 'compass':art=<><circle r="20" fill={gold}/><circle r="15" fill={cream}/><path d="M0 -12L5 5 0 12 -5 -5Z" fill={c}/><circle r="2" fill={dark}/></>;break;
 case 'ukulele':art=<g transform="rotate(24)"><path d="M-6 -25H6V5H-6Z" fill={gold}/><path d="M-9 -2Q-26 4 -13 16Q-16 28 0 28Q16 28 13 16Q26 4 9 -2Z" fill={c}/><circle cy="8" r="5" fill={shadow}/><path d="M-3 -22V22M3 -22V22" stroke={cream}/></g>;break;
 case 'hammer':art=<g transform="rotate(23)"><path d="M0 -10V27" stroke={gold} strokeWidth="7"/><rect x="-21" y="-24" width="42" height="17" rx="5" fill={c}/><path d="M-16 -20H16" stroke={cream} strokeWidth="3"/></g>;break;
 case 'orb':art=<><circle cy="-7" r="19" fill={c}/><ellipse cy="-7" rx="25" ry="6" transform="rotate(-22)" stroke={gold} strokeWidth="3" fill="none"/><path d="M-10 -16q5 -6 12 -5" stroke={cream} strokeWidth="4" fill="none"/><path d="M-9 13H9L13 22H-13Z" fill={gold}/></>;break;
 case 'magnifier':art=<g transform="rotate(28)"><circle cy="-9" r="15" fill="#d8e9ee" fillOpacity=".7" stroke={c} strokeWidth="5"/><path d="M0 7V28" stroke={gold} strokeWidth="7"/><path d="M-8 -13q2 -5 7 -6" stroke="white" strokeWidth="3" fill="none"/></g>;break;
 case 'flag':art=<><path d="M-15 -29V29" stroke={gold} strokeWidth="4"/><path d="M-13 -28Q2 -35 19 -25V-2Q2 -12 -13 -5Z" fill={c}/><path d="M-10 -23H-2V-15H6V-23H14V-15H6V-7H-2V-15H-10Z" fill={cream}/></>;break;
 case 'tool':art=<g transform="rotate(22)"><path d="M-5 -11L-13 -20 -10 -29 -3 -20 4 -23 7 -30 14 -22 10 -12 5 -8V23Q0 31 -5 23Z" fill={c}/><circle cy="21" r="3" fill={cream}/></g>;break;
 case 'trophy':art=<><path d="M-16 -22H16V-6Q13 8 0 10Q-13 8 -16 -6Z" fill={gold}/><path d="M-16 -18Q-34 -17 -20 -4L-12 -1M16 -18Q34 -17 20 -4L12 -1" stroke={gold} strokeWidth="4" fill="none"/><path d="M0 10V21M-12 24H12" stroke={c} strokeWidth="6"/><path d="M0 -15l3 6 7 1 -5 5 1 6 -6 -3 -6 3 1 -6 -5 -5 7 -1Z" fill={cream}/></>;break;
 case 'toy':art=item.world==='monstruos'?<><path d="M-20 14Q-26 -12 -15 -18L-10 -29 -3 -19Q6 -25 13 -17L20 -25 21 -10Q29 18 10 22H-10Z" fill={c}/><ellipse cx="-7" cy="-5" rx="5" ry="6" fill={cream}/><ellipse cx="8" cy="-4" rx="5" ry="6" fill={cream}/><circle cx="-6" cy="-5" r="2" fill={dark}/><circle cx="9" cy="-4" r="2" fill={dark}/><path d="M-5 7Q0 12 5 7" stroke={dark} fill="none"/></>:<><rect x="-19" y="-11" width="38" height="23" rx="7" fill={c}/><rect x="-15" y="-22" width="18" height="15" rx="4" fill={gold}/><rect x="-11" y="-19" width="10" height="9" rx="2" fill={cream}/>{[-12,12].map(x=><circle key={x} cx={x} cy="14" r="7" fill={shadow}/>)}</>;break;
 case 'fossil':art=<><path d="M-22 -6Q-19 -24 0 -22Q24 -19 23 4Q18 25 -5 22Q-25 17 -22 -6Z" fill={c}/><path d="M15 3Q16 -14 0 -14Q-16 -15 -15 2Q-14 15 0 13Q12 11 8 0Q4 -8 -3 -4Q-8 0 -1 5" fill="none" stroke={cream} strokeWidth="4"/></>;break;
 case 'ball':art=<><circle r="21" fill={cream}/><path d="M0 -9L9 -3 6 8H-6L-9 -3Z" fill={shadow}/><path d="M0 -9V-21M9 -3L20 -6M6 8L13 17M-6 8L-13 17M-9 -3L-20 -6" stroke={shadow} strokeWidth="3"/></>;break;
 }
 if(art)return <g transform="translate(143 111)" stroke={dark} strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">{art}</g>;
 }
 return null;
}
