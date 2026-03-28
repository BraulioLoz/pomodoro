import { publicAsset } from '../utils/publicAsset';

const files = [
  '1311453.jpg',
  '1348188.jpeg',
  '1351306.png',
  '1354032.png',
  '1363709.png',
  '1374980.jpg',
  '238870.jpg',
  '476288.jpg',
  '521718.jpg',
  '594870.jpg',
  '595064.jpg',
  '913746.jpg',
  '924569.png',
  '971577.jpg',
] as const;

export interface BackgroundAsset {
  /** Full image for timer background */
  full: string;
  /** Small preview for carousel (public/backgrounds/thumbs/) */
  thumb: string;
}

export const backgroundAssets: BackgroundAsset[] = files.map((f) => ({
  full: publicAsset(`backgrounds/${f}`),
  thumb: publicAsset(`backgrounds/thumbs/${f}`),
}));

/** Full-resolution URLs only (defaults, migrations) */
export const backgrounds: string[] = backgroundAssets.map((b) => b.full);
