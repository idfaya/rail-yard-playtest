import { yardMinimapArtUrl } from './yardMapArt.ts';

/** The deployment plate is drawn from the same data as the live minimap. */
export function minimapAssetUrl(_mapId: string, _baseUrl?: string, _version?: string): string {
  return yardMinimapArtUrl();
}
