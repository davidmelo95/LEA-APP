import type {WorldId,WardrobeSlot} from '../types/lea';
import {DISTINCT_VARIANTS} from './distinctWardrobeVariants';

// Individual silhouettes traced in the shared avatar coordinate system. The two original IDs per world retain their original slots.
export type OriginalDesign=readonly [WardrobeSlot,string,string,string];
export const ORIGINAL_WORLD_DESIGNS:Record<WorldId,readonly [OriginalDesign,OriginalDesign]>={
  "hadas": [
    [
      "face",
      "Gafas de alas de hada",
      "M-35 -6Q-25 -23 -5 -9L0 -3 5 -9Q25 -23 35 -6L25 12Q12 20 0 5Q-12 20 -25 12Z",
      "M-27 -5Q-19 -14 -8 -5M8 -5Q19 -14 27 -5"
    ],
    [
      "clothes",
      "Blusa de campanillas",
      "M-24 -16Q0 -7 24 -16L33 0 24 8 30 19Q0 11 -30 19L-24 8 -33 0Z",
      "M-18 1Q-12 13 -6 1Q0 13 6 1Q12 13 18 1"
    ]
  ],
  "sirenas": [
    [
      "back",
      "Aletas de sirena",
      "M-7 10Q-49 -9 -65 -35Q-72 -65 -36 -54Q-4 -35 0 -7Q4 -35 36 -54Q72 -65 65 -35Q49 -9 7 10Z",
      "M-57 -46Q-35 -17 -8 5M57 -46Q35 -17 8 5"
    ],
    [
      "neck",
      "Gargantilla de conchitas",
      "M-28 -4Q0 11 28 -4L24 5Q0 22 -24 5Z M-12 9Q0 0 12 9L7 20H-7Z",
      "M-6 9L0 19 6 9M-20 3L-16 9M20 3L16 9"
    ]
  ],
  "hielo": [
    [
      "head",
      "Corona de carámbanos",
      "M-33 7L-33 -9 -22 -4 -18 -26 -7 -9 0 -38 7 -9 18 -26 22 -4 33 -9 33 7Z",
      "M0 -26V0M-18 -15L-12 0M18 -15L12 0"
    ],
    [
      "face",
      "Gafas de copo de nieve",
      "M-32 -6L-25 -15 -12 -15 -5 -6 -12 5 -25 5Z M5 -6L12 -15 25 -15 32 -6 25 5 12 5Z M-5 -6H5",
      "M-33 -7L-38 -11M33 -7L38 -11M-22 -17V8M22 -17V8"
    ]
  ],
  "guerreraDragon": [
    [
      "clothes",
      "Túnica de pétalos cruzados",
      "M-23 -17L0 -8 23 -17 31 -4 20 7 26 20Q0 26 -26 20L-20 7 -31 -4Z",
      "M-18 -11L13 19M17 -11L-2 7M-22 9Q0 16 22 9"
    ],
    [
      "back",
      "Manto de escamas de dragón",
      "M-24 -10Q-38 -26 -43 -10L-56 5 -47 16 -56 27 -32 23 -17 15 0 25 17 15 32 23 56 27 47 16 56 5 43 -10Q38 -26 24 -10Z",
      "M-44 3L-32 12 -20 3 -8 12 4 3 16 12 28 3 40 12"
    ]
  ],
  "bosque": [
    [
      "neck",
      "Collar de bellotas",
      "M-28 -3Q0 18 28 -3L26 2Q0 25 -26 2Z M-10 12Q0 5 10 12L6 21Q0 29 -6 21Z",
      "M-9 12H9M-5 15H5M-2 8L0 3"
    ],
    [
      "hand",
      "Seta de bolsillo",
      "M-24 -1Q-21 -26 0 -27Q21 -26 24 -1Q0 7 -24 -1Z M-6 3H6L9 25Q0 30 -9 25Z",
      "M-15 -10q5 -7 10 -4M7 -16q5 0 7 7M-2 -4h4"
    ]
  ],
  "baile": [
    [
      "head",
      "Peineta de encaje",
      "M-32 3Q-29 -17 -19 -7Q-16 -31 0 -15Q16 -31 19 -7Q29 -17 32 3L24 9 20 18 15 9 10 18 5 9 0 18 -5 9 -10 18 -15 9 -20 18 -24 9Z",
      "M-22 0Q-18 -11 -10 0Q0 -17 10 0Q18 -11 22 0"
    ],
    [
      "face",
      "Antifaz veneciano de plumas",
      "M-38 -22Q-25 -31 -15 -10Q-5 -17 0 -5Q9 -15 20 -9Q30 -17 38 -9L30 11Q15 20 0 6Q-15 20 -30 11Z",
      "M-35 -18Q-26 -11 -22 -3M-31 4Q-19 12 -8 3M8 3Q19 12 31 4"
    ]
  ],
  "biblioteca": [
    [
      "clothes",
      "Cárdigan con bolsillos de libros",
      "M-25 -16L-11 -11 0 -1 11 -11 25 -16 32 1 22 5 26 22H-26L-22 5 -32 1Z",
      "M0 -1V22M-19 9H-6V18H-19ZM6 9H19V18H6Z"
    ],
    [
      "back",
      "Estuche de pergaminos",
      "M-15 -20Q-6 -29 5 -20H39Q47 -20 47 -11V27Q43 34 35 27H-15Q-22 24 -22 17V-12Q-22 -20 -15 -20Z",
      "M-13 -14H37M-13 20H37M10 -19V27M22 -19V27"
    ]
  ],
  "luciernagas": [
    [
      "neck",
      "Colgante de luciérnaga",
      "M-28 -3Q0 17 28 -3L25 2Q0 22 -25 2Z M0 8Q-12 4 -13 16Q-13 26 0 27Q13 26 13 16Q12 4 0 8Z",
      "M0 9V25M-7 14L7 20M7 14L-7 20"
    ],
    [
      "hand",
      "Ramillete de luces flotantes",
      "M-16 23L-12 -8 0 -17 14 -5 17 23Z M-21 -17Q-21 -27 -11 -27Q-1 -27 -1 -17Q-1 -7 -11 -7Q-21 -7 -21 -17Z M4 -25Q4 -34 13 -34Q22 -34 22 -25Q22 -16 13 -16Q4 -16 4 -25Z",
      "M-11 -22V-12M13 -30V-20M-10 6H10"
    ]
  ],
  "suenos": [
    [
      "head",
      "Diadema de luna creciente",
      "M-32 6Q0 -20 32 6L30 12Q0 -11 -30 12Z M-8 -8Q-31 -26 -7 -37Q-14 -14 10 -19Q5 -5 -8 -8Z",
      "M-26 4Q0 -13 26 4"
    ],
    [
      "face",
      "Antifaz de estrellas dormidas",
      "M-37 -9Q-30 -19 -22 -12Q-14 -22 -5 -11Q0 -15 5 -11Q14 -22 22 -12Q30 -19 37 -9L31 10Q19 18 0 8Q-19 18 -31 10Z",
      "M-26 -2q7 8 14 0M12 -2q7 8 14 0M0 -8v6"
    ]
  ],
  "milEstrellas": [
    [
      "clothes",
      "Chaleco de arabescos",
      "M-26 -16L-16 -10 -9 -15 0 -6 9 -15 16 -10 26 -16 30 22Q0 28 -30 22Z",
      "M-13 -7L-8 0 -13 7 -18 0ZM13 -7L18 0 13 7 8 0ZM0 4L7 13 0 20 -7 13Z"
    ],
    [
      "back",
      "Manto de palacio con flecos",
      "M-24 -12Q0 -5 24 -12L54 17 48 30 40 25 32 30 24 25 16 30 8 25 0 30 -8 25 -16 30 -24 25 -32 30 -40 25 -48 30 -54 17Z",
      "M-35 2Q0 19 35 2M-46 17Q0 29 46 17"
    ]
  ],
  "oceano": [
    [
      "neck",
      "Collar de dientes de nácar",
      "M-29 -5Q0 9 29 -5L25 3 19 2 15 15 9 6 3 23 -3 6 -9 15 -15 2 -19 2 -25 3Z",
      "M-24 -1Q0 15 24 -1"
    ],
    [
      "hand",
      "Botella con mapa del mar",
      "M-7 -29H7V-18Q19 -12 18 -3L16 23Q0 30 -16 23L-18 -3Q-19 -12 -7 -18Z",
      "M-10 1L10 -4 11 13 -9 17ZM-6 4L6 1M-4 10L5 8"
    ]
  ],
  "arquera": [
    [
      "head",
      "Sombrero de pluma verde",
      "M-37 7L-23 -14Q0 -29 18 -11L31 7Q0 16 -37 7Z M13 -7Q15 -32 36 -37Q39 -16 13 -7Z",
      "M19 -13L32 -31M-22 1Q0 7 21 1"
    ],
    [
      "face",
      "Gafas de hojas de roble",
      "M-36 -5Q-26 -20 -6 -7L0 0 6 -7Q26 -20 36 -5Q21 13 5 5L0 0 -5 5Q-21 13 -36 -5Z",
      "M-30 -5L-8 0M30 -5L8 0"
    ]
  ],
  "deseos": [
    [
      "clothes",
      "Vestido de ondas del lago",
      "M-21 -16Q0 -5 21 -16L26 -1 37 20Q22 31 0 21Q-22 31 -37 20L-26 -1Z",
      "M-24 1Q-12 10 0 1Q12 10 24 1M-31 15Q-15 24 0 15Q15 24 31 15"
    ],
    [
      "back",
      "Alas de libélula",
      "M-5 3Q-65 -5 -73 -37Q-76 -50 -58 -46Q-24 -38 -5 -3Q-47 -5 -55 14Q-57 32 -31 20L0 8 31 20Q57 32 55 14Q47 -5 5 -3Q24 -38 58 -46Q76 -50 73 -37Q65 -5 5 3Z",
      "M-63 -36L-8 0M63 -36L8 0M-43 16L-8 6M43 16L8 6"
    ]
  ],
  "reinoDragones": [
    [
      "neck",
      "Collar de flores tropicales",
      "M-30 -2Q0 17 30 -2L25 7Q0 24 -25 7Z M-21 3Q-34 -7 -34 4Q-34 16 -21 13Q-10 23 -10 10Q-7 -2 -21 3Z M21 3Q34 -7 34 4Q34 16 21 13Q10 23 10 10Q7 -2 21 3Z",
      "M-24 7h6m36 0h6"
    ],
    [
      "hand",
      "Coco con pajita",
      "M-23 -9Q0 -19 23 -9L19 17Q0 32 -19 17Z M5 -12L12 -32H23V-27H15L10 -11Z",
      "M-19 -8Q0 0 19 -8M-10 12Q0 18 10 12"
    ]
  ],
  "heroes": [
    [
      "head",
      "Capucha de rescate",
      "M-37 22L-39 -2Q-36 -31 0 -33Q36 -31 39 -2L37 22 29 12 26 -8Q0 -21 -26 -8L-29 12Z",
      "M0 -31V-14M-26 -21L-14 -11M26 -21L14 -11"
    ],
    [
      "face",
      "Visor de rescate envolvente",
      "M-38 -13L-21 -17 0 -9 21 -17 38 -13 33 9 11 14 0 3 -11 14 -33 9Z",
      "M-32 -8L-20 -11M20 -11L32 -8"
    ]
  ],
  "trueno": [
    [
      "clothes",
      "Coraza de relámpagos",
      "M-28 -16L-14 -20 0 -11 14 -20 28 -16 36 -1 25 5 28 22 0 27 -28 22 -25 5 -36 -1Z",
      "M5 -9L-12 7H-1L-7 20 14 0H3ZM-24 -10L-15 1M24 -10L15 1"
    ],
    [
      "back",
      "Alas de tormenta dentadas",
      "M0 8L-30 -14 -44 -14 -37 -30 -65 -22 -55 -6 -70 2 -45 10 -49 23 -25 17 0 26 25 17 49 23 45 10 70 2 55 -6 65 -22 37 -30 44 -14 30 -14Z",
      "M-51 -17L-30 4 -39 7 -21 17M51 -17L30 4 39 7 21 17"
    ]
  ],
  "estrellasGuardianes": [
    [
      "neck",
      "Collar de órbitas",
      "M-28 -4Q0 14 28 -4L24 3Q0 23 -24 3Z M-14 13Q0 1 14 13Q0 25 -14 13Z M-6 13Q0 4 6 13Q0 22 -6 13Z",
      "M-14 13L14 13M0 4V22"
    ],
    [
      "hand",
      "Cometa de bolsillo",
      "M-15 -22Q-25 -5 -12 8Q-4 19 11 7L24 27 9 2Q18 -13 6 -22Q-4 -30 -15 -22Z",
      "M-13 -14Q-5 -23 4 -14M3 9L16 19"
    ]
  ],
  "detectives": [
    [
      "head",
      "Gorra de detective con visera doble",
      "M-32 -1Q-30 -27 0 -27Q30 -27 32 -1L42 7 22 12 0 4 -22 12 -42 7Z",
      "M0 -27V3M-24 -12L-12 2M24 -12L12 2"
    ],
    [
      "face",
      "Monóculo con cadena",
      "M-28 -7A13 13 0 1 0 -2 -7A13 13 0 1 0 -28 -7 M-15 6Q-33 15 -26 28Q-20 35 -13 28",
      "M-24 -13L-17 -17"
    ]
  ],
  "legendarios": [
    [
      "clothes",
      "Túnica de laureles",
      "M-23 -17L-12 -10 0 -7 12 -10 23 -17 29 -1 23 5 35 24Q0 30 -35 24L-23 5 -29 -1Z",
      "M-21 7Q0 20 21 7M-18 10l-3 -7m10 12l-2 -8m31 3l3 -7m-10 12l2 -8"
    ],
    [
      "back",
      "Manto de plumas solares",
      "M-22 -12L-45 -36 -61 -40 -68 -28 -58 -17 -71 -10 -57 2 -64 13 -43 22 -21 15 0 22 21 15 43 22 64 13 57 2 71 -10 58 -17 68 -28 61 -40 45 -36 22 -12Z",
      "M-60 -29L-17 12M-60 -8L-25 14M60 -29L17 12M60 -8L25 14"
    ]
  ],
  "velocidad": [
    [
      "neck",
      "Cuello de piloto acolchado",
      "M-30 -5L-23 -11Q0 3 23 -11L30 -5 24 11Q0 24 -24 11Z",
      "M-24 0Q0 14 24 0M-11 7L-6 12M6 12L11 7"
    ],
    [
      "hand",
      "Cronómetro de circuito",
      "M-8 -25H8V-18Q24 -13 24 5Q24 27 0 28Q-24 27 -24 5Q-24 -13 -8 -18Z",
      "M0 -12V5L11 11M-12 5H-8M12 5H8M0 18V14"
    ]
  ],
  "robots": [
    [
      "head",
      "Diadema de antenas mecánicas",
      "M-32 5Q0 -15 32 5V12Q0 -6 -32 12Z M-20 -4L-27 -28 -23 -35 -18 -28 -14 -5Z M20 -4L27 -28 23 -35 18 -28 14 -5Z",
      "M-28 -27H-20M20 -27H28M-10 0H10"
    ],
    [
      "face",
      "Visor de realidad aumentada",
      "M-36 -12H-6L0 -6 6 -12H36L32 13H8L0 5 -8 13H-32Z",
      "M-29 -5h16m-16 6h8m21 -6h16m-8 6h8"
    ]
  ],
  "plataformas": [
    [
      "clothes",
      "Sudadera de saltos",
      "M-23 -17Q0 -25 23 -17L34 -3 23 8 26 22H-26L-23 8 -34 -3Z",
      "M-12 -15Q0 0 12 -15M-15 10H15L10 19H-10Z"
    ],
    [
      "back",
      "Mochila de bloques apilados",
      "M20 -23H49V-7H60V26H17V9H7V-7H20Z",
      "M20 -7H49V9H20ZM17 9H60M34 9V26M10 -5H20"
    ]
  ],
  "campeones": [
    [
      "neck",
      "Banda de campeón cruzada",
      "M-24 -5L-12 -10 26 18 18 29Z",
      "M-17 -3L19 23M-11 2L25 24"
    ],
    [
      "hand",
      "Banderín de torneo",
      "M-17 -29H22V0L2 -8 -17 0Z M-17 -29H-12V30H-17Z",
      "M-10 -22H15M-3 -17L2 -8 7 -17"
    ]
  ],
  "espacio": [
    [
      "head",
      "Casquete de radar lunar",
      "M-36 7Q-37 -27 0 -31Q37 -27 36 7L26 12Q0 -6 -26 12Z M9 -29L22 -43 28 -38 15 -26Z",
      "M-27 -4Q0 -23 27 -4M22 -43L32 -47"
    ],
    [
      "face",
      "Gafas de eclipse",
      "M-36 -9Q-23 -19 -7 -9L0 -5 7 -9Q23 -19 36 -9L31 10H8L0 1 -8 10H-31Z",
      "M-23 -9Q-10 -4 -22 5Q-33 0 -23 -9M23 -9Q10 -4 22 5Q33 0 23 -9"
    ]
  ],
  "juguetes": [
    [
      "clothes",
      "Chaleco de botones gigantes",
      "M-27 -17L-13 -8 0 -13 13 -8 27 -17 30 21Q0 27 -30 21Z",
      "M0 -11V23M-18 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M8 13a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ],
    [
      "back",
      "Mochila de oso de trapo",
      "M17 -17Q9 -32 23 -34Q32 -34 35 -22Q44 -24 52 -18Q63 -33 70 -20Q73 -11 64 -7Q68 9 56 22Q38 31 20 19Q7 7 17 -17Z",
      "M29 -8h2m19 0h2M35 5Q42 12 49 5M25 15H55"
    ]
  ],
  "dinosaurios": [
    [
      "neck",
      "Pañuelo de huellas fósiles",
      "M-28 -6Q0 7 28 -6L22 8 5 26 -19 11Z",
      "M-5 10l-3 -5m3 5l3 -6m-3 6l5 2M8 17l-3 -5m3 5l3 -5"
    ],
    [
      "hand",
      "Huevo de dinosaurio en cascarón",
      "M-23 1Q-20 -29 0 -31Q20 -29 23 1Q26 25 0 28Q-26 25 -23 1Z",
      "M-22 1L-13 -7 -5 3 4 -8 12 2 22 -4M-10 16h5m11 -4h4"
    ]
  ],
  "monstruos": [
    [
      "head",
      "Gorrito de ojo curioso",
      "M-35 9Q-35 -25 0 -25Q35 -25 35 9Z M-12 -23Q-12 -40 0 -40Q12 -40 12 -23Z",
      "M0 -34a5 5 0 1 0 0 10a5 5 0 1 0 0 -10M-25 3Q0 12 25 3"
    ],
    [
      "face",
      "Gafas de ojos saltones",
      "M-37 -2Q-37 -21 -19 -21Q-2 -21 -2 -2Q-2 17 -19 17Q-37 17 -37 -2Z M2 -2Q2 -21 19 -21Q37 -21 37 -2Q37 17 19 17Q2 17 2 -2Z",
      "M-30 -12L-24 -15M24 -15L30 -12M-2 -2H2"
    ]
  ],
  "submarinos": [
    [
      "clothes",
      "Chaleco salvavidas con hebillas",
      "M-25 -16L-11 -10 0 7 11 -10 25 -16 32 4 24 23H-24L-32 4Z",
      "M-22 -5L-12 15M22 -5L12 15M-23 8H23M-8 5H8V12H-8Z"
    ],
    [
      "back",
      "Aletas plegadas de explorador",
      "M-10 -8Q-28 -29 -50 -36L-65 -21 -61 5 -39 20 -19 14 0 26 19 14 39 20 61 5 65 -21 50 -36Q28 -29 10 -8Z",
      "M-52 -26L-27 10M-42 -31L-17 8M52 -26L27 10M42 -31L17 8"
    ]
  ],
  "construccion": [
    [
      "neck",
      "Cinta métrica de bolsillo",
      "M-28 -3Q0 17 28 -3L25 4Q0 22 -25 4Z M-10 8H10V24H-10Z",
      "M-7 12H7M-7 16H2M-7 20H7"
    ],
    [
      "hand",
      "Rodillo de pintura",
      "M-23 -26H16V-10H-23Z M16 -23H23V0H4V23H-3V-7H16Z",
      "M-18 -20H11M0 10V20"
    ]
  ],
  "ninja": [
    [
      "head",
      "Visera de entrenamiento de fútbol",
      "M-34 2Q0 -13 34 2L31 12Q0 3 -31 12Z M-34 2Q0 -2 43 9Q40 19 13 16L-31 12Z",
      "M-23 3Q0 -4 23 3"
    ],
    [
      "face",
      "Gafas deportivas protectoras",
      "M-37 -7L-31 -13H-11L0 -6 11 -13H31L37 -7 31 9H12L0 2 -12 9H-31Z",
      "M-27 -6H-14M14 -6H27"
    ]
  ],
  "caballeros": [
    [
      "clothes",
      "Tabardo del castillo",
      "M-24 -17L-12 -9H12L24 -17 31 1 23 6 27 25H-27L-23 6 -31 1Z",
      "M-10 -1H10V14L0 21 -10 14ZM-7 10V4H-2V10H2V4H7V10"
    ],
    [
      "back",
      "Capa de escudero con broche",
      "M-22 -13Q0 -6 22 -13L42 4 55 25Q31 19 0 27Q-31 19 -55 25L-42 4Z",
      "M-20 -7L-37 18M20 -7L37 18M-7 -7H7V2H-7Z"
    ]
  ],
  "criaturas": [
    [
      "neck",
      "Collar de semilla luminosa",
      "M-27 -4Q0 11 27 -4L24 3Q0 20 -24 3Z M0 6Q17 11 11 20Q0 33 -11 20Q-17 11 0 6Z",
      "M0 10V23M-6 14L0 19 6 14"
    ],
    [
      "hand",
      "Maceta de criatura brote",
      "M-19 1H19L14 24H-14Z M-2 1V-14Q-27 -19 -21 -31Q-3 -33 0 -17Q3 -33 21 -31Q27 -19 2 -14V1Z",
      "M-14 9H14M-16 -25L-2 -15M16 -25L2 -15"
    ]
  ]
};
export const ORIGINAL_SPECIAL_DESIGNS:Record<string,OriginalDesign>={
  "legacy_capa": [
    "back",
    "Capa de héroe con hombreras",
    "M-25 -13L-40 -15 -50 -2 -43 8 -60 24Q0 9 60 24L43 8 50 -2 40 -15 25 -13Z",
    "M-35 -10L-43 0M35 -10L43 0M-18 -8L-25 17M18 -8L25 17"
  ],
  "legacy_alas": [
    "back",
    "Alas de mariposa monarca",
    "M0 6Q-22 -61 -64 -61Q-83 -40 -56 -8Q-75 14 -40 30Q-12 34 0 6Q12 34 40 30Q75 14 56 -8Q83 -40 64 -61Q22 -61 0 6Z",
    "M-59 -50L-7 3M-53 -5L-8 6M-40 19L-9 10M59 -50L7 3M53 -5L8 6M40 19L9 10"
  ],
  "mission_story_puzzle": [
    "hand",
    "Libro de cuentos desplegable",
    "M-27 -13Q-14 -23 0 -9Q14 -23 27 -13V17Q14 7 0 21Q-14 7 -27 17Z M-12 -9L-12 -25 0 -32 12 -25 12 -9Z",
    "M0 -9V21M-20 0L-8 3M8 3L20 0M-5 -16H5"
  ],
  "mission_add_sub": [
    "neck",
    "Medalla de las sumas",
    "M-22 -5L-10 -9 0 9 10 -9 22 -5 9 17H-9Z M0 8L12 15V27L0 34 -12 27V15Z",
    "M-5 21H5M0 16V26"
  ],
  "mission_numbers_write": [
    "neck",
    "Bufanda de exploración con bolsillo",
    "M-28 -4Q0 12 28 -4L25 8 15 12 20 32 7 35 3 12Q-12 17 -25 8Z",
    "M-24 3Q0 18 24 3M8 22H16V29H8Z"
  ],
  "shop_rose": [
    "head",
    "Corona de rosas de jardín",
    "M-32 7Q0 -18 32 7L29 12Q0 -10 -29 12Z M-24 -5Q-35 -14 -25 -24Q-15 -32 -7 -20Q3 -35 13 -24Q22 -30 29 -17Q36 -5 25 2Q14 -4 7 0Q-9 3 -24 -5Z",
    "M-21 -18q10 -5 10 4q-5 6 -9 0M8 -20q10 -4 10 4q-6 6 -9 0"
  ],
  "shop_glasses": [
    "face",
    "Gafas hexagonales de colores",
    "M-34 -9L-25 -15 -12 -15 -4 -9 -7 9 -20 15 -33 8Z M4 -9L12 -15 25 -15 34 -9 33 8 20 15 7 9Z",
    "M-4 -4H4M-30 -6L-24 -10M24 -10L30 -6"
  ],
  "shop_coat": [
    "clothes",
    "Chaqueta de paseo con cierre diagonal",
    "M-27 -17L-12 -11 0 -6 12 -11 27 -17 34 -1 25 7 27 23H-27L-25 7 -34 -1Z",
    "M-16 -10L11 23M-17 13H-7M12 6H23M-24 -9L-16 -4"
  ],
  "shop_dragon": [
    "back",
    "Alas de dragón de membrana redonda",
    "M0 10Q-24 -43 -58 -47Q-78 -37 -65 -12Q-49 -17 -45 5Q-27 0 -24 19L0 27 24 19Q27 0 45 5Q49 -17 65 -12Q78 -37 58 -47Q24 -43 0 10Z",
    "M-57 -39L-9 17M-45 3L-28 -21M57 -39L9 17M45 3L28 -21"
  ],
  "shop_lamp": [
    "hand",
    "Farol de paseo de techo curvo",
    "M-10 -22Q0 -36 10 -22L22 -11 16 24H-16L-22 -11Z",
    "M-18 -9H18M-8 -8V18M8 -8V18M-14 23H14"
  ]
};
export function originalDesign(id:string):OriginalDesign|undefined {
 if(id.startsWith('wear_')){const match=/^wear_(.+)_([01])$/.exec(id);if(match)return ORIGINAL_WORLD_DESIGNS[match[1] as WorldId]?.[Number(match[2]) as 0|1];}
 return ORIGINAL_SPECIAL_DESIGNS[id]??DISTINCT_VARIANTS[id];
}
