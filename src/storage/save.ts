import { AmbienceState, CareTasksState, DecorId, SaveData, SceneThemeMode, WeatherMode } from '../types/game';

const STORAGE_KEY = 'mimi_greybaby_cozy_save_v1';

export const DEFAULT_AMBIENCE: AmbienceState = {
  music: 0.45,
  birds: 0.4,
  rain: 0,
  wind: 0.2,
  fire: 0,
  muted: false,
};

export const DEFAULT_CARE_TASKS: CareTasksState = {
  refillFoodCount: 0,
  refillWaterCount: 0,
  swingPlayCount: 0,
  perchRestCount: 0,
  cageEatCount: 0,
  cageDrinkCount: 0,
};

export function createDefaultSave(): SaveData {
  return {
    version: 1,
    hasHatched: false,
    clearedLevels: [],
    endingWatched: false,
    weather: 'morning',
    sceneTheme: 'forest',
    ambience: { ...DEFAULT_AMBIENCE },
    enabledDecor: [],
    decorPositions: {},
    affection: 0,
    feedCount: 0,
    petCount: 0,
    cageFood: 45,
    cageWater: 45,
    careTasks: { ...DEFAULT_CARE_TASKS },
  };
}

export function loadSaveData(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const def = createDefaultSave();
    const cleared = Array.isArray(parsed.clearedLevels)
      ? Array.from(new Set(parsed.clearedLevels.filter((n) => typeof n === 'number' && n >= 1 && n <= 10))).sort(
          (a, b) => a - b
        )
      : [];
    const weatherValid: WeatherMode[] = ['morning', 'afternoon', 'rain', 'sunset', 'night'];
    const weather: WeatherMode =
      parsed.weather && weatherValid.includes(parsed.weather) ? parsed.weather : def.weather;
    const sceneTheme: SceneThemeMode =
      parsed.sceneTheme === 'cottage' || parsed.sceneTheme === 'forest' ? parsed.sceneTheme : 'forest';
    const enabledDecor = Array.isArray(parsed.enabledDecor)
      ? (parsed.enabledDecor.filter((d) => typeof d === 'string') as DecorId[])
      : [];
    return {
      version: 1,
      hasHatched: Boolean(parsed.hasHatched),
      clearedLevels: cleared,
      endingWatched: Boolean(parsed.endingWatched),
      weather,
      sceneTheme,
      ambience: {
        ...DEFAULT_AMBIENCE,
        ...(parsed.ambience || {}),
      },
      enabledDecor,
      decorPositions: parsed.decorPositions && typeof parsed.decorPositions === 'object' ? parsed.decorPositions : {},
      affection: typeof parsed.affection === 'number' ? parsed.affection : 0,
      feedCount: typeof parsed.feedCount === 'number' ? parsed.feedCount : 0,
      petCount: typeof parsed.petCount === 'number' ? parsed.petCount : 0,
      cageFood:
        typeof parsed.cageFood === 'number' && Number.isFinite(parsed.cageFood)
          ? Math.max(0, Math.min(100, parsed.cageFood))
          : def.cageFood,
      cageWater:
        typeof parsed.cageWater === 'number' && Number.isFinite(parsed.cageWater)
          ? Math.max(0, Math.min(100, parsed.cageWater))
          : def.cageWater,
      careTasks: {
        ...DEFAULT_CARE_TASKS,
        ...(parsed.careTasks && typeof parsed.careTasks === 'object' ? parsed.careTasks : {}),
      },
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistSaveData(data: SaveData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota / private mode issues
  }
}

export function clearSaveData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
