
export enum GameSection {
  VISION = 'VISION',
  GAMEPLAY = 'GAMEPLAY',
  LEVELS = 'LEVELS',
  CHARACTERS = 'CHARACTERS',
  AI = 'AI',
  AUDIO_ART = 'AUDIO_ART',
  MOBILE = 'MOBILE',
  TRAILER = 'TRAILER',
  AUTH = 'AUTH'
}

export type Language = 'EN' | 'FR' | 'RU' | 'DE';

export interface Weapon {
  name: string;
  type: string;
  origin: string;
  recoil: string;
  magSize: number;
  description: string;
}

export interface MapData {
  title: string;
  front: string;
  description: string;
  imageUrl: string;
  tacticalPoints: string[];
}
