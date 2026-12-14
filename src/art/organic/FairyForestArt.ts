// Bosque de las Hadas: adaptación del prototipo SVG aprobado por David.
// Fuente estática de confianza, sin scripts, imágenes externas ni dependencias.
// Los ids art-* se aíslan por instancia en OrganicScene.
export const FAIRY_FOREST_ART = `<defs>
<linearGradient id="art-sky" x2="0" y2="1"><stop stop-color="#c3c5ed"/><stop offset=".65" stop-color="#e6d5ef"/><stop offset="1" stop-color="#f8e2df"/></linearGradient>
<linearGradient id="art-grass" x2=".3" y2="1"><stop stop-color="#d1dfa9"/><stop offset="1" stop-color="#a4c38c"/></linearGradient>
<linearGradient id="art-wood"><stop stop-color="#ae8e76"/><stop offset=".5" stop-color="#c7a689"/><stop offset="1" stop-color="#b28e78"/></linearGradient>
<linearGradient id="art-foliage" x2=".4" y2="1"><stop stop-color="#c2d3a0"/><stop offset="1" stop-color="#91b39a"/></linearGradient>
<linearGradient id="art-roof" x2="0" y2="1"><stop stop-color="#cdb5df"/><stop offset="1" stop-color="#ad95c6"/></linearGradient>
<linearGradient id="art-glass" x2="0" y2="1"><stop stop-color="#fff1c2"/><stop offset="1" stop-color="#edce8c"/></linearGradient>
<linearGradient id="art-mush" x2=".4" y2="1"><stop stop-color="#f4c5d5"/><stop offset="1" stop-color="#e0a3b9"/></linearGradient>
<linearGradient id="art-stream" x2=".1" y2="1"><stop stop-color="#b5d9dd"/><stop offset="1" stop-color="#99c7cc"/></linearGradient>
<radialGradient id="art-halo"><stop stop-color="#fff3bb" stop-opacity=".85"/><stop offset="1" stop-color="#fff3bb" stop-opacity="0"/></radialGradient>
<radialGradient id="art-winghalo"><stop stop-color="#fffde7" stop-opacity=".9"/><stop offset="1" stop-color="#e6f8f6" stop-opacity="0"/></radialGradient>
<linearGradient id="art-wings" x2=".7" y2="1"><stop stop-color="#fffdf0" stop-opacity=".95"/><stop offset=".5" stop-color="#f1eafa" stop-opacity=".85"/><stop offset="1" stop-color="#c2e9e4" stop-opacity=".65"/></linearGradient>
<g id="art-leaf"><path d="M0 0Q-10-21 9-30Q25-10 0 0Z" fill="currentColor"/><path d="M0 0Q4-13 9-25" fill="none" stroke="#769b7d" stroke-width="1" opacity=".45"/></g>
<g id="art-bloom"><g fill="currentColor"><path d="M0 0C-16-3-23-14-12-20C-4-25 2-11 0 0Z"/><path d="M0 0C-5-16 1-28 12-22C21-16 10-3 0 0Z"/><path d="M0 0C16-15 27-5 20 6C15 16 4 8 0 0Z"/><path d="M0 0C13 12 8 25-4 21C-14 19-11 6 0 0Z"/><path d="M0 0C-12 16-25 10-21-2C-19-10-7-5 0 0Z"/></g><circle r="5.5" fill="#f3d99d"/><path d="M-3-2Q0-5 3-2" stroke="#fff0ba" stroke-width="2" fill="none"/></g>
<g id="art-flower"><path d="M0 0Q-4-24 1-43" stroke="#83a98a" stroke-width="3" fill="none"/><path d="M0-13Q-27-31-29-17Q-19-4 0-13M0-21Q20-39 27-26Q22-12 0-21" fill="#95b894"/><use href="#art-bloom" transform="translate(1 -43) scale(1.45)"/></g>
<g id="art-mushroom"><path d="M-9-6Q-5 10-13 31Q-2 40 15 31Q6 15 10-7Z" fill="#f4e1ca"/><path d="M7 0Q0 23 7 33L15 31Q6 15 10-7" fill="#e1cbbd"/><path d="M-35 0Q-29-36-3-39Q23-42 36-5Q14 8-35 0Z" fill="url(#art-mush)"/><path d="M-35 0Q-5-7 36-5Q12 14-35 0Z" fill="#d7a3ae"/><g fill="#f9e5db"><path d="M-20-19Q-9-25-6-18Q-9-10-20-12Z"/><ellipse cx="12" cy="-25" rx="7" ry="4"/><ellipse cx="24" cy="-11" rx="6" ry="4"/></g></g>
<g id="art-bush"><path d="M-66 10Q-78-18-53-27Q-48-58-18-45Q4-76 29-46Q58-57 65-28Q88-18 69 12Q11 26-66 10Z" fill="currentColor"/><path d="M-51-17Q-38-37-22-26M9-39Q22-54 35-36M44-18Q55-27 62-14" stroke="#dbe8bc" stroke-width="6" stroke-linecap="round" fill="none" opacity=".36"/></g>
<g id="art-tuft"><path d="M0 0Q-13-20-15-13Q-14-6 0 0Q-4-26 3-24Q8-18 0 0Q16-22 19-13Q12-4 0 0" fill="currentColor"/></g>
<g id="art-rock"><path d="M-27 7Q-24-16-7-23Q13-29 27-7Q37 10 15 15Q-13 18-27 7Z" fill="#b8b2c4"/><path d="M-24 5Q-14-16 4-20Q18-17 23-9Q-3-12-10 13Z" fill="#d4cbd5"/></g>
<g id="art-window"><path d="M-24 24V-1Q-25-25 0-30Q26-25 24-1V24Q0 32-24 24Z" fill="#9e806b"/><path d="M-19 21V-1Q-20-21 0-25Q21-21 19-1V21Q0 27-19 21Z" fill="url(#art-glass)"/><path d="M0-24V26M-19-1H19" stroke="#b99a77" stroke-width="4" fill="none"/><path d="M-29 24Q-4 31 28 24L27 31Q0 39-27 31Z" fill="#d4b197"/></g>
<g id="art-star"><path d="M0-9Q2-2 9 0Q2 2 0 9Q-2 2-9 0Q-2-2 0-9Z" fill="#fff6cf"/></g>
<g id="art-distantTree"><path d="M-8 0Q-3-51-9-102L9-101Q2-42 11 0Z" fill="#9fa99a"/><path d="M-45-66Q-68-97-38-117Q-46-150-11-150Q5-177 33-149Q64-144 58-115Q86-81 53-66Q8-52-45-66Z" fill="currentColor"/><path d="M-32-118Q-14-143 9-127Q29-151 46-130" fill="none" stroke="#d0ddb2" stroke-width="8" stroke-linecap="round" opacity=".3"/></g>
<g id="art-fire"><circle r="15" fill="url(#art-halo)"/><ellipse rx="3.2" ry="4.1" fill="#fff4ba"/><path d="M-1-1Q-9-9-10-3Q-8 2-1-1M1-1Q9-9 10-3Q8 2 1-1" fill="#fff7de" opacity=".78"/></g>
</defs>
<!-- Far atmospheric plane, middle forest, and continuous meadow. -->
<g data-organic-anchor="terrain"><rect width="1000" height="562" fill="url(#art-sky)"/></g><circle cx="586" cy="102" r="40" fill="#fff0ba"/>
<g data-landscape-animated="clouds"><g class="lea-scenery-organic-cloud" style="animation-delay:0s"><g fill="#f8e6ee" opacity=".84"><path d="M325 145C300 146 296 128 319 122C324 98 350 91 367 109C392 89 416 109 420 126C455 127 455 145 430 149Q373 153 325 145Z"/><path d="M648 102C626 99 628 83 646 77C655 54 681 51 696 70C719 60 737 72 740 85C767 87 774 103 748 108Z"/></g></g></g>
<g data-organic-anchor="terrain"><path d="M0 279Q100 196 201 244Q305 187 403 243Q508 170 622 229Q757 160 851 225Q922 193 1000 221V562H0Z" fill="#b3c4cb"/></g>
<g data-organic-anchor="terrain"><path d="M0 300Q116 245 231 283Q358 223 481 284Q618 215 737 257Q892 215 1000 281V562H0Z" fill="#a9c5b3"/></g>
<g opacity=".82"><use href="#art-distantTree" transform="translate(416 277) rotate(0) scale(0.55)" color="#9dbeb0"/>
<use href="#art-distantTree" transform="translate(485 268) rotate(0) scale(0.47)" color="#9dbeb0"/>
<use href="#art-distantTree" transform="translate(685 257) rotate(0) scale(0.68)" color="#9dbeb0"/>
<use href="#art-distantTree" transform="translate(750 259) rotate(0) scale(0.8)" color="#9dbeb0"/>
<use href="#art-distantTree" transform="translate(819 264) rotate(0) scale(0.62)" color="#9dbeb0"/>
<use href="#art-distantTree" transform="translate(897 267) rotate(0) scale(0.48)" color="#9dbeb0"/></g>
<g data-organic-anchor="terrain"><path d="M0 350Q182 278 362 327Q504 337 657 255Q776 207 893 310Q963 298 1000 321V562H0Z" fill="#b9d0a4"/></g>
<use href="#art-distantTree" transform="translate(694 287) rotate(0) scale(0.78)" color="#a0c19d"/>
<use href="#art-distantTree" transform="translate(797 284) rotate(0) scale(0.89)" color="#a0c19d"/><use href="#art-distantTree" transform="translate(755 287) rotate(0) scale(0.65)" color="#d7afc9"/>
<use href="#art-distantTree" transform="translate(622 302) rotate(0) scale(0.45)" color="#d7afc9"/><use href="#art-bush" transform="translate(683 286) rotate(0) scale(0.45)" color="#9bbb9c"/>
<use href="#art-bush" transform="translate(825 296) rotate(0) scale(0.55)" color="#9bbb9c"/>
<use href="#art-bush" transform="translate(762 305) rotate(0) scale(0.5)" color="#9bbb9c"/>
<path d="M453 321Q508 302 554 317T672 305L692 319Q627 342 567 333T462 343Q411 349 386 366L352 359Q388 335 453 321Z" fill="#a7c4b2"/>
<path d="M458 324Q511 308 552 322T666 310L677 316Q622 335 571 329T465 337Q413 346 395 358L374 356Q410 335 458 324Z" fill="url(#art-stream)"/>
<g data-landscape-animated="stream"><path class="lea-scenery-organic-water" d="M427 340Q486 316 542 326T650 319" fill="none" stroke="#e7f4e7" stroke-width="2.2" stroke-dasharray="15 23" stroke-linecap="round"/></g>
<use href="#art-rock" transform="translate(565 326) rotate(0) scale(0.35)"/>
<use href="#art-rock" transform="translate(416 343) rotate(0) scale(0.38)"/>
<g data-organic-anchor="terrain"><path d="M0 371Q162 310 323 352Q470 384 602 351Q824 301 1000 352V562H0Z" fill="url(#art-grass)"/></g>
<g data-organic-anchor="terrain"><path d="M0 461Q170 384 363 433Q588 491 1000 410V562H0Z" fill="#b5cf99" opacity=".8"/></g><g data-organic-anchor="terrain"><path d="M0 528Q220 452 431 503Q658 555 1000 470V562H0Z" fill="#9fbd91" opacity=".48"/></g>
<g data-organic-anchor="left"><path d="M5 364Q142 343 254 369Q298 388 240 404Q88 438 5 409Z" fill="#91ae87" opacity=".33"/></g><g data-organic-anchor="right"><ellipse cx="878" cy="386" rx="69" ry="13" fill="#89ad84" opacity=".25"/></g>
<!-- Tree home, rooted in the meadow. --><g data-organic-anchor="left">
<path d="M-30 413C31 368 49 314 42 239C35 159 9 75 8-18H194C173 68 158 135 170 229C178 293 207 345 252 377Q208 401 159 379Q134 409 94 393Q53 425-30 413Z" fill="url(#art-wood)"/>
<path d="M112 170C129 88 200 43 338-10L360 24C244 56 206 97 165 200Z" fill="#b7957b"/>
<path d="M100 163Q124 75 238 24" fill="none" stroke="#d7b89b" stroke-width="12" stroke-linecap="round" opacity=".65"/>
<path d="M35 52C62 142 62 260 40 333Q31 361 2 385M147 137Q134 238 157 306Q164 344 195 363M76 289Q72 339 52 368" fill="none" stroke="#987d69" stroke-width="6" stroke-linecap="round" opacity=".26"/>
<g data-organic-touch="house"><path d="M53 153Q106 136 151 157L149 212Q107 229 51 210Z" fill="#d0ae90"/>
<path d="M32 153Q67 115 82 87Q112 116 162 150Q109 173 32 153Z" fill="url(#art-roof)"/>
<path d="M46 146Q99 160 148 146M65 129Q97 139 129 131M81 108Q96 119 111 119" fill="none" stroke="#e4cce7" stroke-width="4" stroke-linecap="round" opacity=".65"/>
<use href="#art-window" transform="translate(100 182) rotate(0) scale(0.7)"/><path d="M36 209Q95 225 164 211L168 224Q105 241 36 222Z" fill="#d9b99a"/>
<path d="M39 194Q98 211 161 194M42 193V212M66 199V217M93 204V219M120 203V219M156 196V215" stroke="#b48f73" stroke-width="5" fill="none" stroke-linecap="round"/>
<use href="#art-bloom" transform="translate(62 198) rotate(0) scale(0.48)" color="#e7adc0"/><use href="#art-bloom" transform="translate(90 204) rotate(0) scale(0.39)" color="#f5e7c6"/><use href="#art-bloom" transform="translate(130 200) rotate(0) scale(0.5)" color="#e7adc0"/>
<path d="M67 365V306Q63 269 108 258Q154 265 153 307V365Q108 382 67 365Z" fill="#d8bb9d"/><path d="M78 360V307Q76 282 109 273Q143 284 142 307V360Q112 371 78 360Z" fill="#bda1d1"/>
<path d="M95 285V361M118 278V365" stroke="#a68bbf" stroke-width="2.5" opacity=".65"/><path d="M110 304C103 294 94 302 110 315C126 302 117 294 110 304Z" fill="#f1d5a1"/><circle cx="132" cy="338" r="4.8" fill="#e8cc89"/><use href="#art-window" transform="translate(33 273) rotate(0) scale(0.73)"/>
<path d="M63 367Q108 377 154 366L176 379Q112 394 48 380Z" fill="#e5d6c7"/><path d="M48 380Q111 394 176 379L193 394Q114 407 35 396Z" fill="#c9b9bc"/><path d="M35 396Q114 408 193 394L207 409Q108 421 23 409Z" fill="#ded1c7"/>
<g class="lea-organic-house-light" opacity="0"><ellipse cx="100" cy="182" rx="46" ry="43" fill="url(#art-halo)"/><path d="M87 196V180Q87 163 100 163Q113 163 113 180V196Q100 201 87 196Z" fill="#fff3b7"/><path d="M100 164V197M87 181H113" stroke="#bd976e" stroke-width="2"/><path d="M86 169Q73 171 72 192L85 197ZM114 169Q127 171 128 192L115 197Z" fill="#b99ac7"/></g></g><g data-landscape-animated="lantern"><g class="lea-scenery-organic-swing" style="transform-origin:278px 80px"><path d="M278 80Q268 96 278 109V158" stroke="#ab9479" stroke-width="3.5" fill="none"/><circle class="lea-scenery-organic-glimmer" cx="278" cy="180" r="49" fill="url(#art-halo)"/><path d="M250 170Q257 156 278 154Q298 156 307 170Z" fill="#dfa6bb"/><path d="M255 170Q254 200 278 205Q300 199 302 170Z" fill="url(#art-glass)" stroke="#c2a687" stroke-width="2"/><path d="M278 171V201M263 170L268 199M294 170L288 200" stroke="#d3b48a" stroke-width="2" fill="none"/></g></g>
</g><!-- Right tree and physically attached swing. --><g data-organic-anchor="right">
<path d="M1008 402C953 367 929 307 937 236Q950 104 914-12H1008Z" fill="url(#art-wood)"/><path d="M960 140Q902 77 765 50L781 17Q914 32 973 98Z" fill="#bb9a7e"/>
<path d="M947 116Q883 59 798 47M971 220Q959 322 993 371" fill="none" stroke="#dfc0a3" stroke-width="9" stroke-linecap="round" opacity=".55"/>
<g data-landscape-animated="swing" data-organic-touch="swing"><g class="lea-scenery-organic-swing" style="transform-origin:875px 90px"><path d="M845 70Q835 75 845 83L845 306M904 90Q894 95 904 103L904 309" stroke="#b09b80" stroke-width="4.5" stroke-linecap="round" fill="none"/>
<path d="M845 80Q831 112 849 137T844 192T845 253T845 301M904 104Q917 137 902 160T904 221T904 303" stroke="#8caf8d" stroke-width="4.5" fill="none"/>
<path d="M845 306Q875 313 904 309L923 318Q884 334 830 319Z" fill="#d6b597"/><path d="M830 319Q883 331 923 318V325Q884 342 831 326Z" fill="#bda087"/>
<use href="#art-leaf" transform="translate(845 132) rotate(-65) scale(0.65)" color="#9bbd93"/><use href="#art-leaf" transform="translate(844 220) rotate(60) scale(0.62)" color="#9bbd93"/><use href="#art-leaf" transform="translate(904 189) rotate(70) scale(0.65)" color="#9bbd93"/><use href="#art-bloom" transform="translate(843 153) rotate(0) scale(0.55)" color="#eeb8ca"/>
<use href="#art-bloom" transform="translate(904 224) rotate(0) scale(0.55)" color="#eeb8ca"/>
<use href="#art-bloom" transform="translate(844 274) rotate(0) scale(0.48)" color="#eeb8ca"/></g></g>
</g><!-- Canopies, organic silhouettes, and small blossoms. -->
<g data-organic-anchor="left"><path d="M-10-10H407Q421 28 385 45Q372 78 334 65Q311 99 273 76Q245 103 211 81Q177 108 145 81Q112 99 89 70Q46 100 16 68L-10 77Z" fill="url(#art-foliage)"/></g><g data-organic-anchor="right"><path d="M651-15H1010V107Q982 113 961 88Q923 111 896 83Q857 104 825 72Q793 86 770 57Q720 82 685 45Q649 39 651-15Z" fill="url(#art-foliage)"/></g>
<g fill="#c6d7a8" opacity=".78"><g data-organic-anchor="left"><path d="M-15 0Q35-20 81 6Q113-6 147 5Q156 44 119 51Q82 70 53 45Q6 60-15 31Z"/></g><g data-organic-anchor="left"><path d="M149-8Q204-27 245 0Q291-8 325 15Q335 53 292 50Q258 72 231 43Q180 66 149 29Z"/></g><g data-organic-anchor="right"><path d="M701-10Q748-17 784 9Q827-14 865 11Q866 52 822 48Q784 68 756 40Q713 55 701 23Z"/></g><g data-organic-anchor="right"><path d="M868-11Q915-14 947 6Q989-9 1010 22V63Q971 68 941 42Q894 66 868 26Z"/></g></g>
<g data-organic-anchor="left"><use href="#art-bloom" transform="translate(30 23) rotate(0) scale(1)" color="#edb9cb"/></g>
<g data-organic-anchor="left"><use href="#art-bloom" transform="translate(158 54) rotate(0) scale(0.7)" color="#fbecd0"/></g>
<g data-organic-anchor="left"><use href="#art-bloom" transform="translate(291 25) rotate(0) scale(0.86)" color="#c8b5df"/></g>
<g data-organic-anchor="right"><use href="#art-bloom" transform="translate(738 21) rotate(0) scale(0.78)" color="#edb9cb"/></g>
<g data-organic-anchor="right"><use href="#art-bloom" transform="translate(855 49) rotate(0) scale(0.86)" color="#fbecd0"/></g>
<g data-organic-anchor="right"><use href="#art-bloom" transform="translate(968 30) rotate(0) scale(1.1)" color="#c8b5df"/></g>
<g data-organic-anchor="left"><use href="#art-bloom" transform="translate(102 11) rotate(0) scale(0.55)" color="#edb9cb"/></g>
<g data-organic-anchor="left"><use href="#art-bloom" transform="translate(218 26) rotate(0) scale(0.55)" color="#fbecd0"/></g>
<g data-organic-anchor="right"><use href="#art-bloom" transform="translate(809 15) rotate(0) scale(0.55)" color="#c8b5df"/></g>
<g data-organic-anchor="right"><use href="#art-bloom" transform="translate(929 56) rotate(0) scale(0.56)" color="#edb9cb"/></g>
<g data-organic-anchor="left"><g data-landscape-animated="leaf" transform="translate(213 85) rotate(160) scale(0.9)"><g class="lea-scenery-organic-stem" style="animation-delay:0s"><use href="#art-leaf" transform="translate(0 0) rotate(0) scale(1)" color="#a9c596"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="leaf" transform="translate(246 75) rotate(160) scale(0.9)"><g class="lea-scenery-organic-stem" style="animation-delay:-1s"><use href="#art-leaf" transform="translate(0 0) rotate(0) scale(1)" color="#a9c596"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="leaf" transform="translate(331 61) rotate(160) scale(0.9)"><g class="lea-scenery-organic-stem" style="animation-delay:-2s"><use href="#art-leaf" transform="translate(0 0) rotate(0) scale(1)" color="#a9c596"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="leaf" transform="translate(782 72) rotate(160) scale(0.9)"><g class="lea-scenery-organic-stem" style="animation-delay:-3s"><use href="#art-leaf" transform="translate(0 0) rotate(0) scale(1)" color="#a9c596"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="leaf" transform="translate(925 91) rotate(160) scale(0.9)"><g class="lea-scenery-organic-stem" style="animation-delay:-4s"><use href="#art-leaf" transform="translate(0 0) rotate(0) scale(1)" color="#a9c596"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="leaf" transform="translate(147 82) rotate(160) scale(0.9)"><g class="lea-scenery-organic-stem" style="animation-delay:-5s"><use href="#art-leaf" transform="translate(0 0) rotate(0) scale(1)" color="#a9c596"/></g></g></g>
<!-- Ground contact and overlapping vegetation. -->
<g data-organic-anchor="left"><g color="#8fb297"><use href="#art-bush" transform="translate(16 417) scale(1.3 .85)"/></g></g>
<g data-organic-anchor="left"><g color="#8fb297"><use href="#art-bush" transform="translate(199 413) scale(.9 .65)"/></g></g>
<g data-organic-anchor="right"><g color="#8fb297"><use href="#art-bush" transform="translate(967 416) scale(1.4 .95)"/></g></g>
<g data-organic-anchor="left"><g color="#9fbe98"><use href="#art-bush" transform="translate(78 453) scale(.95 .8)"/></g></g>
<g data-organic-anchor="right"><g color="#9fbe98"><use href="#art-bush" transform="translate(870 433) scale(.85 .6)"/></g></g>
<g data-organic-anchor="left"><use href="#art-rock" transform="translate(34 450) rotate(0) scale(0.9)"/></g>
<g data-organic-anchor="left"><use href="#art-rock" transform="translate(215 426) rotate(0) scale(0.7)"/></g>
<g data-organic-anchor="right"><use href="#art-rock" transform="translate(951 451) rotate(0) scale(1.2)"/></g><g data-organic-anchor="left"><use href="#art-mushroom" transform="translate(34 436) rotate(0) scale(0.94)"/></g>
<g data-organic-anchor="left"><use href="#art-mushroom" transform="translate(85 445) rotate(0) scale(0.6)"/></g>
<g data-organic-anchor="left"><use href="#art-mushroom" transform="translate(226 411) rotate(0) scale(0.62)"/></g>
<g data-organic-anchor="right"><use href="#art-mushroom" transform="translate(928 433) rotate(0) scale(0.86)"/></g>
<g data-organic-anchor="right"><use href="#art-mushroom" transform="translate(875 445) rotate(0) scale(0.59)"/></g>
<use href="#art-tuft" transform="translate(280 405) rotate(0) scale(0.48)" color="#90b18a"/>
<use href="#art-tuft" transform="translate(351 470) rotate(0) scale(0.58)" color="#90b18a"/>
<use href="#art-tuft" transform="translate(696 410) rotate(0) scale(0.6799999999999999)" color="#90b18a"/>
<use href="#art-tuft" transform="translate(779 479) rotate(0) scale(0.48)" color="#90b18a"/>
<use href="#art-tuft" transform="translate(528 505) rotate(0) scale(0.58)" color="#90b18a"/>
<use href="#art-tuft" transform="translate(407 385) rotate(0) scale(0.6799999999999999)" color="#90b18a"/>
<use href="#art-tuft" transform="translate(674 484) rotate(0) scale(0.48)" color="#90b18a"/>
<use href="#art-bloom" transform="translate(310 383) rotate(0) scale(0.2)" color="#edb9cb"/>
<use href="#art-bloom" transform="translate(333 389) rotate(0) scale(0.27)" color="#fbecd0"/>
<use href="#art-bloom" transform="translate(754 420) rotate(0) scale(0.34)" color="#c8b5df"/>
<use href="#art-bloom" transform="translate(776 416) rotate(0) scale(0.2)" color="#edb9cb"/>
<use href="#art-bloom" transform="translate(416 446) rotate(0) scale(0.27)" color="#fbecd0"/>
<use href="#art-bloom" transform="translate(667 467) rotate(0) scale(0.34)" color="#c8b5df"/>
<!-- Approved fairies: exactly half the original .78 / .75 scale. -->
<g data-organic-anchor="left-soft"><g data-landscape-animated="fairy-green" transform="translate(226 249) rotate(0) scale(0.39)" data-organic-touch="fairy-green"><g class="lea-scenery-organic-fairy-green" style="animation-delay:0s"><g class="lea-organic-fairy-body"><g transform="translate(0 7)" data-fairy-wings="green"><ellipse rx="82" ry="68" fill="url(#art-winghalo)" class="lea-scenery-organic-glimmer"/><g class="lea-scenery-organic-wingL"><g transform="scale(-1 1)"><path d="M6 3C22-38 49-72 74-62C91-54 77-25 57-7Q38 9 8 13C47 1 72 18 58 35C42 52 17 29 6 13Z" fill="#d6f0cc" fill-opacity=".94" stroke="#8eb99c" stroke-width="3" stroke-linejoin="round"/><path d="M8 7Q32-27 70-52M9 12Q33 17 53 30M36-22Q54-24 62-36" fill="none" stroke="#fffdf0" stroke-width="2.4" stroke-linecap="round"/><path d="M29-28Q49-55 67-55" fill="none" stroke="#fffef7" stroke-width="3" stroke-linecap="round"/><g class="lea-scenery-organic-glimmer"><use href="#art-star" transform="translate(62 -39) scale(.8)"/><use href="#art-star" transform="translate(45 23) scale(.55)"/></g></g></g><g class="lea-scenery-organic-wingR"><g transform="scale(1 1)"><path d="M6 3C22-38 49-72 74-62C91-54 77-25 57-7Q38 9 8 13C47 1 72 18 58 35C42 52 17 29 6 13Z" fill="#d6f0cc" fill-opacity=".94" stroke="#8eb99c" stroke-width="3" stroke-linejoin="round"/><path d="M8 7Q32-27 70-52M9 12Q33 17 53 30M36-22Q54-24 62-36" fill="none" stroke="#fffdf0" stroke-width="2.4" stroke-linecap="round"/><path d="M29-28Q49-55 67-55" fill="none" stroke="#fffef7" stroke-width="3" stroke-linecap="round"/><g class="lea-scenery-organic-glimmer"><use href="#art-star" transform="translate(62 -39) scale(.8)"/><use href="#art-star" transform="translate(45 23) scale(.55)"/></g></g></g></g>
<path d="M-20-16Q-34-43-8-57Q14-68 29-43Q38-22 22-6L15-28Z" fill="#b7a083"/>
<path d="M-25-20Q-34-29-26-43Q-16-57-1-53Q19-57 27-37Q34-22 23-10Z" fill="#c8ad88"/>
<path d="M-9 31Q-9 50-17 62M9 32Q15 47 8 61" stroke="#e9c7b0" stroke-width="7" stroke-linecap="round" fill="none"/>
<path d="M-17 60Q-27 62-24 68Q-12 70-11 62M8 59Q18 60 16 66Q7 70 3 64" fill="#8db394"/>
<path d="M-12 6Q-30 13-39 1M12 6Q29 13 35-5" stroke="#f1d4b9" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-13 0Q0 7 13 0L9 20Q22 35 29 38Q7 49 0 40Q-13 48-28 36Q-12 25-13 0Z" fill="#9fc6a0"/>
<path d="M0 17Q-20 20-30 38Q-10 43 0 37Q13 49 30 36Q18 21 0 17Z" fill="#8eb796"/>
<path d="M0 14Q-10 21-13 40Q0 49 10 40Q13 26 0 14Z" fill="#c1d7a3"/>
<path d="M0 18V41M-4 21L-20 36M5 23L21 35" stroke="#e1e9bb" stroke-width="1.3" fill="none"/>
<path d="M-13 0Q0 13 13 0L8 17Q0 23-8 17Z" fill="#83b297"/>
<path d="M-7-7V3Q0 8 7 3V-7" fill="#f1d4b9"/>
<path d="M-25-29Q-25-50-4-49Q22-51 25-30L23-16Q17 0 0 1Q-22 0-25-18Z" fill="#f6dbc2"/>
<path d="M-26-25Q-35-31-29-19Q-27-14-23-14M24-25Q33-32 29-19Q27-14 23-14" fill="#edc6ae"/>
<path d="M-25-30Q-24-53-2-54Q25-57 28-30Q15-30 2-44Q-11-28-25-30Z" fill="#c8ad88"/>
<path d="M-21-38Q-10-52 4-48" stroke="#e5c9a5" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M-14-20Q-10-25-6-20M6-20Q10-25 14-20" stroke="#665e58" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<ellipse cx="-16" cy="-13" rx="5" ry="3" fill="#e8afb6"/><ellipse cx="16" cy="-13" rx="5" ry="3" fill="#e8afb6"/><path d="M-5-10Q0-4 5-10" fill="none" stroke="#b68180" stroke-width="1.7" stroke-linecap="round"/>
<g><use href="#art-leaf" transform="translate(-17 -43) rotate(-40) scale(0.55)" color="#a4c59d"/><use href="#art-bloom" transform="translate(-22 -38) rotate(0) scale(0.48)" color="#f3dabb"/><g class="lea-scenery-organic-glimmer" style="animation-delay:0s"><use href="#art-star" transform="translate(-51 15) rotate(0) scale(0.58)"/><use href="#art-star" transform="translate(52 -33) rotate(0) scale(0.36)"/></g></g></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="fairy-blue" transform="translate(769 186) rotate(0) scale(0.375)" data-organic-touch="fairy-blue"><g class="lea-scenery-organic-fairy-blue" style="animation-delay:0s"><g class="lea-organic-fairy-body"><g transform="translate(0 7)" data-fairy-wings="blue"><ellipse rx="82" ry="68" fill="url(#art-winghalo)" class="lea-scenery-organic-glimmer"/><g class="lea-scenery-organic-wingL"><g transform="scale(-1 1)"><path d="M6 3C22-38 49-72 74-62C91-54 77-25 57-7Q38 9 8 13C47 1 72 18 58 35C42 52 17 29 6 13Z" fill="#d6e9fb" fill-opacity=".94" stroke="#92afce" stroke-width="3" stroke-linejoin="round"/><path d="M8 7Q32-27 70-52M9 12Q33 17 53 30M36-22Q54-24 62-36" fill="none" stroke="#fffdf0" stroke-width="2.4" stroke-linecap="round"/><path d="M29-28Q49-55 67-55" fill="none" stroke="#fffef7" stroke-width="3" stroke-linecap="round"/><g class="lea-scenery-organic-glimmer"><use href="#art-star" transform="translate(62 -39) scale(.8)"/><use href="#art-star" transform="translate(45 23) scale(.55)"/></g></g></g><g class="lea-scenery-organic-wingR"><g transform="scale(1 1)"><path d="M6 3C22-38 49-72 74-62C91-54 77-25 57-7Q38 9 8 13C47 1 72 18 58 35C42 52 17 29 6 13Z" fill="#d6e9fb" fill-opacity=".94" stroke="#92afce" stroke-width="3" stroke-linejoin="round"/><path d="M8 7Q32-27 70-52M9 12Q33 17 53 30M36-22Q54-24 62-36" fill="none" stroke="#fffdf0" stroke-width="2.4" stroke-linecap="round"/><path d="M29-28Q49-55 67-55" fill="none" stroke="#fffef7" stroke-width="3" stroke-linecap="round"/><g class="lea-scenery-organic-glimmer"><use href="#art-star" transform="translate(62 -39) scale(.8)"/><use href="#art-star" transform="translate(45 23) scale(.55)"/></g></g></g></g>
<path data-fairy-hair="dark-blue" d="M-23-35Q-39-10-27 12Q-38 26-21 33Q-2 25-10-14M23-35Q38-8 25 10Q36 27 19 32Q1 19 10-12" fill="#344b74"/>
<path d="M-9 32Q-15 47-10 62M9 31Q12 48 22 56" stroke="#ebcbb8" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-10 59Q-21 65-14 69Q-3 69-5 62M20 54Q31 55 30 61Q19 67 16 59" fill="#91b9d0"/>
<path d="M-12 6Q-27 14-35 7M12 6Q29 11 36-4" stroke="#f2d4c0" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-13 0Q0 8 13 0L8 19Q15 27 25 38Q13 49 0 41Q-13 49-25 38Q-15 27-8 19Z" fill="#8fbad3"/>
<path d="M0 17Q-26 14-31 35Q-23 48-10 41Q-6 47 0 43Q12 49 18 40Q31 43 32 33Q27 17 0 17Z" fill="#a7cbe1"/>
<path d="M0 16Q-17 23-12 41Q0 50 12 41Q17 23 0 16Z" fill="#c6ddec"/>
<path d="M-1 21L0 43M-7 22Q-19 29-20 38M7 22Q19 29 20 37" stroke="#e9f3f7" stroke-width="1.5" fill="none"/>
<path d="M-12 1Q0 10 12 1L8 17Q0 20-8 17Z" fill="#92b6d0"/>
<path d="M-7-7V3Q0 8 7 3V-7" fill="#f1d4bd"/>
<path d="M-25-29Q-25-50-4-49Q22-51 25-30L23-16Q17 0 0 1Q-22 0-25-18Z" fill="#f7dec8"/>
<path d="M-25-25Q-34-32-29-19Q-27-14-23-14M24-25Q33-32 29-19Q27-14 23-14" fill="#eec9b9"/>
<path d="M-26-29Q-29-54-3-55Q28-57 28-29Q14-29 5-43Q-10-24-26-29Z" fill="#344b74"/>
<path d="M-21-39Q-6-54 10-47" stroke="#627da6" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M-14-20Q-10-25-6-20M6-20Q10-25 14-20" stroke="#6f6377" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<ellipse cx="-16" cy="-13" rx="5" ry="3" fill="#e9b1bf"/><ellipse cx="16" cy="-13" rx="5" ry="3" fill="#e9b1bf"/><path d="M-5-10Q0-4 5-10" fill="none" stroke="#b68189" stroke-width="1.7" stroke-linecap="round"/>
<g><use href="#art-bloom" transform="translate(22 -37) rotate(0) scale(0.55)" color="#d7e7f2"/><use href="#art-bloom" transform="translate(15 -47) rotate(0) scale(0.32)" color="#b8d4e6"/><g class="lea-scenery-organic-glimmer" style="animation-delay:-1s"><use href="#art-star" transform="translate(-54 -20) rotate(0) scale(0.45)"/><use href="#art-star" transform="translate(46 18) rotate(0) scale(0.5)"/></g></g></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(183 115) rotate(0) scale(0.55)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:0s"><g class="lea-scenery-organic-glimmer" style="animation-delay:0s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(322 208) rotate(0) scale(0.7100000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-0.63s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-0.7s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(200 321) rotate(0) scale(0.8700000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-1.26s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-1.4s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(340 337) rotate(0) scale(1.03)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-1.8900000000000001s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-2.0999999999999996s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(272 420) rotate(0) scale(0.55)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-2.52s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-2.8s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(726 125) rotate(0) scale(0.7100000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-3.15s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-3.5s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(817 263) rotate(0) scale(0.8700000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-3.7800000000000002s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-4.199999999999999s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(783 350) rotate(0) scale(1.03)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-4.41s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-4.8999999999999995s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(920 380) rotate(0) scale(0.55)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-5.04s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-5.6s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(675 284) rotate(0) scale(0.7100000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-5.67s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-6.3s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(384 128) rotate(0) scale(0.8700000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-6.3s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-7s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(651 194) rotate(0) scale(1.03)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-6.93s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-7.699999999999999s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(110 245) rotate(0) scale(0.55)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-7.5600000000000005s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-8.399999999999999s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="firefly" transform="translate(827 442) rotate(0) scale(0.7100000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-8.19s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-9.1s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="firefly" transform="translate(159 440) rotate(0) scale(0.8700000000000001)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-8.82s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-9.799999999999999s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g></g>
<g data-landscape-animated="firefly" transform="translate(563 183) rotate(0) scale(1.03)" data-organic-touch="firefly"><g class="lea-scenery-organic-drift" style="animation-delay:-9.45s"><g class="lea-scenery-organic-glimmer" style="animation-delay:-10.5s"><use href="#art-fire" transform="translate(0 0) rotate(0) scale(1)"/></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="petal" transform="translate(192 50) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:0s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#e9c2d9"/></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="petal" transform="translate(322 39) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:-1.9s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#f0bfd0"/></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="petal" transform="translate(771 45) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:-3.8s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#e9c2d9"/></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="petal" transform="translate(910 56) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:-5.699999999999999s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#f0bfd0"/></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="petal" transform="translate(138 63) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:-7.6s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#e9c2d9"/></g></g></g>
<g data-organic-anchor="right-soft"><g data-landscape-animated="petal" transform="translate(829 50) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:-9.5s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#f0bfd0"/></g></g></g>
<g data-organic-anchor="left-soft"><g data-landscape-animated="petal" transform="translate(242 33) rotate(0) scale(1)"><g class="lea-scenery-organic-petal" style="animation-delay:-11.399999999999999s"><path d="M0 0q12 -10 14 1q-5 12 -14 -1Z" fill="#e9c2d9"/></g></g></g>
<!-- Near plane: flowers emerge from the foreground, not stickers. -->
<g data-organic-anchor="left"><path d="M0 501Q78 454 130 487Q202 457 252 515Q293 525 329 562H0Z" fill="#87ad91"/></g><g data-organic-anchor="right"><path d="M1000 478Q953 456 902 492Q837 456 797 516Q747 525 723 562H1000Z" fill="#88ae94"/></g>
<g data-organic-anchor="left"><use href="#art-leaf" transform="translate(25 558) rotate(-42) scale(2.4)" color="#a7c39b"/></g>
<g data-organic-anchor="left"><use href="#art-leaf" transform="translate(83 557) rotate(41) scale(2.7)" color="#a7c39b"/></g>
<g data-organic-anchor="left"><use href="#art-leaf" transform="translate(185 556) rotate(-32) scale(2.1)" color="#a7c39b"/></g>
<g data-organic-anchor="right"><use href="#art-leaf" transform="translate(961 560) rotate(52) scale(3)" color="#a7c39b"/></g>
<g data-organic-anchor="right"><use href="#art-leaf" transform="translate(902 560) rotate(-43) scale(2.7)" color="#a7c39b"/></g>
<g data-organic-anchor="right"><use href="#art-leaf" transform="translate(800 560) rotate(31) scale(1.8)" color="#a7c39b"/></g>
<g data-organic-anchor="left"><use href="#art-rock" transform="translate(185 553) rotate(0) scale(1.8)"/></g>
<g data-organic-anchor="right"><use href="#art-rock" transform="translate(838 551) rotate(0) scale(1.7)"/></g>
<g data-organic-anchor="left"><g data-landscape-animated="flower" transform="translate(51 552) rotate(-12) scale(1.42)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:0s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#edb9cb"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="flower" transform="translate(144 554) rotate(9) scale(0.92)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-0.7s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#edb9cb"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="flower" transform="translate(945 560) rotate(13) scale(1.5)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-1.4s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#edb9cb"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="flower" transform="translate(860 560) rotate(-16) scale(0.95)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-2.0999999999999996s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#edb9cb"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="flower" transform="translate(6 553) rotate(-19) scale(1.06)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-2.8s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#c8b5df"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="flower" transform="translate(226 560) rotate(17) scale(0.9)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-3.5s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#c8b5df"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="flower" transform="translate(998 557) rotate(-13) scale(1.3)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-4.199999999999999s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#c8b5df"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="flower" transform="translate(780 562) rotate(12) scale(0.9)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-4.8999999999999995s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#c8b5df"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="flower" transform="translate(101 562) rotate(10) scale(0.95)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-5.6s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#fbecd0"/></g></g></g>
<g data-organic-anchor="left"><g data-landscape-animated="flower" transform="translate(277 561) rotate(13) scale(0.53)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-6.3s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#fbecd0"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="flower" transform="translate(912 560) rotate(-11) scale(0.92)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-7s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#fbecd0"/></g></g></g>
<g data-organic-anchor="right"><g data-landscape-animated="flower" transform="translate(749 562) rotate(-16) scale(0.56)" data-organic-touch="flower"><g class="lea-scenery-organic-stem" style="animation-delay:-7.699999999999999s"><use href="#art-flower" transform="translate(0 0) rotate(0) scale(1)" color="#fbecd0"/></g></g></g>`;
