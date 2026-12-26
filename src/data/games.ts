export type GameId = 'mkw' | 'mkdd';

export interface KartGame {
  id: GameId;
  title: string;
  shortTitle: string;
  year: string;
  platform: string;
  fileName: string;
  htmlPath: string;
  numberPlate: string;
  summary: string;
  highlights: string;
  keyHint: string;
}

export const KART_GAMES: KartGame[] = [
  {
    id: 'mkw',
    title: 'Mario Kart Wii',
    shortTitle: 'Wii',
    year: '2008',
    platform: 'Wii',
    fileName: 'mkw_5b9d2b81.html',
    htmlPath: '/assets/aistudio/mkw_5b9d2b81.html',
    numberPlate: '08',
    summary:
      'Launch the attached Wii-era web port in a dedicated full-screen frame with quick reload and direct-open controls.',
    highlights: 'Karts & Bikes · Classic Cups · Motion-era Tracks',
    keyHint: '1',
  },
  {
    id: 'mkdd',
    title: 'Mario Kart: Double Dash!!',
    shortTitle: 'Double Dash',
    year: '2003',
    platform: 'GameCube',
    fileName: 'mkdd_ad05d3de.html',
    htmlPath: '/assets/aistudio/mkdd_ad05d3de.html',
    numberPlate: '03',
    summary:
      'Launch the attached GameCube-era tandem kart web port with instant game switching and fullscreen support.',
    highlights: 'Two-Driver Karts · Special Items · Arcade Circuits',
    keyHint: '2',
  },
];

export const LAST_PLAYED_KEY = 'wpmk_last_played_id';
export const SOUND_ENABLED_KEY = 'wpmk_sound_enabled';

export function getStoredLastPlayed(): GameId | null {
  try {
    const raw = window.localStorage.getItem(LAST_PLAYED_KEY);
    if (raw === 'mkw' || raw === 'mkdd') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function setStoredLastPlayed(id: GameId): void {
  try {
    window.localStorage.setItem(LAST_PLAYED_KEY, id);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function getStoredSoundEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_ENABLED_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function setStoredSoundEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
  } catch {
    // Ignore storage errors.
  }
}
