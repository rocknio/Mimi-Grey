export type WeatherMode = 'morning' | 'afternoon' | 'rain' | 'sunset' | 'night';

export type SceneThemeMode = 'cottage' | 'forest';

export type GameScreen = 'title' | 'hatch' | 'habitat' | 'level' | 'ending';

export type ToolMode = 'pet' | 'feed' | 'decor';

export type DecorId =
  | 'lamp'
  | 'perch'
  | 'plant'
  | 'bowl'
  | 'veggie'
  | 'chime'
  | 'curtain'
  | 'fountain'
  | 'swing'
  | 'frame';

export interface CareOption {
  id: string;
  text: string;
  isCorrect: boolean;
  icon: 'heart' | 'shield' | 'leaf' | 'droplet' | 'sparkle' | 'warning' | 'pill' | 'sun' | 'feather';
}

export interface LevelData {
  id: number;
  title: string;
  shortName: string;
  disease: string;
  story: string;
  symptomBadge: string;
  symptomKey:
    | 'crop'
    | 'mite'
    | 'fever'
    | 'mouth'
    | 'fatty'
    | 'pbfd'
    | 'airway'
    | 'kidney'
    | 'pluck'
    | 'pdd';
  options: CareOption[];
  passFeedback: string;
  mimiThanks: string;
  mimiEncourage: string;
  scienceTip: string;
  growthTitle: string;
  growthDesc: string;
  rewardDecorId: DecorId;
  rewardDecorName: string;
  healEffect: 'warmth' | 'bubbles' | 'breeze' | 'sunbeam' | 'leaves' | 'stars' | 'mint' | 'water' | 'rainbow' | 'golden';
}

export interface DecorMeta {
  id: DecorId;
  name: string;
  unlockLevel: number;
  defaultX: number; // normalized 0..1
  defaultY: number; // normalized 0..1
  zone: 'wall' | 'window' | 'floor' | 'hang';
  desc: string;
}

export interface AmbienceState {
  music: number;
  birds: number;
  rain: number;
  wind: number;
  fire: number;
  muted: boolean;
}

export interface CareTasksState {
  refillFoodCount: number;
  refillWaterCount: number;
  swingPlayCount: number;
  perchRestCount: number;
  cageEatCount: number;
  cageDrinkCount: number;
}

export interface SaveData {
  version: number;
  hasHatched: boolean;
  clearedLevels: number[];
  endingWatched: boolean;
  weather: WeatherMode;
  sceneTheme?: SceneThemeMode;
  ambience: AmbienceState;
  enabledDecor: DecorId[];
  decorPositions: Partial<Record<DecorId, { x: number; y: number }>>;
  affection: number;
  feedCount: number;
  petCount: number;
  cageFood: number; // 0..100
  cageWater: number; // 0..100
  careTasks: CareTasksState;
}
