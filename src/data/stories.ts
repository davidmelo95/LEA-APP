import { WorldId } from '../types/lea';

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
    subtitle: 'Lectura avanzada con R, F y C',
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
    subtitle: 'Lectura comprensiva en el espacio',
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
          prompt: '¿Qué planeta visita primero el gato astronauta?',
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
];
