// Brick Assembly Yard inherits Railyard's simulation services. Verdant supplies
// the game's startup scene and the fallback for an unknown map id.
export {
  DEFAULT_GARAGE_SKY,
  MAP_IDS,
  RANDOM_BATTLE_MAP_IDS,
  getMapName,
  isMapId,
  resolveMapId,
  type MapId,
} from './catalog.ts';

import railyard from './railyard.ts';
import verdant from './verdant.ts';

export type BattlefieldMapConfig = typeof railyard | typeof verdant;

export function getMapConfig(mapId: string): BattlefieldMapConfig {
  return mapId === 'railyard' ? railyard : verdant;
}
