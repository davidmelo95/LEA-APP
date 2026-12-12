import { WorldId } from '../types/lea';
import sirenasBg from '../assets/images/world_sirenas_bg_1797117515216.jpg';
import hieloBg from '../assets/images/world_hielo_bg_1797117514197.jpg';
import bosqueBg from '../assets/images/world_bosque_bg_1797117514375.jpg';
import heroesBg from '../assets/images/world_heroes_bg_1797117516070.jpg';
import plataformasBg from '../assets/images/world_plataformas_bg_1797117515991.jpg';
import espacioBg from '../assets/images/world_espacio_bg_1797117517820.jpg';

export const WORLD_BACKDROPS: Partial<Record<WorldId, string>> = {
  sirenas: sirenasBg,
  hielo: hieloBg,
  bosque: bosqueBg,
  heroes: heroesBg,
  plataformas: plataformasBg,
  espacio: espacioBg,
};
