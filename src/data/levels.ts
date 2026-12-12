import { AreaId, ConcreteDifficulty } from '../types/lea';

export interface AdventureArea {
  id: AreaId;
  title: string;
  subtitle: string;
  artKey: string;
  colorFrom: string;
  colorTo: string;
  group: 'core' | 'new';
  skillId: string;
  spokenIntro: string;
  clipFile?: string;
}

export interface AdventureLevel {
  id: string;
  area: AreaId;
  stageNumber: number;
  title: string;
  description: string;
  difficulty: ConcreteDifficulty;
  mechanic: string;
  skillId: string;
}

/**
 * Preserves the exact order of the 5 original areas first:
 * 1. Números, 2. Sumas, 3. Monosílabos, 4. Sílabas, 5. Abecedario
 * Followed cleanly by the new LEA 2.0 core areas.
 */
export const CORE_AREAS: AdventureArea[] = [
  {
    id: 'numeros',
    title: 'Números',
    subtitle: 'Contar y buscar',
    artKey: 'numeros',
    colorFrom: '#fb7185',
    colorTo: '#f43f5e',
    group: 'core',
    skillId: 'math_count',
    spokenIntro: 'Números. Vamos a contar y encontrar números.',
    clipFile: 'inst_find_num.mp3',
  },
  {
    id: 'sumas',
    title: 'Sumas',
    subtitle: 'Sumar con dibujos',
    artKey: 'sumas',
    colorFrom: '#fbbf24',
    colorTo: '#f97316',
    group: 'core',
    skillId: 'math_add',
    spokenIntro: 'Sumas. Vamos a juntar objetos y descubrir el total.',
  },
  {
    id: 'mono',
    title: 'Monosílabos',
    subtitle: 'ma · me · mi · mo · mu',
    artKey: 'mono_sil',
    colorFrom: '#a78bfa',
    colorTo: '#7c3aed',
    group: 'core',
    skillId: 'read_syllables',
    spokenIntro: 'Monosílabos. Toca el dado o elige una familia para practicar.',
    clipFile: 'inst_mono_choose.mp3',
  },
  {
    id: 'silabas',
    title: 'Sílabas',
    subtitle: 'Armar palabras',
    artKey: 'silabas',
    colorFrom: '#2dd4bf',
    colorTo: '#0d9488',
    group: 'core',
    skillId: 'read_words',
    spokenIntro: 'Sílabas. Escucha la palabra y ármala en orden.',
    clipFile: 'inst_word_build.mp3',
  },
  {
    id: 'abc',
    title: 'Abecedario',
    subtitle: 'Todas las letras con su dibujo',
    artKey: 'abc',
    colorFrom: '#60a5fa',
    colorTo: '#2563eb',
    group: 'core',
    skillId: 'read_abc',
    spokenIntro: 'Abecedario. Explora y encuentra todas las letras.',
    clipFile: 'inst_abc_explore.mp3',
  },
];

export const NEW_AREAS: AdventureArea[] = [
  {
    id: 'restas',
    title: 'Restas',
    subtitle: 'Quitar y descubrir',
    artKey: 'restas',
    colorFrom: '#fb923c',
    colorTo: '#ea580c',
    group: 'new',
    skillId: 'math_sub',
    spokenIntro: 'Restas. Vamos a quitar objetos y ver cuántos quedan.',
  },
  {
    id: 'escritura',
    title: 'Escritura',
    subtitle: 'Trazar con el dedo',
    artKey: 'escritura',
    colorFrom: '#34d399',
    colorTo: '#059669',
    group: 'new',
    skillId: 'write_trace',
    spokenIntro: 'Escritura. Sigue el camino brillante con tu dedo.',
  },
  {
    id: 'memorama',
    title: 'Memorama',
    subtitle: 'Encuentra las parejas',
    artKey: 'memorama',
    colorFrom: '#f472b6',
    colorTo: '#db2777',
    group: 'new',
    skillId: 'logic_memory',
    spokenIntro: 'Memorama. Voltea las tarjetas y encuentra cada pareja.',
  },
  {
    id: 'rompecabezas',
    title: 'Rompecabezas',
    subtitle: 'Arma la aventura',
    artKey: 'rompecabezas',
    colorFrom: '#818cf8',
    colorTo: '#4f46e5',
    group: 'new',
    skillId: 'logic_puzzle',
    spokenIntro: 'Rompecabezas. Coloca cada pieza en su lugar.',
  },
  {
    id: 'logica',
    title: 'Lógica',
    subtitle: 'Patrones y comparar',
    artKey: 'logica',
    colorFrom: '#38bdf8',
    colorTo: '#0284c7',
    group: 'new',
    skillId: 'logic_patterns',
    spokenIntro: 'Lógica. Descubre patrones y dónde hay más.',
  },
  {
    id: 'cuentos',
    title: 'Cuentos',
    subtitle: 'Historias interactivas',
    artKey: 'cuentos',
    colorFrom: '#c084fc',
    colorTo: '#9333ea',
    group: 'new',
    skillId: 'read_stories',
    spokenIntro: 'Cuentos interactivos. Escucha, toca las palabras y decide la historia.',
  },
];

export const ALL_AREAS: AdventureArea[] = [...CORE_AREAS, ...NEW_AREAS];

/**
 * Generates the progressive level map (165 structured stages across all 11 areas,
 * every single stage playable with real progressive difficulty parameters).
 */
export function buildAdventureLevels(): AdventureLevel[] {
  const levels: AdventureLevel[] = [];
  const stageConfigs: Record<AreaId, { mechanics: string[]; labels: string[] }> = {
    numeros: {
      mechanics: ['count', 'findNum', 'bubblesNum'],
      labels: ['Cantidades 1–3', 'Cantidades 1–5', 'Cantidades 1–10', 'Números 1–20', 'Secuencias hasta 50'],
    },
    sumas: {
      mechanics: ['sumVisual', 'sumStars', 'sumVisual'],
      labels: ['Sumar hasta 5', 'Sumar hasta 8', 'Sumar hasta 10', 'Sumar hasta 15', 'Sumar hasta 20'],
    },
    mono: {
      mechanics: ['monoListen', 'monoBubbles', 'monoComplete'],
      labels: ['Familias M, P, S', 'Familias L, T, N, D', 'Mezcla básica', 'Nuevas F, B, R, C', 'Sílabas complejas'],
    },
    silabas: {
      mechanics: ['buildWord', 'completeWord', 'buildWord'],
      labels: ['2 sílabas directas', '2 sílabas variadas', '3 sílabas', 'Palabras con tildes', '4 sílabas'],
    },
    abc: {
      mechanics: ['abcFind', 'abcPicture', 'abcBubbles'],
      labels: ['Vocales', 'Consonantes fáciles', 'Abecedario completo', 'Mayúscula y minúscula', 'Sonido inicial'],
    },
    restas: {
      mechanics: ['subVisual', 'subStars', 'subVisual'],
      labels: ['Quitar hasta 5', 'Restar hasta 8', 'Restar hasta 10', 'Restar hasta 15', 'Restar hasta 20'],
    },
    escritura: {
      mechanics: ['trace'],
      labels: ['Trazos suaves', 'Vocales', 'Números 1–5', 'Consonantes M–T', 'Práctica libre'],
    },
    memorama: {
      mechanics: ['memory'],
      labels: ['4 tarjetas', '6 tarjetas', '8 tarjetas', '12 tarjetas', '16 tarjetas'],
    },
    rompecabezas: {
      mechanics: ['puzzle'],
      labels: ['4 piezas (2×2)', '6 piezas (3×2)', '9 piezas (3×3)', '12 piezas (4×3)', 'Reto libre'],
    },
    logica: {
      mechanics: ['compare', 'pattern', 'oddOne'],
      labels: ['¿Dónde hay más?', 'Patrones de 2', 'Encuentra el diferente', 'Patrones de 3', 'Comparar cantidades'],
    },
    cuentos: {
      mechanics: ['story'],
      labels: ['La luna y el sapo', 'El mono y el mapa', 'La sirena y la perla', 'Lectura lenta', 'Comprensión'],
    },
  };

  for (const area of ALL_AREAS) {
    const cfg = stageConfigs[area.id];
    for (let i = 0; i < 15; i++) {
      const diff = (Math.floor(i / 3) + 1) as ConcreteDifficulty;
      const mechanic = cfg.mechanics[i % cfg.mechanics.length];
      const label = cfg.labels[diff - 1];
      levels.push({
        id: `${area.id}_lv_${i + 1}`,
        area: area.id,
        stageNumber: i + 1,
        title: `${area.title} · Etapa ${i + 1}`,
        description: label,
        difficulty: diff,
        mechanic,
        skillId: area.skillId,
      });
    }
  }
  return levels;
}

export const ADVENTURE_LEVELS: AdventureLevel[] = buildAdventureLevels();
