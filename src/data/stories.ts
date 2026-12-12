import { WorldId } from '../types/lea';

export interface StoryChoice {
  label: string;
  artKey: string;
  nextPageIndex: number;
  spokenFeedback: string;
}

export interface StoryQuestion {
  prompt: string;
  options: { label: string; artKey: string; correct: boolean }[];
}

export interface StoryPage {
  id: string;
  artKeys: string[];
  words: string[]; // tappable decodable words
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
        artKeys: ['sapo', 'pato', 'luna'],
        words: ['Su', 'amigo', 'el', 'pato', 'llega', 'con', 'una', 'pelota.'],
        fullText: 'Su amigo el pato llega con una pelota.',
        question: {
          prompt: '¿Quién llegó con una pelota?',
          options: [
            { label: 'El pato', artKey: 'pato', correct: true },
            { label: 'El oso', artKey: 'oso', correct: false },
            { label: 'La vaca', artKey: 'vaca', correct: false },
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
          prompt: '¿Qué llevaba el mono en su mano al principio?',
          options: [
            { label: 'Un mapa', artKey: 'mapa', correct: true },
            { label: 'Un dado', artKey: 'dado', correct: false },
            { label: 'Un queso', artKey: 'queso', correct: false },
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
          prompt: '¿Cuántas estrellas de mar contaron juntos?',
          options: [
            { label: 'Tres (3)', artKey: 'estrella', correct: true },
            { label: 'Una (1)', artKey: 'luna', correct: false },
            { label: 'Ocho (8)', artKey: 'sol', correct: false },
          ],
        },
      },
    ],
  },
];
