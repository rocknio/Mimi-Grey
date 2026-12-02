import { AmbienceState, DecorId, SaveData, WeatherMode } from '../types/game';

const STORAGE_KEY = 'mimi_greybaby_cozy_save_v1';

export const DEFAULT_AMBIENCE: AmbienceState = {
  music: 0.45,
  birds: 0.4,
  rain: 0,
  wind: 0.2,
  fire: 0,
  muted: false,
};

export function createDefaultSave(): SaveData {
  return {
    version: 1,
    hasHatched: false,
    clearedLevels: [],
    endingWatched: false,
    weather: 'morning',
    ambience: { ...DEFAULT_AMBIENCE },
    enabledDecor: [],
    decorPositions: {},
    affection: 0,
    feedCount: 0,
    petCount: 0,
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
    const enabledDecor = Array.isArray(parsed.enabledDecor)
      ? (parsed.enabledDecor.filter((d) => typeof d === 'string') as DecorId[])
      : [];
    return {
      version: 1,
      hasHatched: Boolean(parsed.hasHatched),
      clearedLevels: cleared,
      endingWatched: Boolean(parsed.endingWatched),
      weather,
      ambience: {
        ...DEFAULT_AMBIENCE,
        ...(parsed.ambience || {}),
      },
      enabledDecor,
      decorPositions: parsed.decorPositions && typeof parsed.decorPositions === 'object' ? parsed.decorPositions : {},
      affection: typeof parsed.affection === 'number' ? parsed.affection : 0,
      feedCount: typeof parsed.feedCount === 'number' ? parsed.feedCount : 0,
      petCount: typeof parsed.petCount === 'number' ? parsed.petCount : 0,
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
