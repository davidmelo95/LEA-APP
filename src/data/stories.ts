import { WorldId } from '../types/lea';
import { TAUGHT_SYLLABLE_TO_FAMILY } from './curriculum';
import { classifyStoryReadingModality, type StoryReadingClassification } from './curriculumProgression';

export interface StoryChoice {
  label: string;
  artKey: string;
  nextPageIndex: number;
  spokenFeedback: string;
}

export interface StoryQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string; artKey: string; correct: boolean }[];
}

export interface StoryPage {
  id: string;
  artKeys: string[];
  words: string[];
  fullText: string;
  choice?: {
    prompt: string;
    options: StoryChoice[];
  };
  question?: StoryQuestion;
  audioReviewFlag?: string;
  pendingAudioClipsFase8?: readonly string[];
}

export interface InteractiveStory {
  id: string;
  title: string;
  subtitle: string;
  worldId: WorldId;
  coverArt: string;
  tier: 1 | 2 | 3;
  pages: StoryPage[];
}

export const INTERACTIVE_STORIES: InteractiveStory[] = [
  {
    id: 'luna_y_sapo',
    title: 'La luna y el sapo',
    subtitle: 'Palabras con M, P, S y L',
    worldId: 'bosque',
    coverArt: 'sapo',
    tier: 1,
    pages: [
      {
        id: 'p1',
        artKeys: ['luna', 'sapo'],
        words: ['La', 'luna', 'sale', 'y', 'el', 'sapo', 'salta.'],
        fullText: 'La luna sale y el sapo salta.',
      },
      {
        id: 'p2',
        artKeys: ['sapo', 'mesa', 'sopa'],
        words: ['El', 'sapo', 've', 'una', 'mesa', 'con', 'sopa', 'y', 'miel.'],
        fullText: 'El sapo ve una mesa con sopa y miel.',
        choice: {
          prompt: '¿Qué prueba primero el sapo?',
          options: [
            {
              label: 'La sopa tibia',
              artKey: 'sopa',
              nextPageIndex: 2,
              spokenFeedback: '¡Mmm! El sapo prueba la sopa tibia.',
            },
            {
              label: 'La miel dulce',
              artKey: 'miel',
              nextPageIndex: 2,
              spokenFeedback: '¡Qué rico! El sapo saborea la miel dulce.',
            },
          ],
        },
      },
      {
        id: 'p3',
        artKeys: ['sapo', 'pato', 'pelota'],
        words: ['Su', 'amigo', 'el', 'pato', 'llega', 'con', 'una', 'pelota.'],
        fullText: 'Su amigo el pato llega con una pelota.',
        question: {
          id: 'q_luna_sapo_1',
          prompt: '¿Quién llegó con una pelota?',
          options: [
            { id: 'pato', label: 'El pato', artKey: 'pato', correct: true },
            { id: 'oso', label: 'El oso', artKey: 'oso', correct: false },
            { id: 'vaca', label: 'La vaca', artKey: 'vaca', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'mono_mapa',
    title: 'El mono y el mapa',
    subtitle: 'Palabras con M, P, T y N',
    worldId: 'plataformas',
    coverArt: 'mono',
    tier: 2,
    pages: [
      {
        id: 'm1',
        artKeys: ['mono', 'mapa'],
        words: ['El', 'mono', 'toma', 'su', 'mapa', 'en', 'la', 'mano.'],
        fullText: 'El mono toma su mapa en la mano.',
      },
      {
        id: 'm2',
        artKeys: ['tomate', 'melon', 'pina'],
        words: ['En', 'la', 'isla', 'encuentra', 'un', 'tomate', 'y', 'una', 'piña.'],
        fullText: 'En la isla encuentra un tomate y una piña.',
        choice: {
          prompt: '¿Qué fruta guarda en su mochila?',
          options: [
            {
              label: 'La piña',
              artKey: 'pina',
              nextPageIndex: 2,
              spokenFeedback: 'El mono guarda la piña con una sonrisa.',
            },
            {
              label: 'El melón',
              artKey: 'melon',
              nextPageIndex: 2,
              spokenFeedback: 'El mono guarda el melón para compartirlo.',
            },
          ],
        },
        audioReviewFlag: 'revisar_fase8_mono_mapa_m2_melon',
        pendingAudioClipsFase8: ['story_mono_mapa_p2.mp3'],
      },
      {
        id: 'm3',
        artKeys: ['mono', 'sol', 'nube'],
        words: ['El', 'sol', 'brilla', 'y', 'el', 'mono', 'comparte', 'su', 'tesoro.'],
        fullText: 'El sol brilla y el mono comparte su tesoro.',
        question: {
          id: 'q_mono_mapa_1',
          prompt: '¿Qué llevaba el mono en su mano al principio?',
          options: [
            { id: 'mapa', label: 'Un mapa', artKey: 'mapa', correct: true },
            { id: 'dado', label: 'Un dado', artKey: 'dado', correct: false },
            { id: 'queso', label: 'Un queso', artKey: 'queso', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'sirena_perla',
    title: 'La sirena y la perla',
    subtitle: 'Lectura y conteo en el mar',
    worldId: 'sirenas',
    coverArt: 'sirena',
    tier: 2,
    pages: [
      {
        id: 's1',
        artKeys: ['sirena', 'delfin'],
        words: ['La', 'sirena', 'nada', 'junto', 'al', 'delfín', 'azul.'],
        fullText: 'La sirena nada junto al delfín azul.',
      },
      {
        id: 's2',
        artKeys: ['ballena', 'estrella'],
        words: ['Juntos', 'cuentan', 'tres', 'estrellas', 'de', 'mar', 'brillantes.'],
        fullText: 'Juntos cuentan tres estrellas de mar brillantes.',
        question: {
          id: 'q_sirena_1',
          prompt: '¿Cuántas estrellas de mar contaron juntos?',
          options: [
            { id: 'tres', label: 'Tres (3)', artKey: 'estrella', correct: true },
            { id: 'una', label: 'Una (1)', artKey: 'luna', correct: false },
            { id: 'ocho', label: 'Ocho (8)', artKey: 'sol', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'dado_dinosaurio',
    title: 'El dado del dinosaurio',
    subtitle: 'Palabras con D, N y T',
    worldId: 'dinosaurios',
    coverArt: 'dino',
    tier: 2,
    pages: [
      {
        id: 'd1',
        artKeys: ['dino', 'dado'],
        words: ['Un', 'dinosaurio', 'tiene', 'un', 'dado', 'en', 'su', 'nido.'],
        fullText: 'Un dinosaurio tiene un dado en su nido.',
      },
      {
        id: 'd2',
        artKeys: ['dino', 'dona', 'naranja'],
        words: ['Después', 'de', 'jugar,', 'comparte', 'una', 'dona', 'con', 'su', 'amiga.'],
        fullText: 'Después de jugar, comparte una dona con su amiga.',
        question: {
          id: 'q_dino_1',
          prompt: '¿Dónde guardaba el dinosaurio su dado?',
          options: [
            { id: 'nido', label: 'En su nido', artKey: 'nido', correct: true },
            { id: 'casa', label: 'En una casa', artKey: 'casa', correct: false },
            { id: 'plato', label: 'En un plato', artKey: 'plato', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'mariposa_faro',
    title: 'La mariposa y el faro',
    subtitle: 'Cuento acompañado con R, F y C',
    worldId: 'biblioteca',
    coverArt: 'mariposa',
    tier: 3,
    pages: [
      {
        id: 'f1',
        artKeys: ['mariposa', 'faro'],
        words: ['La', 'mariposa', 'vuela', 'cerca', 'del', 'faro', 'luminoso.'],
        fullText: 'La mariposa vuela cerca del faro luminoso.',
      },
      {
        id: 'f2',
        artKeys: ['foca', 'corona', 'flor'],
        words: ['Una', 'foca', 'amable', 'le', 'regala', 'una', 'flor', 'de', 'colores.'],
        fullText: 'Una foca amable le regala una flor de colores.',
        question: {
          id: 'q_faro_1',
          prompt: '¿Qué le regaló la foca a la mariposa?',
          options: [
            { id: 'flor', label: 'Una flor', artKey: 'flor', correct: true },
            { id: 'corona', label: 'Una corona', artKey: 'corona', correct: false },
            { id: 'faro', label: 'Un faro', artKey: 'faro', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'jardin_hadas',
    title: 'El jardín de las hadas',
    subtitle: 'Palabras dulces y amistad',
    worldId: 'hadas',
    coverArt: 'flor',
    tier: 1,
    pages: [
      {
        id: 'h1',
        artKeys: ['flor', 'abeja', 'corona'],
        words: ['En', 'el', 'jardín', 'mágico', 'una', 'abeja', 'cuida', 'una', 'flor.'],
        fullText: 'En el jardín mágico una abeja cuida una flor.',
      },
      {
        id: 'h2',
        artKeys: ['mariposa', 'miel', 'tulipan'],
        words: ['Llega', 'una', 'mariposa', 'a', 'compartir', 'gotas', 'de', 'miel.'],
        fullText: 'Llega una mariposa a compartir gotas de miel.',
        choice: {
          prompt: '¿Qué flor visitan juntas ahora?',
          options: [
            {
              label: 'El tulipán rosa',
              artKey: 'tulipan',
              nextPageIndex: 2,
              spokenFeedback: '¡Qué lindo! Vuelan felices hasta el tulipán rosa.',
            },
            {
              label: 'La flor dorada',
              artKey: 'flor',
              nextPageIndex: 2,
              spokenFeedback: '¡Brilla hermoso! Bailan alrededor de la flor dorada.',
            },
          ],
        },
      },
      {
        id: 'h3',
        artKeys: ['abeja', 'mariposa', 'estrella'],
        words: ['Al', 'caer', 'la', 'tarde', 'miran', 'una', 'estrella', 'brillar.'],
        fullText: 'Al caer la tarde miran una estrella brillar.',
        question: {
          id: 'q_hadas_1',
          prompt: '¿Quién cuidaba la flor al inicio del cuento?',
          options: [
            { id: 'abeja', label: 'La abeja', artKey: 'abeja', correct: true },
            { id: 'lobo', label: 'El lobo', artKey: 'lobo', correct: false },
            { id: 'tren', label: 'El tren', artKey: 'tren', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'pinguino_cristal',
    title: 'El reino de cristal',
    subtitle: 'Aventura en la nieve con F, B y C',
    worldId: 'hielo',
    coverArt: 'corona',
    tier: 2,
    pages: [
      {
        id: 'c1',
        artKeys: ['oso', 'corona', 'nube'],
        words: ['El', 'oso', 'blanco', 'encuentra', 'una', 'corona', 'de', 'hielo.'],
        fullText: 'El oso blanco encuentra una corona de hielo.',
      },
      {
        id: 'c2',
        artKeys: ['buho', 'sueter', 'taza'],
        words: ['Su', 'amigo', 'el', 'búho', 'le', 'trae', 'un', 'suéter', 'calientito.'],
        fullText: 'Su amigo el búho le trae un suéter calientito.',
        choice: {
          prompt: '¿Qué toman para calentarse en la nieve?',
          options: [
            {
              label: 'Una taza de chocolate',
              artKey: 'chocolate',
              nextPageIndex: 2,
              spokenFeedback: '¡Delicioso! El chocolate tibio los llena de alegría.',
            },
            {
              label: 'Una sopa calientita',
              artKey: 'sopa',
              nextPageIndex: 2,
              spokenFeedback: '¡Qué rico! La sopa calientita les da mucha energía.',
            },
          ],
        },
      },
      {
        id: 'c3',
        artKeys: ['oso', 'buho', 'estrella'],
        words: ['Juntos', 'patinan', 'bajo', 'las', 'estrellas', 'de', 'cristal.'],
        fullText: 'Juntos patinan bajo las estrellas de cristal.',
        question: {
          id: 'q_cristal_1',
          prompt: '¿Qué le regaló el búho al oso blanco?',
          options: [
            { id: 'sueter', label: 'Un suéter', artKey: 'sueter', correct: true },
            { id: 'zapato', label: 'Un zapato', artKey: 'zapato', correct: false },
            { id: 'pelota', label: 'Una pelota', artKey: 'pelota', correct: false },
          ],
        },
      },
    ],
  },
  {
    id: 'cohete_estrellas',
    title: 'Viaje a las estrellas',
    subtitle: 'Comprensión y aventura en el espacio',
    worldId: 'espacio',
    coverArt: 'estrella',
    tier: 3,
    pages: [
      {
        id: 'e1',
        artKeys: ['vuelo', 'luna', 'estrella'],
        words: ['Una', 'nave', 'viaja', 'despacio', 'hacia', 'la', 'luna', 'dorada.'],
        fullText: 'Una nave viaja despacio hacia la luna dorada.',
      },
      {
        id: 'e2',
        artKeys: ['gato', 'brujula', 'mapa'],
        words: ['El', 'gato', 'astronauta', 'usa', 'su', 'brújula', 'para', 'no', 'perderse.'],
        fullText: 'El gato astronauta usa su brújula para no perderse.',
        choice: {
          prompt: '¿A dónde viaja primero el gato astronauta?',
          options: [
            {
              label: 'La luna brillante',
              artKey: 'luna',
              nextPageIndex: 2,
              spokenFeedback: '¡Despegue! El gato aterriza suavemente en la luna brillante.',
            },
            {
              label: 'El sol lejano',
              artKey: 'sol',
              nextPageIndex: 2,
              spokenFeedback: '¡Qué aventura! Observa el sol brillante desde su ventana.',
            },
          ],
        },
        audioReviewFlag: 'regenerar_fase8_cohete_e2_prompt',
        pendingAudioClipsFase8: ['¿A dónde viaja primero el gato astronauta?'],
      },
      {
        id: 'e3',
        artKeys: ['gato', 'guitarra', 'estrella'],
        words: ['Al', 'llegar,', 'toca', 'una', 'canción', 'en', 'su', 'guitarra', 'espacial.'],
        fullText: 'Al llegar, toca una canción en su guitarra espacial.',
        question: {
          id: 'q_espacio_1',
          prompt: '¿Qué instrumento tocó el gato astronauta al llegar?',
          options: [
            { id: 'guitarra', label: 'Una guitarra', artKey: 'guitarra', correct: true },
            { id: 'xilofono', label: 'Un xilófono', artKey: 'xilofono', correct: false },
            { id: 'violin', label: 'Un violín', artKey: 'violin', correct: false },
          ],
        },
      },
    ],
  },
  ...[
  {
    "id": "pato_pelota",
    "title": "El pato y la pelota",
    "subtitle": "Escucha y recuerda",
    "worldId": "bosque",
    "coverArt": "pato",
    "tier": 1,
    "pages": [
      {
        "id": "p1",
        "fullText": "El pato juega con una pelota.",
        "artKeys": [
          "pato",
          "pelota"
        ],
        "words": [
          "El",
          "pato",
          "juega",
          "con",
          "una",
          "pelota."
        ]
      },
      {
        "id": "p2",
        "fullText": "La pelota rueda bajo la mesa.",
        "artKeys": [
          "pelota",
          "mesa"
        ],
        "words": [
          "La",
          "pelota",
          "rueda",
          "bajo",
          "la",
          "mesa."
        ],
        "question": {
          "id": "q_pato_pelota_2",
          "prompt": "¿Dónde quedó la pelota?",
          "options": [
            {
              "id": "mesa",
              "artKey": "mesa",
              "label": "Debajo de la mesa",
              "correct": true
            },
            {
              "id": "cama",
              "artKey": "cama",
              "label": "Debajo de la cama",
              "correct": false
            },
            {
              "id": "silla",
              "artKey": "silla",
              "label": "Debajo de la silla",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "Su amiga la rana lo ayuda a sacar la pelota.",
        "artKeys": [
          "pato",
          "rana",
          "pelota"
        ],
        "words": [
          "Su",
          "amiga",
          "la",
          "rana",
          "lo",
          "ayuda",
          "a",
          "sacar",
          "la",
          "pelota."
        ],
        "question": {
          "id": "q_pato_pelota_3",
          "prompt": "¿Quién ayudó al pato?",
          "options": [
            {
              "id": "rana",
              "artKey": "rana",
              "label": "La rana",
              "correct": true
            },
            {
              "id": "gato",
              "artKey": "gato",
              "label": "El gato",
              "correct": false
            },
            {
              "id": "oso",
              "artKey": "oso",
              "label": "El oso",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "nube_lluvia",
    "title": "La nube que regó el jardín",
    "subtitle": "Causas y consecuencias",
    "worldId": "hadas",
    "coverArt": "nube",
    "tier": 1,
    "pages": [
      {
        "id": "p1",
        "fullText": "Una flor tiene sed. La tierra está seca.",
        "artKeys": [
          "flor",
          "maceta"
        ],
        "words": [
          "Una",
          "flor",
          "tiene",
          "sed.",
          "La",
          "tierra",
          "está",
          "seca."
        ]
      },
      {
        "id": "p2",
        "fullText": "Una nube trae lluvia al jardín.",
        "artKeys": [
          "nube",
          "flor"
        ],
        "words": [
          "Una",
          "nube",
          "trae",
          "lluvia",
          "al",
          "jardín."
        ],
        "question": {
          "id": "q_nube_lluvia_2",
          "prompt": "¿Qué trajo agua a la flor?",
          "options": [
            {
              "id": "nube",
              "artKey": "nube",
              "label": "La nube",
              "correct": true
            },
            {
              "id": "sol",
              "artKey": "sol",
              "label": "El sol",
              "correct": false
            },
            {
              "id": "luna",
              "artKey": "luna",
              "label": "La luna",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "La flor se abre y llega una mariposa.",
        "artKeys": [
          "flor",
          "mariposa"
        ],
        "words": [
          "La",
          "flor",
          "se",
          "abre",
          "y",
          "llega",
          "una",
          "mariposa."
        ],
        "question": {
          "id": "q_nube_lluvia_3",
          "prompt": "¿Quién visitó la flor?",
          "options": [
            {
              "id": "mariposa",
              "artKey": "mariposa",
              "label": "La mariposa",
              "correct": true
            },
            {
              "id": "rana",
              "artKey": "rana",
              "label": "La rana",
              "correct": false
            },
            {
              "id": "pato",
              "artKey": "pato",
              "label": "El pato",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "memo_mochila",
    "title": "La mochila de Memo",
    "subtitle": "Recuerda objetos y acciones",
    "worldId": "plataformas",
    "coverArt": "mochila",
    "tier": 2,
    "pages": [
      {
        "id": "p1",
        "fullText": "Memo mete un mapa y una lupa en su mochila.",
        "artKeys": [
          "mochila",
          "mapa",
          "lupa"
        ],
        "words": [
          "Memo",
          "mete",
          "un",
          "mapa",
          "y",
          "una",
          "lupa",
          "en",
          "su",
          "mochila."
        ]
      },
      {
        "id": "p2",
        "fullText": "En el camino mira una semilla con su lupa.",
        "artKeys": [
          "semilla",
          "lupa"
        ],
        "words": [
          "En",
          "el",
          "camino",
          "mira",
          "una",
          "semilla",
          "con",
          "su",
          "lupa."
        ],
        "question": {
          "id": "q_memo_mochila_2",
          "prompt": "¿Qué usó para mirar la semilla?",
          "options": [
            {
              "id": "lupa",
              "artKey": "lupa",
              "label": "La lupa",
              "correct": true
            },
            {
              "id": "mapa",
              "artKey": "mapa",
              "label": "El mapa",
              "correct": false
            },
            {
              "id": "dado",
              "artKey": "dado",
              "label": "El dado",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "Al volver, guarda el mapa junto a la lupa.",
        "artKeys": [
          "mapa",
          "lupa",
          "mochila"
        ],
        "words": [
          "Al",
          "volver,",
          "guarda",
          "el",
          "mapa",
          "junto",
          "a",
          "la",
          "lupa."
        ],
        "question": {
          "id": "q_memo_mochila_3",
          "prompt": "¿Dónde guardó sus cosas al salir?",
          "options": [
            {
              "id": "mochila",
              "artKey": "mochila",
              "label": "En la mochila",
              "correct": true
            },
            {
              "id": "copa",
              "artKey": "copa",
              "label": "En la copa",
              "correct": false
            },
            {
              "id": "cuna",
              "artKey": "cuna",
              "label": "En la cuna",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "dino_nido",
    "title": "El nido de la amistad",
    "subtitle": "Orden y comprensión",
    "worldId": "dinosaurios",
    "coverArt": "dino",
    "tier": 2,
    "pages": [
      {
        "id": "p1",
        "fullText": "Un dinosaurio ve un nido vacío junto a un árbol.",
        "artKeys": [
          "dino",
          "nido",
          "pino"
        ],
        "words": [
          "Un",
          "dinosaurio",
          "ve",
          "un",
          "nido",
          "vacío",
          "junto",
          "a",
          "un",
          "árbol."
        ]
      },
      {
        "id": "p2",
        "fullText": "Busca una rama y la coloca cerca del nido.",
        "artKeys": [
          "rama",
          "nido"
        ],
        "words": [
          "Busca",
          "una",
          "rama",
          "y",
          "la",
          "coloca",
          "cerca",
          "del",
          "nido."
        ],
        "question": {
          "id": "q_dino_nido_2",
          "prompt": "¿Qué encontró el dinosaurio?",
          "options": [
            {
              "id": "rama",
              "artKey": "rama",
              "label": "Una rama",
              "correct": true
            },
            {
              "id": "dado",
              "artKey": "dado",
              "label": "Un dado",
              "correct": false
            },
            {
              "id": "rosa",
              "artKey": "rosa",
              "label": "Una rosa",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "Un pájaro vuelve al nido y descansa sobre la rama.",
        "artKeys": [
          "pajaro",
          "rama",
          "nido"
        ],
        "words": [
          "Un",
          "pájaro",
          "vuelve",
          "al",
          "nido",
          "y",
          "descansa",
          "sobre",
          "la",
          "rama."
        ],
        "question": {
          "id": "q_dino_nido_3",
          "prompt": "¿Quién volvió al nido?",
          "options": [
            {
              "id": "pajaro",
              "artKey": "pajaro",
              "label": "El pájaro",
              "correct": true
            },
            {
              "id": "gato",
              "artKey": "gato",
              "label": "El gato",
              "correct": false
            },
            {
              "id": "conejo",
              "artKey": "conejo",
              "label": "El conejo",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "regalo_oso",
    "title": "El regalo del oso",
    "subtitle": "Motivos y emociones",
    "worldId": "hielo",
    "coverArt": "oso",
    "tier": 3,
    "pages": [
      {
        "id": "p1",
        "fullText": "Hace frío. Un oso encuentra una bufanda junto a una roca.",
        "artKeys": [
          "oso",
          "bufanda",
          "roca"
        ],
        "words": [
          "Hace",
          "frío.",
          "Un",
          "oso",
          "encuentra",
          "una",
          "bufanda",
          "junto",
          "a",
          "una",
          "roca."
        ]
      },
      {
        "id": "p2",
        "fullText": "El oso ve a un conejo que tiembla y le ofrece la bufanda.",
        "artKeys": [
          "oso",
          "conejo",
          "bufanda"
        ],
        "words": [
          "El",
          "oso",
          "ve",
          "a",
          "un",
          "conejo",
          "que",
          "tiembla",
          "y",
          "le",
          "ofrece",
          "la",
          "bufanda."
        ],
        "question": {
          "id": "q_regalo_oso_2",
          "prompt": "¿Por qué le ofreció la bufanda?",
          "options": [
            {
              "id": "bufanda",
              "artKey": "bufanda",
              "label": "Porque tenía frío",
              "correct": true
            },
            {
              "id": "sopa",
              "artKey": "sopa",
              "label": "Porque tenía hambre",
              "correct": false
            },
            {
              "id": "pelota",
              "artKey": "pelota",
              "label": "Porque quería jugar",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "El conejo agradece el regalo y los dos descansan.",
        "artKeys": [
          "conejo",
          "oso"
        ],
        "words": [
          "El",
          "conejo",
          "agradece",
          "el",
          "regalo",
          "y",
          "los",
          "dos",
          "descansan."
        ],
        "question": {
          "id": "q_regalo_oso_3",
          "prompt": "¿Quién recibió la bufanda?",
          "options": [
            {
              "id": "conejo",
              "artKey": "conejo",
              "label": "El conejo",
              "correct": true
            },
            {
              "id": "oso",
              "artKey": "oso",
              "label": "El oso",
              "correct": false
            },
            {
              "id": "gato",
              "artKey": "gato",
              "label": "El gato",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "espacio_planeta",
    "title": "La nave y el planeta",
    "subtitle": "Pistas y decisiones",
    "worldId": "espacio",
    "coverArt": "nave",
    "tier": 3,
    "pages": [
      {
        "id": "p1",
        "fullText": "Una nave viaja hacia un planeta con un anillo brillante.",
        "artKeys": [
          "nave",
          "planeta_vocab"
        ],
        "words": [
          "Una",
          "nave",
          "viaja",
          "hacia",
          "un",
          "planeta",
          "con",
          "un",
          "anillo",
          "brillante."
        ]
      },
      {
        "id": "p2",
        "fullText": "La tripulante mira el mapa antes de acercarse al planeta.",
        "artKeys": [
          "mapa",
          "planeta_vocab"
        ],
        "words": [
          "La",
          "tripulante",
          "mira",
          "el",
          "mapa",
          "antes",
          "de",
          "acercarse",
          "al",
          "planeta."
        ],
        "question": {
          "id": "q_espacio_planeta_2",
          "prompt": "¿Qué consultó antes de acercarse?",
          "options": [
            {
              "id": "mapa",
              "artKey": "mapa",
              "label": "El mapa",
              "correct": true
            },
            {
              "id": "trompo",
              "artKey": "trompo",
              "label": "El trompo",
              "correct": false
            },
            {
              "id": "guitarra",
              "artKey": "guitarra",
              "label": "La guitarra",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "Observa el anillo desde lejos y regresa con un dibujo.",
        "artKeys": [
          "planeta_vocab",
          "dibujo",
          "casa"
        ],
        "words": [
          "Observa",
          "el",
          "anillo",
          "desde",
          "lejos",
          "y",
          "regresa",
          "con",
          "un",
          "dibujo."
        ],
        "question": {
          "id": "q_espacio_planeta_3",
          "prompt": "¿Qué trajo de vuelta?",
          "options": [
            {
              "id": "dibujo",
              "artKey": "dibujo",
              "label": "Un dibujo",
              "correct": true
            },
            {
              "id": "roca",
              "artKey": "roca",
              "label": "Una roca",
              "correct": false
            },
            {
              "id": "nube",
              "artKey": "nube",
              "label": "Una nube",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "gato_libro",
    "title": "El libro que compartieron",
    "subtitle": "Escucha y recuerda detalles",
    "worldId": "biblioteca",
    "coverArt": "libro",
    "tier": 1,
    "pages": [
      {
        "id": "p1",
        "fullText": "Un gato abre un libro junto a una mesa.",
        "artKeys": [
          "gato",
          "libro",
          "mesa"
        ],
        "words": [
          "Un",
          "gato",
          "abre",
          "un",
          "libro",
          "junto",
          "a",
          "una",
          "mesa."
        ]
      },
      {
        "id": "p2",
        "fullText": "En el libro encuentra un dibujo de una luna.",
        "artKeys": [
          "libro",
          "luna"
        ],
        "words": [
          "En",
          "el",
          "libro",
          "encuentra",
          "un",
          "dibujo",
          "de",
          "una",
          "luna."
        ],
        "question": {
          "id": "q_gato_libro_2",
          "prompt": "¿Qué dibujo encontró?",
          "options": [
            {
              "id": "luna",
              "artKey": "luna",
              "label": "La luna",
              "correct": true
            },
            {
              "id": "sol",
              "artKey": "sol",
              "label": "El sol",
              "correct": false
            },
            {
              "id": "flor",
              "artKey": "flor",
              "label": "La flor",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "El gato invita a un pato a mirar el libro.",
        "artKeys": [
          "gato",
          "pato",
          "libro"
        ],
        "words": [
          "El",
          "gato",
          "invita",
          "a",
          "un",
          "pato",
          "a",
          "mirar",
          "el",
          "libro."
        ],
        "question": {
          "id": "q_gato_libro_3",
          "prompt": "¿A quién invitó?",
          "options": [
            {
              "id": "pato",
              "artKey": "pato",
              "label": "Al pato",
              "correct": true
            },
            {
              "id": "oso",
              "artKey": "oso",
              "label": "Al oso",
              "correct": false
            },
            {
              "id": "rana",
              "artKey": "rana",
              "label": "A la rana",
              "correct": false
            }
          ]
        }
      }
    ]
  },
  {
    "id": "sirena_medusa",
    "title": "La visita de la medusa",
    "subtitle": "Detalles y amistad bajo el mar",
    "worldId": "sirenas",
    "coverArt": "medusa",
    "tier": 2,
    "pages": [
      {
        "id": "p1",
        "fullText": "Una medusa nada cerca de una estrella de mar.",
        "artKeys": [
          "medusa",
          "estrella"
        ],
        "words": [
          "Una",
          "medusa",
          "nada",
          "cerca",
          "de",
          "una",
          "estrella",
          "de",
          "mar."
        ]
      },
      {
        "id": "p2",
        "fullText": "Un delfín llega y la invita a nadar.",
        "artKeys": [
          "medusa",
          "delfin"
        ],
        "words": [
          "Un",
          "delfín",
          "llega",
          "y",
          "la",
          "invita",
          "a",
          "nadar."
        ],
        "question": {
          "id": "q_sirena_medusa_2",
          "prompt": "¿Quién llegó?",
          "options": [
            {
              "id": "delfin",
              "artKey": "delfin",
              "label": "El delfín",
              "correct": true
            },
            {
              "id": "ballena",
              "artKey": "ballena",
              "label": "La ballena",
              "correct": false
            },
            {
              "id": "rana",
              "artKey": "rana",
              "label": "La rana",
              "correct": false
            }
          ]
        }
      },
      {
        "id": "p3",
        "fullText": "Nadan juntos hasta ver un pez y vuelven a la estrella.",
        "artKeys": [
          "medusa",
          "delfin",
          "estrella"
        ],
        "words": [
          "Nadan",
          "juntos",
          "hasta",
          "ver",
          "un",
          "pez",
          "y",
          "vuelven",
          "a",
          "la",
          "estrella."
        ],
        "question": {
          "id": "q_sirena_medusa_3",
          "prompt": "¿A dónde volvieron?",
          "options": [
            {
              "id": "estrella",
              "artKey": "estrella",
              "label": "A la estrella",
              "correct": true
            },
            {
              "id": "luna",
              "artKey": "luna",
              "label": "A la luna",
              "correct": false
            },
            {
              "id": "casa",
              "artKey": "casa",
              "label": "A la casa",
              "correct": false
            }
          ]
        }
      }
    ]
  }
] as InteractiveStory[],
];

/**
 * Clasificación real de modalidad lectora para los 16 cuentos a partir de todas sus páginas.
 * Ningún cuento con sílabas fuera del catálogo enseñado se clasifica como lectura autónoma.
 */
export const STORY_READING_INFO: ReadonlyMap<string, StoryReadingClassification> = new Map(
  INTERACTIVE_STORIES.map((story) => [
    story.id,
    classifyStoryReadingModality(
      story.pages.map((p) => p.fullText),
      TAUGHT_SYLLABLE_TO_FAMILY,
    ),
  ]),
);

export function getStoryReadingInfo(storyId: string): StoryReadingClassification | undefined {
  return STORY_READING_INFO.get(storyId);
}
