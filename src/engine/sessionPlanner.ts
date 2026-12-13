import { AdventureLevel, ALL_AREAS, getLevelById, getLevelsForArea, getNextRecommendedLevel } from '../data/levels';
import { AreaId, ConcreteDifficulty, LogicKind, MemoryVariant, Profile } from '../types/lea';

export interface SessionRoundPlan {
  roundIndex: number;
  mechanic: string;
  logicKind?: LogicKind;
  label: string;
}

export interface PostSessionAction {
  kind: 'next_level' | 'reinforce_alt' | 'next_mechanic' | 'spaced_review' | 'next_area';
  label: string;
  spokenHint: string;
  area: AreaId;
  mechanic: string;
  levelId?: string;
  level?: AdventureLevel;
  difficultyOverride?: ConcreteDifficulty;
  memoryVariant?: MemoryVariant;
  logicKind?: LogicKind;
}

const MECHANIC_LABELS: Record<string, string> = {
  count: 'Contar objetos',
  findNum: 'Buscar número',
  bubblesNum: 'Burbujas numéricas',
  stars: 'Estrellas de números',
  sumVisual: 'Sumar juntando',
  sumStars: 'Estrellas de suma',
  subVisual: 'Quitar objetos',
  subStars: 'Estrellas de resta',
  monoListen: 'Escuchar sílaba',
  monoBubbles: 'Burbujas mágicas',
  monoComplete: 'Completar palabra',
  buildWord: 'Armar palabra',
  phraseRead: 'Leer frase',
  abcPicture: 'Letra y dibujo',
  abcBubbles: 'Burbujas de letras',
  abcCase: 'Mayúscula y minúscula',
  abcFind: 'Buscar en el ABC',
  phonological: 'Sonidos y rimas',
  trace: 'Trazar',
  memory: 'Memorama',
  puzzle: 'Rompecabezas',
  compare: 'Comparar',
  pattern: 'Patrones',
  oddOne: 'Diferente',
  sequence: 'Secuencia',
  classify: 'Clasificar',
  differences: 'Diferencias',
  hidden: 'Oculto',
  shadows: 'Sombras',
  shapes: 'Figuras',
  maze: 'Laberinto',
  soundSeq: 'Secuencia sonora',
  story: 'Cuento',
};

/**
 * Plans a varied, pedagogically compatible sequence of mechanics across a single session
 * so the child enjoys rich variety without jarring jumps.
 * Respects `fixedMechanicMode` when a parent explicitly asks to keep one mechanic fixed.
 */
export function planSessionRoundMechanics(
  area: AreaId,
  primaryMechanic: string,
  totalRounds: number,
  options?: {
    fixedMechanicMode?: boolean;
    difficulty?: ConcreteDifficulty;
    hasAllowedFamilies?: boolean;
  },
): SessionRoundPlan[] {
  const fixed = Boolean(options?.fixedMechanicMode);
  const diff = options?.difficulty ?? 1;

  if (fixed || totalRounds <= 1) {
    return Array.from({ length: Math.max(1, totalRounds) }, (_, i) => ({
      roundIndex: i,
      mechanic: primaryMechanic,
      label: MECHANIC_LABELS[primaryMechanic] ?? primaryMechanic,
    }));
  }

  let cycle: string[] = [primaryMechanic];

  if (area === 'numeros') {
    if (primaryMechanic === 'count') {
      cycle = ['count', 'findNum', 'count', 'bubblesNum', 'count', 'stars'];
    } else if (primaryMechanic === 'findNum') {
      cycle = ['findNum', 'bubblesNum', 'count', 'findNum', 'stars', 'findNum'];
    } else if (primaryMechanic === 'bubblesNum') {
      cycle = ['bubblesNum', 'findNum', 'stars', 'count', 'bubblesNum', 'findNum'];
    } else if (primaryMechanic === 'stars') {
      cycle = ['stars', 'findNum', 'bubblesNum', 'stars', 'count', 'stars'];
    }
  } else if (area === 'sumas') {
    cycle =
      primaryMechanic === 'sumStars'
        ? ['sumStars', 'sumVisual', 'sumStars', 'sumStars', 'sumVisual', 'sumStars']
        : ['sumVisual', 'sumVisual', 'sumStars', 'sumVisual', 'sumStars', 'sumVisual'];
  } else if (area === 'restas') {
    cycle =
      primaryMechanic === 'subStars'
        ? ['subStars', 'subVisual', 'subStars', 'subStars', 'subVisual', 'subStars']
        : ['subVisual', 'subVisual', 'subStars', 'subVisual', 'subStars', 'subVisual'];
  } else if (area === 'mono') {
    if (primaryMechanic === 'monoListen') {
      cycle = ['monoListen', 'monoBubbles', 'monoComplete', 'monoListen', 'monoBubbles', 'monoComplete'];
    } else if (primaryMechanic === 'monoBubbles') {
      cycle = ['monoBubbles', 'monoListen', 'monoComplete', 'monoBubbles', 'monoListen', 'monoComplete'];
    } else {
      cycle = ['monoComplete', 'monoListen', 'monoBubbles', 'monoComplete', 'monoBubbles', 'monoListen'];
    }
  } else if (area === 'abc') {
    if (primaryMechanic === 'phonological') {
      cycle = ['phonological'];
    } else if (primaryMechanic === 'abcPicture') {
      cycle = ['abcPicture', 'abcBubbles', 'abcCase', 'abcPicture', 'abcBubbles', 'abcFind'];
    } else if (primaryMechanic === 'abcBubbles') {
      cycle = ['abcBubbles', 'abcPicture', 'abcCase', 'abcBubbles', 'abcFind', 'abcPicture'];
    } else if (primaryMechanic === 'abcCase') {
      cycle = ['abcCase', 'abcPicture', 'abcBubbles', 'abcCase', 'abcPicture', 'abcCase'];
    } else if (primaryMechanic === 'abcFind') {
      cycle = ['abcFind', 'abcBubbles', 'abcPicture', 'abcFind', 'abcCase', 'abcFind'];
    }
  } else if (area === 'silabas') {
    if (primaryMechanic === 'buildWord' && diff >= 2) {
      cycle = ['buildWord', 'buildWord', 'buildWord', 'phraseRead', 'buildWord', 'buildWord'];
    } else {
      cycle = [primaryMechanic];
    }
  } else if (area === 'logica') {
    const logicPool: LogicKind[] =
      diff <= 1
        ? ['compare', 'pattern', 'oddOne', 'shapes', 'shadows', 'hidden']
        : diff === 2
          ? ['pattern', 'sequence', 'classify', 'compare', 'shadows', 'differences']
          : ['pattern', 'sequence', 'differences', 'maze', 'soundSeq', 'classify', 'hidden', 'oddOne'];
    const first = (logicPool.includes(primaryMechanic as LogicKind) ? primaryMechanic : logicPool[0]) as LogicKind;
    const rotated = [first, ...logicPool.filter((k) => k !== first)];
    return Array.from({ length: totalRounds }, (_, i) => {
      const lk = rotated[i % rotated.length];
      return {
        roundIndex: i,
        mechanic: lk,
        logicKind: lk,
        label: MECHANIC_LABELS[lk] ?? lk,
      };
    });
  }

  return Array.from({ length: totalRounds }, (_, i) => {
    const mech = cycle[i % cycle.length];
    return {
      roundIndex: i,
      mechanic: mech,
      label: MECHANIC_LABELS[mech] ?? mech,
    };
  });
}

const NEXT_MECHANIC_BY_AREA: Record<AreaId, string[]> = {
  numeros: ['count', 'findNum', 'bubblesNum', 'stars'],
  sumas: ['sumVisual', 'sumStars'],
  restas: ['subVisual', 'subStars'],
  mono: ['monoListen', 'monoBubbles', 'monoComplete'],
  silabas: ['buildWord', 'phraseRead'],
  abc: ['phonological', 'abcPicture', 'abcBubbles', 'abcCase', 'abcFind'],
  escritura: ['trace'],
  memorama: ['memory'],
  rompecabezas: ['puzzle'],
  logica: ['compare', 'pattern', 'oddOne', 'sequence', 'classify', 'differences', 'hidden', 'shadows', 'shapes', 'maze', 'soundSeq'],
  cuentos: ['story'],
};

/**
 * Guarantees that EVERY finished activity (Adventure Map level, submenu game, free practice, or review)
 * offers a meaningful primary "Continuar" next step rather than a dead end.
 */
export function getPostSessionContinuation(
  context: {
    area: AreaId;
    mechanic: string;
    levelId?: string;
    difficulty: ConcreteDifficulty;
  },
  profile: Profile,
  outcome: { autonomousAccuracy: number; stars: 1 | 2 | 3 },
): PostSessionAction {
  const mastered = outcome.autonomousAccuracy >= 70;

  // 1. Launched from a specific Adventure Map level
  if (context.levelId) {
    const current = getLevelById(context.levelId);
    if (current) {
      const areaLevels = getLevelsForArea(current.area);
      const nextInArea = areaLevels.find((lv) => lv.stageNumber === current.stageNumber + 1);

      if (mastered && nextInArea) {
        return {
          kind: 'next_level',
          label: `Siguiente: ${nextInArea.title}`,
          spokenHint: `¡Listo para avanzar a ${nextInArea.title}!`,
          area: nextInArea.area,
          mechanic: nextInArea.mechanic,
          levelId: nextInArea.id,
          level: nextInArea,
        };
      }

      if (!mastered) {
        // Gentle reinforcement with alternate mechanic or same level with visual help
        const alts = NEXT_MECHANIC_BY_AREA[current.area] ?? [current.mechanic];
        const altMechanic = alts.find((m) => m !== current.mechanic) ?? current.mechanic;
        return {
          kind: 'reinforce_alt',
          label: `Reforzar: ${MECHANIC_LABELS[altMechanic] ?? current.title}`,
          spokenHint: 'Vamos a practicar un poquito más de otra forma divertida.',
          area: current.area,
          mechanic: altMechanic,
          levelId: current.id,
          level: current,
        };
      }
    }
  }

  // 2. Launched from an area submenu or free practice -> propose next mechanic in the same area or recommended adventure level
  const areaMechanics = NEXT_MECHANIC_BY_AREA[context.area] ?? [context.mechanic];
  const currentIdx = areaMechanics.indexOf(context.mechanic);
  if (areaMechanics.length > 1) {
    const nextMech = areaMechanics[(currentIdx + 1) % areaMechanics.length];
    return {
      kind: 'next_mechanic',
      label: `Seguir: ${MECHANIC_LABELS[nextMech] ?? nextMech}`,
      spokenHint: `¡Ahora juguemos a ${MECHANIC_LABELS[nextMech] ?? nextMech}!`,
      area: context.area,
      mechanic: nextMech,
      difficultyOverride: mastered
        ? (Math.min(5, context.difficulty + (outcome.autonomousAccuracy >= 90 ? 1 : 0)) as ConcreteDifficulty)
        : context.difficulty,
    };
  }

  // 3. Single-mechanic area (escritura, memorama, rompecabezas, cuentos) -> jump to recommended next adventure level or next area
  const rec = getNextRecommendedLevel(profile);
  if (rec && (rec.area !== context.area || rec.id !== context.levelId)) {
    return {
      kind: 'next_level',
      label: `Siguiente aventura: ${rec.title}`,
      spokenHint: `¡Vamos a ${rec.title}!`,
      area: rec.area,
      mechanic: rec.mechanic,
      levelId: rec.id,
      level: rec,
    };
  }

  const areaIdx = ALL_AREAS.findIndex((a) => a.id === context.area);
  const nextArea = ALL_AREAS[(areaIdx + 1) % ALL_AREAS.length];
  const firstLevel = getLevelsForArea(nextArea.id)[0];
  return {
    kind: 'next_area',
    label: `Explorar ${nextArea.title}`,
    spokenHint: `¡Ahora exploremos ${nextArea.title}!`,
    area: nextArea.id,
    mechanic: firstLevel?.mechanic ?? 'count',
    levelId: firstLevel?.id,
    level: firstLevel,
  };
}
