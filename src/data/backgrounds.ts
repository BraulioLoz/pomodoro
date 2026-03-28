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

export const backgrounds: string[] = files.map((f) => publicAsset(`backgrounds/${f}`));
