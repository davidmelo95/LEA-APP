import { MOTIF_LABELS, REVISED_MOTIFS, motifLabel } from './worldMotifs';
import { RewardCategory, WorldId, WorldObjectKind, WorldRewardItem } from '../types/lea';
import { ALL_WORLD_IDS, WORLDS } from './worlds';

/**
 * Expanded Collectibles & Rewards Catalog (Spec §15).
 * 10 distinct, transparent collectibles per world × 32 worlds = 320 unique rewards!
 * Zero lootboxes, zero randomness pressure, zero expiration, zero daily streaks.
 */

interface RewardTemplate {
  suffix: string;
  category: RewardCategory;
  nameFn: (worldShort: string, baseObj: string) => string;
  article: WorldRewardItem['article'];
  unlockHint: string;
  objectIndex: number;
}

const CUSTOM_WORLD_REWARDS: Partial<
  Record<
    WorldId,
    Array<{
      name: string;
      category: RewardCategory;
      article: WorldRewardItem['article'];
      objectKind: WorldObjectKind;
      unlockHint: string;
    }>
  >
> = {
  hadas: [
    { name: 'Flor encantada', category: 'tesoro', article: 'una nueva', objectKind: 'florMagica', unlockHint: 'Completa tu primera aventura en Hadas' },
    { name: 'Alas mágicas', category: 'accesorio', article: 'unas nuevas', objectKind: 'alaHada', unlockHint: 'Juega 2 sesiones en el Bosque de las Hadas' },
    { name: 'Varita de destellos', category: 'objeto_magico', article: 'una nueva', objectKind: 'varita', unlockHint: 'Consigue 3 estrellas en una actividad' },
    { name: 'Mariposa de lavanda', category: 'mascota', article: 'una nueva', objectKind: 'mariposa', unlockHint: 'Explora 4 actividades en Hadas' },
    { name: 'Corona floral', category: 'vestuario', article: 'una nueva', objectKind: 'coronaFloral', unlockHint: 'Completa 5 rondas seguidas' },
    { name: 'Casita de hongo', category: 'decoracion', article: 'una nueva', objectKind: 'hongoBosque', unlockHint: 'Descubre 6 tesoros en Hadas' },
    { name: 'Campanilla de rocío', category: 'objeto_magico', article: 'una nueva', objectKind: 'campanilla', unlockHint: 'Practica lectura o conteo en Hadas' },
    { name: 'Cristal rosado', category: 'tesoro', article: 'un nuevo', objectKind: 'cristalRosa', unlockHint: 'Domina un nivel de tu aventura' },
    { name: 'Luciérnaga amiga', category: 'mascota', article: 'una nueva', objectKind: 'luciernaga', unlockHint: 'Sigue jugando con alegría' },
    { name: 'Medalla del jardín', category: 'medalla', article: 'una nueva', objectKind: 'hojaMagica', unlockHint: 'Completa la colección de Hadas' },
  ],
  sirenas: [
    { name: 'Concha de perla', category: 'tesoro', article: 'una nueva', objectKind: 'concha', unlockHint: 'Completa tu primera aventura en Sirenas' },
    { name: 'Perla luminosa', category: 'objeto_magico', article: 'una nueva', objectKind: 'perla', unlockHint: 'Juega 2 sesiones en Sirenas' },
    { name: 'Estrella de mar coral', category: 'mascota', article: 'una nueva', objectKind: 'estrellaMar', unlockHint: 'Consigue 3 estrellas en el mar' },
    { name: 'Tiara submarina', category: 'accesorio', article: 'una nueva', objectKind: 'coronaHielo', unlockHint: 'Explora 4 actividades marinas' },
    { name: 'Pececito dorado', category: 'mascota', article: 'un nuevo', objectKind: 'pez', unlockHint: 'Cuenta con atención en el océano' },
    { name: 'Coral brillante', category: 'decoracion', article: 'un nuevo', objectKind: 'coral', unlockHint: 'Descubre 6 tesoros marinos' },
    { name: 'Caracol cantor', category: 'objeto_magico', article: 'un nuevo', objectKind: 'caracol', unlockHint: 'Escucha y responde con calma' },
    { name: 'Caballito de mar', category: 'mascota', article: 'un nuevo', objectKind: 'caballitoMar', unlockHint: 'Domina un nivel de aventura' },
    { name: 'Gema de espuma', category: 'variante', article: 'una nueva', objectKind: 'gemaAzul', unlockHint: 'Explora más juegos submarinos' },
    { name: 'Medalla de las olas', category: 'medalla', article: 'una nueva', objectKind: 'nenufar', unlockHint: 'Completa la colección de Sirenas' },
  ],
  hielo: [
    { name: 'Cristal mágico', category: 'tesoro', article: 'un nuevo', objectKind: 'cristal', unlockHint: 'Completa tu primera aventura en Hielo' },
    { name: 'Copo brillante', category: 'objeto_magico', article: 'un nuevo', objectKind: 'copo', unlockHint: 'Juega 2 sesiones en el Palacio de Hielo' },
    { name: 'Corona invernal', category: 'accesorio', article: 'una nueva', objectKind: 'coronaHielo', unlockHint: 'Consigue 3 estrellas en Hielo' },
    { name: 'Muñeco de nieve', category: 'mascota', article: 'un nuevo', objectKind: 'munecoNieve', unlockHint: 'Explora 4 actividades nevadas' },
    { name: 'Bufanda celeste', category: 'vestuario', article: 'una nueva', objectKind: 'bufanda', unlockHint: 'Juega 5 aventuras de invierno' },
    { name: 'Espejo de escarcha', category: 'decoracion', article: 'un nuevo', objectKind: 'espejoHielo', unlockHint: 'Descubre 6 tesoros de cristal' },
    { name: 'Gema glaciar', category: 'tesoro', article: 'una nueva', objectKind: 'gemaAzul', unlockHint: 'Sigue practicando sin prisa' },
    { name: 'Estrella polar', category: 'objeto_magico', article: 'una nueva', objectKind: 'estrellaDeseo', unlockHint: 'Domina un nivel en el Palacio' },
    { name: 'Varita de nieve', category: 'variante', article: 'una nueva', objectKind: 'varita', unlockHint: 'Completa 9 sesiones en Hielo' },
    { name: 'Medalla del palacio', category: 'medalla', article: 'una nueva', objectKind: 'nubeSuave', unlockHint: 'Completa la colección de Hielo' },
  ],
};

const GENERIC_TEMPLATES: RewardTemplate[] = [
  { suffix: 'tesoro', category: 'tesoro', nameFn: (_s, base) => base, article: 'un nuevo', unlockHint: 'Completa tu primera aventura aquí', objectIndex: 0 },
  { suffix: 'accesorio', category: 'accesorio', nameFn: (s) => `Insignia de ${s}`, article: 'una nueva', unlockHint: 'Completa 2 aventuras en este mundo', objectIndex: 1 },
  { suffix: 'objeto', category: 'objeto_magico', nameFn: (s) => `Amuleto de ${s}`, article: 'un nuevo', unlockHint: 'Consigue 3 estrellas en una sesión', objectIndex: 2 },
  { suffix: 'mascota', category: 'mascota', nameFn: (s) => `Amiguito de ${s}`, article: 'un nuevo', unlockHint: 'Explora 4 actividades en este mundo', objectIndex: 3 },
  { suffix: 'vestuario', category: 'vestuario', nameFn: (s) => `Atuendo de ${s}`, article: 'un nuevo', unlockHint: 'Completa 5 aventuras en este mundo', objectIndex: 4 },
  { suffix: 'decoracion', category: 'decoracion', nameFn: (s) => `Adorno de ${s}`, article: 'un nuevo', unlockHint: 'Completa 6 aventuras en este mundo', objectIndex: 5 },
  { suffix: 'variante', category: 'variante', nameFn: (s) => `Destello de ${s}`, article: 'un nuevo', unlockHint: 'Sigue descubriendo ejercicios nuevos', objectIndex: 6 },
  { suffix: 'llave', category: 'objeto_magico', nameFn: (s) => `Talismán de ${s}`, article: 'un nuevo', unlockHint: 'Domina un nivel de aventura', objectIndex: 7 },
  { suffix: 'banderin', category: 'decoracion', nameFn: (s) => `Estandarte de ${s}`, article: 'un nuevo', unlockHint: 'Alcanza 9 aventuras en este mundo', objectIndex: 8 },
  { suffix: 'medalla', category: 'medalla', nameFn: (s) => `Medalla maestra de ${s}`, article: 'una nueva', unlockHint: 'Completa los 10 premios de este mundo', objectIndex: 9 },
];

function guessArticle(name: string): WorldRewardItem['article'] {
  const lower = name.toLowerCase();
  if (lower.startsWith('alas') || lower.startsWith('botas') || lower.startsWith('flores')) return 'unas nuevas';
  if (lower.startsWith('lentes') || lower.startsWith('cristales')) return 'unos nuevos';
  const first = lower.split(' ')[0];
  if (
    first.endsWith('a') ||
    first.endsWith('ón') ||
    first === 'flor' ||
    first === 'nube' ||
    first === 'llave' ||
    first === 'señal'
  ) {
    return 'una nueva';
  }
  return 'un nuevo';
}

export const WORLD_REWARDS: Record<WorldId, WorldRewardItem[]> = {} as Record<WorldId, WorldRewardItem[]>;
export const ALL_REWARDS: WorldRewardItem[] = [];

for (const worldId of ALL_WORLD_IDS) {
  const world = WORLDS[worldId];
  const custom = CUSTOM_WORLD_REWARDS[worldId];
  const list: WorldRewardItem[] = custom
    ? custom.map((item, idx) => ({
        id: `${worldId}_r${idx + 1}`,
        worldId,
        name: item.name,
        category: item.category,
        objectKind: item.objectKind,
        unlockHint: item.unlockHint,
        article: item.article,
        order: idx + 1,
      }))
    : GENERIC_TEMPLATES.map((tpl, idx) => {
        const name = tpl.nameFn(world.shortName, world.rewardName);
        return {
          id: `${worldId}_r${idx + 1}`,
          worldId,
          name,
          category: tpl.category,
          objectKind: world.objects[tpl.objectIndex % world.objects.length],
          unlockHint: tpl.unlockHint,
          article: idx === 0 ? guessArticle(name) : tpl.article,
          order: idx + 1,
        };
      });
  // Preserve every reward ID and category. Refresh the illustration/name of generic slots.
  const motifs=REVISED_MOTIFS[worldId];
  if(motifs&&!custom){list.forEach((reward,i)=>{const kind=motifs[i];reward.objectKind=kind;reward.name=motifLabel(kind).replace(/^./,c=>c.toUpperCase());reward.article=/^(tabla|copa|bandera|hada|flor|estrella|ala|concha|luciérnaga|rosa|vela|tetera|lámpara|flecha|diana|casa|araña|telaraña|carta|armadura|tubería|cometa|puerta|grúa|excavadora|rana|palmera|nube|gema|corona|llave|medalla|moneda|capa|batería|hoja|perla|campanilla|mariposa|brújula)/i.test(reward.name)?'una nueva':'un nuevo';});}
  // Keep unique existing custom prizes, but give the two newly requested creatures their own slots.
  if(worldId==='hadas'){list[6]={...list[6],name:'Hada azul',objectKind:'hadaAzul',article:'una nueva'};list[7]={...list[7],name:'Hada verde y amarilla',objectKind:'hadaVerde',article:'una nueva'};}
  if(worldId==='sirenas'){list[9]={...list[9],name:'Sirena',objectKind:'sirenaPelirroja',article:'una nueva'};list[6]={...list[6],name:'Cangrejo rojo',objectKind:'cangrejoRojo',article:'un nuevo'};list[8]={...list[8],name:'Pez globo',objectKind:'pezGlobo',article:'un nuevo'};list[4]={...list[4],name:'Pez rayado',objectKind:'pezRayado',article:'un nuevo'};}
  // Awards are deterministic: one new collectible per completed session in this world.
  list.forEach((reward, idx) => { reward.unlockHint = idx === 0 ? 'Completa una aventura en este mundo' : `Completa otra aventura aquí después de conseguir los ${idx} tesoros anteriores`; });
  WORLD_REWARDS[worldId] = list;
  ALL_REWARDS.push(...list);
}

export const TOTAL_CATALOG_REWARDS = ALL_REWARDS.length;

export function getRewardsForWorld(worldId: WorldId): WorldRewardItem[] {
  return WORLD_REWARDS[worldId] ?? WORLD_REWARDS.hadas;
}

export const getWorldRewards = getRewardsForWorld;

export function getRewardById(rewardId: string): WorldRewardItem | undefined {
  return ALL_REWARDS.find((r) => r.id === rewardId);
}

/**
 * Picks the next deterministic uncollected reward in the active world so
 * completing sessions reveals varied treasures instead of repeating the same prize.
 */
export function pickNextWorldReward(
  worldId: WorldId,
  unlockedRewardIds: string[] = [],
): { reward: WorldRewardItem; isNew: boolean } {
  const list = getRewardsForWorld(worldId);
  const owned = new Set(unlockedRewardIds);
  const nextNew = list.find((r) => !owned.has(r.id));
  if (nextNew) {
    return { reward: nextNew, isNew: true };
  }
  // If all 10 rewards for this world are already unlocked, cycle gently as a celebratory repeat
  const idx = unlockedRewardIds.length % list.length;
  return { reward: list[idx], isNew: false };
}

/**
 * Lossless migration helper: converts legacy per-world collectible counts into deterministic
 * unlockedRewardIds without losing any previously earned progress.
 */
export function deriveInitialUnlockedRewards(
  collectibles: Partial<Record<WorldId, number>>,
  existingUnlocked?: string[],
): string[] {
  const set = new Set<string>(existingUnlocked ?? []);
  for (const worldId of ALL_WORLD_IDS) {
    const count = Math.min(10, Math.max(0, collectibles[worldId] ?? 0));
    const list = WORLD_REWARDS[worldId];
    for (let i = 0; i < count; i++) {
      set.add(list[i].id);
    }
  }
  return Array.from(set);
}
