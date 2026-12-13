import { WorldId } from '../types/lea';
import sirenasBg from '../assets/images/world_sirenas_bg_1797117515216.jpg';
import hieloBg from '../assets/images/world_hielo_bg_1797117514197.jpg';
import bosqueBg from '../assets/images/world_bosque_bg_1797117514375.jpg';
import hadasLandscapeBg from '../assets/images/world_hadas_landscape_1797122352133.jpg';
import heroesBg from '../assets/images/world_heroes_bg_1797117516070.jpg';
import plataformasBg from '../assets/images/world_plataformas_bg_1797117515991.jpg';
import espacioBg from '../assets/images/world_espacio_bg_1797117517820.jpg';

import hadasPortraitBg from '../assets/images/world_hadas_portrait_1797122353903.jpg';
import sirenasPortraitBg from '../assets/images/world_sirenas_portrait_1797122354356.jpg';
import hieloPortraitBg from '../assets/images/world_hielo_portrait_1797122353958.jpg';
import bosquePortraitBg from '../assets/images/world_bosque_portrait_1797122355204.jpg';
import espacioPortraitBg from '../assets/images/world_espacio_portrait_1797122354565.jpg';

/**
 * Landscape (16:9) 2.5D storybook painted backdrops for desktop & horizontal tablets/phones.
 * Isolated from src/data/worlds.ts so Node unit tests never choke on .jpg imports.
 */
export const WORLD_BACKDROPS_LANDSCAPE: Partial<Record<WorldId, string>> = {
  sirenas: sirenasBg,
  oceano: sirenasBg,
  submarinos: sirenasBg,
  hielo: hieloBg,
  hadas: hadasLandscapeBg,
  deseos: hadasLandscapeBg,
  suenos: hadasLandscapeBg,
  bosque: bosqueBg,
  arquera: bosqueBg,
  heroes: heroesBg,
  trueno: heroesBg,
  legendarios: heroesBg,
  plataformas: plataformasBg,
  campeones: plataformasBg,
  velocidad: plataformasBg,
  espacio: espacioBg,
  estrellasGuardianes: espacioBg,
};

/**
 * Portrait (9:16) 2.5D storybook painted backdrops specifically framed for vertical phones & tablets (§6).
 */
export const WORLD_BACKDROPS_PORTRAIT: Partial<Record<WorldId, string>> = {
  sirenas: sirenasPortraitBg,
  oceano: sirenasPortraitBg,
  submarinos: sirenasPortraitBg,
  hielo: hieloPortraitBg,
  hadas: hadasPortraitBg,
  deseos: hadasPortraitBg,
  suenos: hadasPortraitBg,
  bosque: bosquePortraitBg,
  arquera: bosquePortraitBg,
  espacio: espacioPortraitBg,
  estrellasGuardianes: espacioPortraitBg,
};

// Backwards-compatible alias
export const WORLD_BACKDROPS = WORLD_BACKDROPS_LANDSCAPE;

import { WORLDS } from '../data/worlds';

const FAMILY_LANDSCAPE: Record<string, string> = {
  underwater: sirenasBg,
  ice: hieloBg,
  fairy: hadasLandscapeBg,
  palace: hadasLandscapeBg,
  forest: bosqueBg,
  prehistoric: bosqueBg,
  adventure: bosqueBg,
  city: heroesBg,
  workshop: heroesBg,
  platform: plataformasBg,
  night: espacioBg,
  space: espacioBg,
};

const FAMILY_PORTRAIT: Record<string, string> = {
  underwater: sirenasPortraitBg,
  ice: hieloPortraitBg,
  fairy: hadasPortraitBg,
  palace: hadasPortraitBg,
  forest: bosquePortraitBg,
  prehistoric: bosquePortraitBg,
  adventure: bosquePortraitBg,
  city: heroesBg,
  workshop: heroesBg,
  platform: plataformasBg,
  night: espacioPortraitBg,
  space: espacioPortraitBg,
};

/**
 * Returns an orientation-matched 2.5D storybook backdrop for ALL 32 worlds so no world ever falls back to a flat gradient.
 */
export function getWorldBackdrop(worldId: WorldId, isPortrait: boolean): string {
  const family = WORLDS[worldId]?.sceneFamily ?? 'fairy';
  if (isPortrait) {
    return (
      WORLD_BACKDROPS_PORTRAIT[worldId] ??
      FAMILY_PORTRAIT[family] ??
      WORLD_BACKDROPS_LANDSCAPE[worldId] ??
      hadasPortraitBg
    );
  }
  return WORLD_BACKDROPS_LANDSCAPE[worldId] ?? FAMILY_LANDSCAPE[family] ?? hadasLandscapeBg;
}
