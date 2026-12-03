import { DecorId, LevelData, SceneThemeMode, WeatherMode } from '../types/game';

export const PALETTE = {
  ink: '#5A4637',
  inkSoft: '#7A6351',
  paper: '#FAF4E8',
  cream: '#F3E7D2',
  sage: '#7FA97B',
  sageDeep: '#5D875A',
  honey: '#E9BA63',
  peach: '#E59472',
  tailRed: '#D96859',
  tailCoral: '#E38474',
  birdGrey: '#9EA3A8',
  birdLight: '#C9CDD1',
  birdDark: '#747A80',
  woodLight: '#DFBE93',
  woodMid: '#C69D6B',
  woodDark: '#9A7248',
};

export interface WeatherTheme {
  skyTop: string;
  skyBottom: string;
  hillFar: string;
  hillMid: string;
  treeBack: string;
  treeFront: string;
  sunColor: string;
  sunGlow: string;
  roomTint: string;
  wallTop: string;
  wallBottom: string;
  floorTop: string;
  floorBottom: string;
  windowGlow: string;
  hasRain: boolean;
  hasStars: boolean;
  hasSunbeam: boolean;
}

export const WEATHER_THEMES: Record<WeatherMode, WeatherTheme> = {
  morning: {
    skyTop: '#CFE8EC',
    skyBottom: '#FBF2DC',
    hillFar: '#B5CDBF',
    hillMid: '#94B89B',
    treeBack: '#7BA582',
    treeFront: '#648F6B',
    sunColor: '#FFF3C4',
    sunGlow: 'rgba(255, 236, 173, 0.45)',
    roomTint: 'rgba(255, 245, 220, 0.08)',
    wallTop: '#F8EFE0',
    wallBottom: '#EFE1CA',
    floorTop: '#DFBE93',
    floorBottom: '#C89E6C',
    windowGlow: 'rgba(255, 244, 206, 0.34)',
    hasRain: false,
    hasStars: false,
    hasSunbeam: true,
  },
  afternoon: {
    skyTop: '#A8D8EA',
    skyBottom: '#EBF5DF',
    hillFar: '#9BC1AE',
    hillMid: '#7FA989',
    treeBack: '#679971',
    treeFront: '#4F825A',
    sunColor: '#FFF7D6',
    sunGlow: 'rgba(255, 244, 195, 0.35)',
    roomTint: 'rgba(255, 250, 235, 0.04)',
    wallTop: '#FAF3E6',
    wallBottom: '#F1E3CC',
    floorTop: '#E2C296',
    floorBottom: '#CCA16E',
    windowGlow: 'rgba(255, 249, 224, 0.28)',
    hasRain: false,
    hasStars: false,
    hasSunbeam: true,
  },
  rain: {
    skyTop: '#9EB3BE',
    skyBottom: '#CED8DC',
    hillFar: '#8EA2A5',
    hillMid: '#728B87',
    treeBack: '#5D7A74',
    treeFront: '#496760',
    sunColor: '#E1EAEE',
    sunGlow: 'rgba(220, 232, 238, 0.2)',
    roomTint: 'rgba(130, 156, 175, 0.14)',
    wallTop: '#EDE6DA',
    wallBottom: '#DFD6C5',
    floorTop: '#CFAF89',
    floorBottom: '#B58F65',
    windowGlow: 'rgba(205, 223, 232, 0.2)',
    hasRain: true,
    hasStars: false,
    hasSunbeam: false,
  },
  sunset: {
    skyTop: '#E8A58B',
    skyBottom: '#FCE1B6',
    hillFar: '#C79282',
    hillMid: '#A67A72',
    treeBack: '#84655D',
    treeFront: '#6A5248',
    sunColor: '#FFE09E',
    sunGlow: 'rgba(255, 186, 118, 0.5)',
    roomTint: 'rgba(244, 166, 110, 0.15)',
    wallTop: '#F7E4CE',
    wallBottom: '#EBD0B3',
    floorTop: '#D7AE80',
    floorBottom: '#BC8B5B',
    windowGlow: 'rgba(255, 196, 130, 0.38)',
    hasRain: false,
    hasStars: false,
    hasSunbeam: true,
  },
  night: {
    skyTop: '#2D3A54',
    skyBottom: '#536582',
    hillFar: '#3B4C66',
    hillMid: '#2E3F54',
    treeBack: '#253845',
    treeFront: '#1D2D38',
    sunColor: '#FFF6D8',
    sunGlow: 'rgba(245, 238, 198, 0.32)',
    roomTint: 'rgba(35, 48, 78, 0.3)',
    wallTop: '#D6CCB9',
    wallBottom: '#C0B49E',
    floorTop: '#B2926D',
    floorBottom: '#92724F',
    windowGlow: 'rgba(195, 212, 245, 0.14)',
    hasRain: false,
    hasStars: true,
    hasSunbeam: false,
  },
};

export interface FoodPellet {
  id: number;
  x: number; // 0..1
  y: number; // 0..1
  color: string;
  kind: 'seed' | 'carrot' | 'broccoli';
  size: number;
  createdAt: number;
}

export interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'heart' | 'sparkle' | 'bubble' | 'leaf' | 'note' | 'feather' | 'droplet' | 'ring';
  color: string;
  rotation: number;
  vr: number;
}

export interface BirdRenderState {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  facing: 1 | -1;
  growthStage: number; // 0..10
  mood: 'idle' | 'walk' | 'peck' | 'drink' | 'fly' | 'happy' | 'sick' | 'celebrate' | 'sleep';
  symptomKey: LevelData['symptomKey'] | null;
  petTimer: number;
  hopPhase: number;
  animTime: number;
  altitude: number; // 0 on ground, >0 when flying in air (normalized height above ground shadow)
  flightTilt: number; // subtle pitch angle during ascent/descent flight
  perchTilt?: number; // subtle roll angle when swinging on the aerial swing
  onElevatedFixture?: boolean; // hide floor-dropped shadow when resting on stand / swing / inside cage
  blinkTimer: number;
  headTilt: number;
  celebrateTimer: number;
  wrongShiverTimer: number;
}

/**
 * Draw hand-drawn style rounded rectangle
 */
export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/**
 * Cover-fit helper for drawing full-bleed hand-drawn sanctuary backdrops while keeping
 * the focal window and braided floor rug centered nicely on both wide and portrait screens.
 */
/**
 * Draw the illustrated room adapted to the current frame:
 *  · landscape / tablet  → classic "cover": the whole room fills the frame
 *  · portrait phone      → the same cover fit, but the crop window is kept on the
 *    room's centre (window + rug) and biased so Grey Baby's walking line stays on
 *    the rug; the painted lighting always fills the frame edge to edge.
 */
/**
 * Compute the exact cover-fitted rectangle of a scene backdrop image on a (w, h) canvas.
 * Shared between backdrop rendering and ground-zone projection so Grey Baby's feet and
 * dropped food pellets stay locked onto the painted grass lawn or braided rug at any aspect ratio.
 */
export function getCoverImageRect(
  w: number,
  h: number,
  iw: number,
  ih: number
): { drawX: number; drawY: number; drawW: number; drawH: number } {
  const safeIw = iw || 1;
  const safeIh = ih || 1;
  const scale = Math.max(w / safeIw, h / safeIh);
  const drawW = safeIw * scale;
  const drawH = safeIh * scale;
  const drawX = (w - drawW) / 2;

  // How much of the painting is horizontally hidden by the crop (0 = none, 1 = all).
  // On tall phones we slide slightly toward the room centre so the window and the
  // braided rug stay visible instead of the far left / right walls.
  const cropRatio = Math.min(1, Math.max(0, 1 - w / drawW));
  const verticalBias = 0.56 - cropRatio * 0.1;
  const drawY = (h - drawH) * verticalBias;

  return { drawX, drawY, drawW, drawH };
}

export interface SceneGroundZone {
  /** Normalized horizontal range [0..1] on canvas where feet and food pellets sit on clear ground */
  minX: number;
  maxX: number;
  /** Normalized vertical range [0..1] on canvas for actual ground contact (feet & dropped pellets) */
  minFootY: number;
  maxFootY: number;
  /** Normalized vertical range [0..1] for bird anchor b.y (since feet render at b.y*h + baseSize*0.54) */
  minBirdY: number;
  maxBirdY: number;
  /** Default comfortable ground resting Y for bird anchor b.y */
  midBirdY: number;
  /** Default ground contact Y for shadow projection */
  midFootY: number;
}

/**
 * Painted open-ground boxes [ix0, ix1, iy0, iy1] in source-image UV space (0..1),
 * measured directly against every cottage & forest landscape (3:2) and portrait (2:3) painting
 * so Grey Baby walks and eats strictly on the grass clearing / braided rug — never on the tent,
 * tree stump, or stone birdbath.
 */
const PAINTING_GROUND_UV: Record<
  SceneThemeMode,
  {
    landscape: Record<WeatherMode, [number, number, number, number]>;
    portrait: Record<WeatherMode, [number, number, number, number]>;
  }
> = {
  cottage: {
    landscape: {
      morning: [0.30, 0.70, 0.77, 0.89],
      afternoon: [0.30, 0.70, 0.77, 0.89],
      rain: [0.30, 0.70, 0.77, 0.89],
      sunset: [0.30, 0.70, 0.77, 0.89],
      night: [0.30, 0.70, 0.77, 0.89],
    },
    portrait: {
      morning: [0.24, 0.76, 0.76, 0.89],
      afternoon: [0.24, 0.76, 0.76, 0.89],
      rain: [0.24, 0.76, 0.76, 0.89],
      sunset: [0.24, 0.76, 0.76, 0.89],
      night: [0.24, 0.76, 0.76, 0.89],
    },
  },
  forest: {
    landscape: {
      // Below tent (0.73) & center stump (0.72), left of right stone birdbath (0.72)
      morning: [0.31, 0.67, 0.79, 0.89],
      // Left-center sunlit lawn below tent (0.66) and left of foreground birdbath (0.58)
      afternoon: [0.28, 0.55, 0.74, 0.88],
      // Grassy clearing in front of tent (0.68), right of left stump (0.36) and above/left of basin (0.51)
      rain: [0.36, 0.52, 0.72, 0.84],
      // Warm sunlit grass in front of tent (0.75), between left stump (0.33) and right basin (0.68)
      sunset: [0.35, 0.65, 0.78, 0.89],
      // Firefly-lit grass in front of tent (0.76), between left basin (0.41) and right stump (0.73)
      night: [0.43, 0.69, 0.78, 0.88],
    },
    portrait: {
      // Foreground sunlit meadow below tent (0.80) and stump (0.81)
      morning: [0.28, 0.74, 0.82, 0.89],
      // Open grass below tent mat (0.79) and left of foreground stone basin (0.56)
      afternoon: [0.30, 0.54, 0.80, 0.89],
      // Grassy strip below tent (0.72) and left of right stone basin (0.59)
      rain: [0.30, 0.56, 0.74, 0.86],
      // Golden meadow below tent (0.76) and right of left stump+basin (0.49)
      sunset: [0.50, 0.78, 0.79, 0.88],
      // Warm glowing lawn in front of tent (0.81), between stump (0.51) and right basin (0.72)
      night: [0.46, 0.70, 0.82, 0.88],
    },
  },
};

export function getSceneGroundZone(
  sceneTheme: SceneThemeMode,
  weather: WeatherMode,
  w: number,
  h: number,
  activeImg?: HTMLImageElement | null
): SceneGroundZone {
  const safeW = Math.max(1, w);
  const safeH = Math.max(1, h);
  const isPortrait = safeH > safeW;
  const orient = isPortrait ? 'portrait' : 'landscape';
  const defaultIw = isPortrait ? 1024 : 1536;
  const defaultIh = isPortrait ? 1536 : 1024;
  const iw = activeImg && activeImg.naturalWidth > 0 ? activeImg.naturalWidth : defaultIw;
  const ih = activeImg && activeImg.naturalHeight > 0 ? activeImg.naturalHeight : defaultIh;

  const rect = getCoverImageRect(safeW, safeH, iw, ih);
  const [ix0, ix1, iy0, iy1] = PAINTING_GROUND_UV[sceneTheme][orient][weather];

  const rawMinX = (rect.drawX + ix0 * rect.drawW) / safeW;
  const rawMaxX = (rect.drawX + ix1 * rect.drawW) / safeW;
  const rawMinFootY = (rect.drawY + iy0 * rect.drawH) / safeH;
  const rawMaxFootY = (rect.drawY + iy1 * rect.drawH) / safeH;

  // Keep comfortable horizontal padding and reserve room above the bottom HUD dock (~82px landscape, ~118px two-row mobile dock)
  const dockSafeMaxFootY = Math.max(0.74, Math.min(0.895, (safeH - (isPortrait ? 120 : 80)) / safeH));

  let minX = Math.max(0.14, Math.min(0.82, rawMinX));
  let maxX = Math.max(minX + 0.14, Math.min(0.86, rawMaxX));
  if (maxX - minX < 0.14) {
    const mid = (minX + maxX) * 0.5;
    minX = Math.max(0.14, mid - 0.08);
    maxX = Math.min(0.86, mid + 0.08);
  }

  let minFootY = Math.max(0.68, Math.min(dockSafeMaxFootY - 0.036, rawMinFootY));
  let maxFootY = Math.max(minFootY + 0.036, Math.min(dockSafeMaxFootY, rawMaxFootY));

  const baseBirdSize = Math.max(66, Math.min(118, Math.min(safeW, safeH) * 0.155));
  const footOffsetNorm = (baseBirdSize * 0.54) / safeH;

  const minBirdY = Math.max(0.54, minFootY - footOffsetNorm);
  const maxBirdY = Math.max(minBirdY + 0.03, maxFootY - footOffsetNorm);
  const midBirdY = minBirdY * 0.42 + maxBirdY * 0.58;
  const midFootY = minFootY * 0.42 + maxFootY * 0.58;

  return {
    minX,
    maxX,
    minFootY,
    maxFootY,
    minBirdY,
    maxBirdY,
    midBirdY,
    midFootY,
  };
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  alpha = 1
): { drawX: number; drawY: number; drawW: number; drawH: number } {
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const { drawX, drawY, drawW, drawH } = getCoverImageRect(w, h, iw, ih);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();

  return { drawX, drawY, drawW, drawH };
}

/**
 * Render the Feather Land illustrated backdrop (with smooth crossfade between weather art)
 * plus subtle live atmospheric motion: window rain streaks, distant forest birds, sun dust
 * motes, gentle warm night candle/lamp flicker, and grounded floor nest.
 */
export function drawIllustratedSanctuaryBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  weather: WeatherMode,
  showNightLampGlow: boolean,
  currentImg: HTMLImageElement | null,
  prevImg: HTMLImageElement | null,
  blendAlpha: number,
  isForestScene = false
): boolean {
  if (!currentImg || !currentImg.complete || currentImg.naturalWidth === 0) {
    return false;
  }

  let rect = { drawX: 0, drawY: 0, drawW: w, drawH: h };
  if (prevImg && prevImg.complete && prevImg.naturalWidth > 0 && blendAlpha < 0.995) {
    drawCoverImage(ctx, prevImg, w, h, 1);
    rect = drawCoverImage(ctx, currentImg, w, h, Math.max(0, Math.min(1, blendAlpha)));
  } else {
    rect = drawCoverImage(ctx, currentImg, w, h, 1);
  }

  if (isForestScene) {
    // In Feather Land open-forest biome, stars and distant birds fly across the wide open sky canopy
    if (weather === 'night') {
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 127 + 23) % 100) * 0.01 * w;
        const sy = ((i * 53 + 17) % 42) * 0.01 * h;
        const twinkle = 0.25 + 0.65 * Math.abs(Math.sin(time * 1.9 + i * 1.4));
        ctx.fillStyle = `rgba(255, 248, 218, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2 + (i % 2) * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (weather !== 'rain') {
      const birdCycle = (time * 0.045) % 1;
      const bx = -30 + birdCycle * (w + 60);
      const by = h * 0.18 + Math.sin(time * 2.8) * 10;
      const silhouetteColor = weather === 'sunset' ? 'rgba(132, 82, 62, 0.65)' : 'rgba(84, 114, 92, 0.58)';
      drawDistantSilhouetteBird(ctx, bx, by, time, silhouetteColor);
      drawDistantSilhouetteBird(ctx, bx - 28, by + 12, time + 1.2, silhouetteColor);
    }
  } else {
    // Compute arched window bounds relative to the cottage room layout.
    // Portrait mode (h > w, 2:3 vertical canvas): window spans centrally with taller ratio.
    // Landscape mode (w >= h, 3:2 horizontal canvas): window spans horizontally.
    const isPortrait = h > w;
    const winX = isPortrait ? rect.drawX + rect.drawW * 0.18 : rect.drawX + rect.drawW * 0.275;
    const winY = isPortrait ? rect.drawY + rect.drawH * 0.08 : rect.drawY + rect.drawH * 0.085;
    const winW = isPortrait ? rect.drawW * 0.64 : rect.drawW * 0.45;
    const winH = isPortrait ? rect.drawH * 0.44 : rect.drawH * 0.49;

    // Live atmospheric accents clipped to the cottage arched window
    ctx.save();
    drawRoundedRect(ctx, winX, winY, winW, winH, Math.min(winW, winH) * 0.22);
    ctx.clip();

    if (weather === 'night') {
      // Gentle twinkling starlight sparkles in the night sky
      for (let i = 0; i < 16; i++) {
        const sx = winX + ((i * 67 + 19) % 100) * 0.01 * winW;
        const sy = winY + ((i * 37 + 9) % 45) * 0.01 * winH;
        const twinkle = 0.25 + 0.65 * Math.abs(Math.sin(time * 1.9 + i * 1.4));
        ctx.fillStyle = `rgba(255, 248, 218, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2 + (i % 2) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (weather !== 'rain') {
      // Distant tiny birds gently gliding past the sunlit forest window
      const birdCycle = (time * 0.068) % 1;
      const bx = winX - 24 + birdCycle * (winW + 48);
      const by = winY + winH * 0.32 + Math.sin(time * 3.1) * 7;
      const silhouetteColor = weather === 'sunset' ? 'rgba(132, 82, 62, 0.65)' : 'rgba(84, 114, 92, 0.58)';
      drawDistantSilhouetteBird(ctx, bx, by, time, silhouetteColor);
      drawDistantSilhouetteBird(ctx, bx - 20, by + 9, time + 1.3, silhouetteColor);
    }
    ctx.restore();
  }

  // Soft golden sunbeam shimmer & drifting dust motes / night firefly glow
  if (weather === 'morning' || weather === 'afternoon' || weather === 'sunset') {
    const pulse = 0.07 + 0.04 * Math.sin(time * 0.9);
    ctx.save();
    const beamGrad = ctx.createLinearGradient(w * 0.55, h * 0.08, w * 0.35, h * 0.88);
    const tint = weather === 'sunset' ? `rgba(255, 198, 128, ${pulse.toFixed(3)})` : `rgba(255, 245, 205, ${pulse.toFixed(3)})`;
    beamGrad.addColorStop(0, tint);
    beamGrad.addColorStop(1, 'rgba(255, 245, 205, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.08);
    ctx.lineTo(w * 0.78, h * 0.08);
    ctx.lineTo(w * 0.92, h);
    ctx.lineTo(w * 0.08, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  for (let i = 0; i < 16; i++) {
    const mx = (i * 107 + time * (weather === 'night' ? 7 : 11)) % w;
    const my = h * 0.14 + ((i * 67 + Math.sin(time * 0.85 + i) * 24) % (h * 0.68));
    const alpha = 0.22 + 0.36 * Math.sin(time * 1.8 + i * 1.9);
    ctx.fillStyle =
      weather === 'night'
        ? `rgba(255, 224, 145, ${alpha.toFixed(2)})`
        : `rgba(255, 250, 228, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(mx, my, weather === 'night' ? 2.2 : 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle warm candle/lamp breathing glow at night
  if (weather === 'night') {
    const flicker = 0.16 + 0.045 * Math.sin(time * 5.2) + 0.025 * Math.sin(time * 11.3);
    const candleX = rect.drawX + rect.drawW * 0.595;
    const candleY = rect.drawY + rect.drawH * 0.555;
    const candleGlow = ctx.createRadialGradient(candleX, candleY, 6, candleX, candleY, Math.min(w, h) * 0.24);
    candleGlow.addColorStop(0, `rgba(255, 214, 134, ${flicker.toFixed(3)})`);
    candleGlow.addColorStop(1, 'rgba(255, 214, 134, 0)');
    ctx.fillStyle = candleGlow;
    ctx.fillRect(0, 0, w, h);

    if (showNightLampGlow) {
      const lampGlow = ctx.createRadialGradient(w * 0.5, h * 0.72, 24, w * 0.5, h * 0.72, Math.max(w, h) * 0.44);
      lampGlow.addColorStop(0, 'rgba(255, 214, 138, 0.16)');
      lampGlow.addColorStop(1, 'rgba(255, 214, 138, 0)');
      ctx.fillStyle = lampGlow;
      ctx.fillRect(0, 0, w, h);
    }
  }

  // Soft woven straw nest nestled cleanly on the left side of the braided rug
  // (skipped here so the clean illustrated braided rug stays uncluttered — the nest appears during egg hatching)

  return true;
}

/**
 * Draw cozy Feather Land inspired wooden window & forest sanctuary background (procedural fallback)
 */
export function drawSanctuaryBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  weather: WeatherMode,
  showNightLampGlow: boolean
): {
  winX: number;
  winY: number;
  winW: number;
  winH: number;
  floorY: number;
} {
  const theme = WEATHER_THEMES[weather];
  const floorY = h * 0.65;

  // 1. Warm watercolor room wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, floorY);
  wallGrad.addColorStop(0, theme.wallTop);
  wallGrad.addColorStop(1, theme.wallBottom);
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, floorY);

  // Subtle hand-drawn vertical wallpaper stripes
  ctx.save();
  ctx.fillStyle = 'rgba(130, 102, 74, 0.035)';
  const stripeW = Math.max(24, w * 0.036);
  for (let x = 0; x < w; x += stripeW * 2) {
    ctx.fillRect(x, 0, stripeW, floorY);
  }
  ctx.restore();

  // 2. Large storybook cottage window centered slightly up
  const winW = Math.min(w * 0.64, h * 0.94);
  const winH = h * 0.44;
  const winX = (w - winW) / 2;
  const winY = h * 0.1;

  ctx.save();
  drawRoundedRect(ctx, winX, winY, winW, winH, 24);
  ctx.clip();

  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, winY, 0, winY + winH);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(winX, winY, winW, winH);

  // Sun or Moon
  const orbX = winX + winW * (weather === 'sunset' ? 0.68 : 0.74);
  const orbY = winY + winH * (weather === 'sunset' ? 0.56 : 0.28);
  const orbR = Math.min(winW, winH) * 0.11;
  const glow = ctx.createRadialGradient(orbX, orbY, orbR * 0.2, orbX, orbY, orbR * 3.1);
  glow.addColorStop(0, theme.sunGlow);
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR * 3.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.sunColor;
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
  ctx.fill();
  if (weather === 'night') {
    // Crescent moon cutout
    ctx.fillStyle = theme.skyTop;
    ctx.beginPath();
    ctx.arc(orbX + orbR * 0.38, orbY - orbR * 0.16, orbR * 0.82, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stars at night
  if (theme.hasStars) {
    for (let i = 0; i < 24; i++) {
      const sx = winX + ((i * 79 + 23) % 100) * 0.01 * winW;
      const sy = winY + ((i * 47 + 11) % 58) * 0.01 * winH;
      const twinkle = 0.45 + 0.55 * Math.sin(time * 2.2 + i * 1.3);
      ctx.fillStyle = `rgba(255, 248, 220, ${twinkle.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.3 + (i % 3) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Soft drifting clouds
  const cloudDrift = (time * 9) % (winW + 160);
  ctx.fillStyle = weather === 'night' ? 'rgba(130, 148, 178, 0.22)' : 'rgba(255, 252, 245, 0.62)';
  for (let c = 0; c < 3; c++) {
    const cx = winX + ((cloudDrift + c * (winW * 0.42)) % (winW + 140)) - 70;
    const cy = winY + winH * (0.2 + (c % 2) * 0.14);
    drawCloud(ctx, cx, cy, 24 + c * 7);
  }

  // Distant forest hills (Feather Land soft layered silhouettes)
  ctx.fillStyle = theme.hillFar;
  ctx.beginPath();
  ctx.moveTo(winX, winY + winH);
  ctx.quadraticCurveTo(winX + winW * 0.25, winY + winH * 0.52, winX + winW * 0.55, winY + winH * 0.68);
  ctx.quadraticCurveTo(winX + winW * 0.82, winY + winH * 0.5, winX + winW, winY + winH * 0.66);
  ctx.lineTo(winX + winW, winY + winH);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = theme.hillMid;
  ctx.beginPath();
  ctx.moveTo(winX, winY + winH);
  ctx.quadraticCurveTo(winX + winW * 0.28, winY + winH * 0.66, winX + winW * 0.62, winY + winH * 0.74);
  ctx.quadraticCurveTo(winX + winW * 0.86, winY + winH * 0.64, winX + winW, winY + winH * 0.78);
  ctx.lineTo(winX + winW, winY + winH);
  ctx.closePath();
  ctx.fill();

  // Gentle swaying watercolor tree canopies outside window
  const sway = Math.sin(time * 1.2) * 4;
  drawTreeCanopy(ctx, winX + winW * 0.12 + sway * 0.6, winY + winH * 0.72, winH * 0.28, theme.treeBack);
  drawTreeCanopy(ctx, winX + winW * 0.88 - sway * 0.5, winY + winH * 0.7, winH * 0.3, theme.treeBack);
  drawTreeCanopy(ctx, winX + winW * 0.04 + sway, winY + winH * 0.86, winH * 0.26, theme.treeFront);
  drawTreeCanopy(ctx, winX + winW * 0.94 - sway, winY + winH * 0.88, winH * 0.25, theme.treeFront);

  // Tiny distant forest birds gliding occasionally outside window
  if (weather !== 'night') {
    const birdCycle = (time * 0.075) % 1;
    const bx = winX - 30 + birdCycle * (winW + 60);
    const by = winY + winH * 0.34 + Math.sin(time * 3.5) * 8;
    drawDistantSilhouetteBird(ctx, bx, by, time, weather === 'sunset' ? '#7A5448' : '#5F7768');
    drawDistantSilhouetteBird(ctx, bx - 22, by + 10, time + 1.4, weather === 'sunset' ? '#7A5448' : '#5F7768');
  }

  // Gentle rain streaks outside window
  if (theme.hasRain) {
    ctx.strokeStyle = 'rgba(235, 245, 252, 0.55)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 42; i++) {
      const rx = winX + ((i * 53 + time * 45) % winW);
      const ry = winY + ((i * 37 + time * 240) % winH);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 6, ry + 18);
      ctx.stroke();
    }
  }

  ctx.restore();

  // Window wooden frame & mullions (warm storybook outline)
  ctx.save();
  ctx.lineWidth = 10;
  ctx.strokeStyle = PALETTE.woodMid;
  drawRoundedRect(ctx, winX, winY, winW, winH, 24);
  ctx.stroke();

  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  drawRoundedRect(ctx, winX - 5, winY - 5, winW + 10, winH + 10, 27);
  ctx.stroke();

  // Window crossbars
  ctx.strokeStyle = PALETTE.woodMid;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(winX + winW / 2, winY + 4);
  ctx.lineTo(winX + winW / 2, winY + winH - 4);
  ctx.moveTo(winX + 4, winY + winH * 0.56);
  ctx.lineTo(winX + winW - 4, winY + winH * 0.56);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(winX + winW / 2 - 3, winY + 4);
  ctx.lineTo(winX + winW / 2 - 3, winY + winH - 4);
  ctx.moveTo(winX + winW / 2 + 3, winY + 4);
  ctx.lineTo(winX + winW / 2 + 3, winY + winH - 4);
  ctx.stroke();

  // Window sill ledge
  drawRoundedRect(ctx, winX - 18, winY + winH - 4, winW + 36, 18, 9);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.restore();

  // 3. Diagonal sunbeams entering room
  if (theme.hasSunbeam) {
    ctx.save();
    const beamGrad = ctx.createLinearGradient(winX + winW * 0.6, winY, winX + winW * 0.2, h * 0.92);
    beamGrad.addColorStop(0, theme.windowGlow);
    beamGrad.addColorStop(1, 'rgba(255, 246, 215, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(winX + winW * 0.16, winY + winH * 0.1);
    ctx.lineTo(winX + winW * 0.92, winY + winH * 0.1);
    ctx.lineTo(winX + winW * 0.65, h);
    ctx.lineTo(winX - winW * 0.18, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 4. Warm wooden sanctuary floor / tabletop where Grey Baby lives
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
  floorGrad.addColorStop(0, theme.floorTop);
  floorGrad.addColorStop(1, theme.floorBottom);
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, w, h - floorY);

  // Baseboard trim
  ctx.fillStyle = PALETTE.cream;
  ctx.fillRect(0, floorY - 10, w, 12);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, floorY - 10);
  ctx.lineTo(w, floorY - 10);
  ctx.moveTo(0, floorY + 2);
  ctx.lineTo(w, floorY + 2);
  ctx.stroke();

  // Subtle wooden plank lines
  ctx.strokeStyle = 'rgba(90, 70, 55, 0.13)';
  ctx.lineWidth = 1.4;
  for (let i = 1; i <= 4; i++) {
    const py = floorY + (h - floorY) * (i / 5);
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(w, py);
    ctx.stroke();
  }

  // Cozy braided rug / woven grass mat under the sanctuary center
  const rugX = w * 0.5;
  const rugY = h * 0.77;
  const rugRx = Math.min(w * 0.34, 300);
  const rugRy = Math.min(h * 0.11, 78);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(rugX, rugY, rugRx, rugRy, 0, 0, Math.PI * 2);
  ctx.fillStyle = weather === 'night' ? '#D6C8AF' : '#EFE3CB';
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = 'rgba(90, 70, 55, 0.45)';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(rugX, rugY, rugRx * 0.83, rugRy * 0.8, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(127, 169, 123, 0.52)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Soft woven straw nest on the left-center of the mat
  drawStrawNest(ctx, w * 0.48, h * 0.77, Math.min(w, h) * 0.09);

  // Ambient dust motes / fireflies
  for (let i = 0; i < 14; i++) {
    const mx = ((i * 113 + time * (weather === 'night' ? 8 : 12)) % w);
    const my = winY + ((i * 71 + Math.sin(time * 0.8 + i) * 28) % (h * 0.65));
    const alpha = 0.25 + 0.35 * Math.sin(time * 1.9 + i * 2.1);
    ctx.fillStyle = weather === 'night' ? `rgba(255, 232, 150, ${alpha.toFixed(2)})` : `rgba(255, 248, 224, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(mx, my, weather === 'night' ? 2.4 : 2.0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Room tint overlay for rain/sunset/night mood
  ctx.fillStyle = theme.roomTint;
  ctx.fillRect(0, 0, w, h);

  if (weather === 'night' && showNightLampGlow) {
    const lampGlow = ctx.createRadialGradient(w * 0.5, h * 0.68, 20, w * 0.5, h * 0.68, Math.max(w, h) * 0.48);
    lampGlow.addColorStop(0, 'rgba(255, 214, 138, 0.22)');
    lampGlow.addColorStop(1, 'rgba(255, 214, 138, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, w, h);
  }

  return { winX, winY, winW, winH, floorY };
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r * 0.65, 0, Math.PI * 2);
  ctx.arc(x + r * 0.65, y - r * 0.16, r * 0.8, 0, Math.PI * 2);
  ctx.arc(x + r * 1.35, y, r * 0.6, 0, Math.PI * 2);
  ctx.fill();
}

function drawTreeCanopy(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.arc(x - r * 0.45, y + r * 0.2, r * 0.55, 0, Math.PI * 2);
  ctx.arc(x + r * 0.48, y + r * 0.22, r * 0.52, 0, Math.PI * 2);
  ctx.fill();
}

function drawDistantSilhouetteBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  color: string
): void {
  const flap = Math.sin(time * 9) * 4;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 7, y + flap);
  ctx.quadraticCurveTo(x - 3, y - 3, x, y);
  ctx.quadraticCurveTo(x + 3, y - 3, x + 7, y + flap);
  ctx.stroke();
  ctx.restore();
}

export function drawStrawNest(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
  ctx.save();
  ctx.translate(x, y);
  // Shadow
  ctx.fillStyle = 'rgba(90, 70, 55, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, scale * 0.34, scale * 1.15, scale * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer woven bowl
  ctx.fillStyle = '#D9B477';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, scale * 0.14, scale * 1.05, scale * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner soft cushion
  ctx.fillStyle = '#F3DFB7';
  ctx.beginPath();
  ctx.ellipse(0, scale * 0.04, scale * 0.82, scale * 0.28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90, 70, 55, 0.4)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Little hand-drawn straw strokes
  ctx.strokeStyle = '#9D7844';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * scale * 0.24 - 6, scale * 0.24);
    ctx.lineTo(i * scale * 0.24 + 8, scale * 0.34);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draw any of the 10 unlockable hand-drawn sanctuary decorations
 */
export function drawDecorItem(
  ctx: CanvasRenderingContext2D,
  id: DecorId,
  x: number,
  y: number,
  scale: number,
  time: number,
  weather: WeatherMode,
  highlightDrag: boolean
): void {
  ctx.save();
  ctx.translate(x, y);

  if (highlightDrag) {
    ctx.save();
    ctx.strokeStyle = '#7FA97B';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, scale * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const ink = PALETTE.ink;

  switch (id) {
    case 'lamp': {
      // Warm ceramic nursery lamp
      const glowAlpha = weather === 'night' ? 0.48 : 0.22;
      const g = ctx.createRadialGradient(0, -scale * 0.28, 4, 0, -scale * 0.28, scale * 1.15);
      g.addColorStop(0, `rgba(255, 223, 145, ${glowAlpha})`);
      g.addColorStop(1, 'rgba(255, 223, 145, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -scale * 0.28, scale * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Stand
      ctx.fillStyle = '#D5A972';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, scale * 0.4, scale * 0.3, scale * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(-scale * 0.06, -scale * 0.06, scale * 0.12, scale * 0.44);
      ctx.strokeRect(-scale * 0.06, -scale * 0.06, scale * 0.12, scale * 0.44);

      // Shade
      ctx.fillStyle = '#FCE6B2';
      ctx.beginPath();
      ctx.moveTo(-scale * 0.26, -scale * 0.44);
      ctx.lineTo(scale * 0.26, -scale * 0.44);
      ctx.lineTo(scale * 0.4, -scale * 0.04);
      ctx.lineTo(-scale * 0.4, -scale * 0.04);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'perch': {
      // Natural applewood T-perch stand
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#B8895A';
      ctx.beginPath();
      ctx.ellipse(0, scale * 0.44, scale * 0.42, scale * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Vertical trunk
      drawRoundedRect(ctx, -scale * 0.08, -scale * 0.34, scale * 0.16, scale * 0.78, 6);
      ctx.fillStyle = '#A6784C';
      ctx.fill();
      ctx.stroke();

      // Horizontal branch
      drawRoundedRect(ctx, -scale * 0.56, -scale * 0.36, scale * 1.12, scale * 0.14, 7);
      ctx.fillStyle = '#C49463';
      ctx.fill();
      ctx.stroke();

      // Two tiny green leaves sprouting on the branch
      ctx.fillStyle = '#7FA97B';
      ctx.beginPath();
      ctx.ellipse(scale * 0.52, -scale * 0.42, scale * 0.14, scale * 0.07, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'plant': {
      // Safe cozy potted fern/sprout
      const sway = Math.sin(time * 1.8) * 3;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      // Leaves
      const leafAngles = [-0.85, -0.35, 0.2, 0.75];
      leafAngles.forEach((ang, idx) => {
        ctx.save();
        ctx.translate(0, -scale * 0.05);
        ctx.rotate(ang + sway * 0.01 * (idx % 2 === 0 ? 1 : -1));
        ctx.fillStyle = idx % 2 === 0 ? '#7FA97B' : '#94BD8E';
        ctx.beginPath();
        ctx.ellipse(0, -scale * 0.28, scale * 0.13, scale * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
      // Terracotta pot
      ctx.fillStyle = '#DF9674';
      ctx.beginPath();
      ctx.moveTo(-scale * 0.32, -scale * 0.04);
      ctx.lineTo(scale * 0.32, -scale * 0.04);
      ctx.lineTo(scale * 0.24, scale * 0.42);
      ctx.lineTo(-scale * 0.24, scale * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, -scale * 0.36, -scale * 0.12, scale * 0.72, scale * 0.12, 5);
      ctx.fillStyle = '#E8A787';
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'bowl': {
      // Hand-painted ceramic food & water double dish
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      // Food bowl
      ctx.fillStyle = '#FAF3E4';
      ctx.beginPath();
      ctx.ellipse(-scale * 0.24, scale * 0.1, scale * 0.28, scale * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Grains inside
      ctx.fillStyle = '#E6BA69';
      ctx.beginPath();
      ctx.ellipse(-scale * 0.24, scale * 0.06, scale * 0.2, scale * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();

      // Water bowl
      ctx.fillStyle = '#FAF3E4';
      ctx.beginPath();
      ctx.ellipse(scale * 0.28, scale * 0.14, scale * 0.26, scale * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#A8D8EA';
      ctx.beginPath();
      ctx.ellipse(scale * 0.28, scale * 0.11, scale * 0.19, scale * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'veggie': {
      // Hanging colorful veggie skewer
      const swing = Math.sin(time * 2.1) * 0.08;
      ctx.rotate(swing);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -scale * 0.55);
      ctx.lineTo(0, scale * 0.42);
      ctx.stroke();

      // Broccoli
      ctx.fillStyle = '#7AA874';
      ctx.beginPath();
      ctx.arc(0, -scale * 0.2, scale * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Carrot slice
      ctx.fillStyle = '#EE965B';
      ctx.beginPath();
      ctx.ellipse(0, scale * 0.04, scale * 0.2, scale * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Apple/grain block
      ctx.fillStyle = '#F6DB8B';
      drawRoundedRect(ctx, -scale * 0.16, scale * 0.18, scale * 0.32, scale * 0.2, 6);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'chime': {
      // Window glass sun chime
      const sway = Math.sin(time * 2.4) * 0.1;
      ctx.rotate(sway);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -scale * 0.55);
      ctx.lineTo(0, -scale * 0.22);
      ctx.stroke();

      // Glass bell
      ctx.fillStyle = 'rgba(186, 224, 232, 0.85)';
      ctx.beginPath();
      ctx.arc(0, -scale * 0.06, scale * 0.22, Math.PI, 0);
      ctx.lineTo(scale * 0.22, scale * 0.1);
      ctx.lineTo(-scale * 0.22, scale * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Paper strip
      ctx.fillStyle = '#FBE6C2';
      drawRoundedRect(ctx, -scale * 0.09, scale * 0.14, scale * 0.18, scale * 0.4, 3);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'curtain': {
      // Soft linen window curtain tied back
      const breeze = Math.sin(time * 1.6) * 4;
      ctx.fillStyle = 'rgba(250, 244, 232, 0.84)';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-scale * 0.22, -scale * 0.52);
      ctx.lineTo(scale * 0.32, -scale * 0.52);
      ctx.quadraticCurveTo(scale * 0.36 + breeze, 0, scale * 0.18 + breeze, scale * 0.55);
      ctx.quadraticCurveTo(-scale * 0.06, scale * 0.2, -scale * 0.22, -scale * 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Tie ribbon
      ctx.strokeStyle = '#7FA97B';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-scale * 0.02, scale * 0.05);
      ctx.lineTo(scale * 0.3, scale * 0.08);
      ctx.stroke();
      break;
    }

    case 'fountain': {
      // Gentle mountain spring water dispenser
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.fillStyle = '#D9E8EA';
      drawRoundedRect(ctx, -scale * 0.32, -scale * 0.02, scale * 0.64, scale * 0.44, 14);
      ctx.fill();
      ctx.stroke();
      // Top water dome
      ctx.fillStyle = '#9ED4E6';
      ctx.beginPath();
      ctx.ellipse(0, -scale * 0.02, scale * 0.28, scale * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Animated water arc
      const ripple = Math.sin(time * 5) * 2;
      ctx.strokeStyle = '#6FB8D4';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -scale * 0.06);
      ctx.quadraticCurveTo(scale * 0.14, -scale * 0.32 + ripple, scale * 0.16, -scale * 0.02);
      ctx.stroke();
      break;
    }

    case 'swing': {
      // Wooden beaded parrot swing
      const swing = Math.sin(time * 1.9) * 0.07;
      ctx.rotate(swing);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      // Ropes
      ctx.beginPath();
      ctx.moveTo(0, -scale * 0.6);
      ctx.lineTo(-scale * 0.38, scale * 0.24);
      ctx.moveTo(0, -scale * 0.6);
      ctx.lineTo(scale * 0.38, scale * 0.24);
      ctx.stroke();
      // Colorful beads
      const beadColors = ['#E9BA63', '#E59472', '#7FA97B'];
      beadColors.forEach((c, i) => {
        const t = 0.35 + i * 0.22;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(-scale * 0.38 * t, -scale * 0.6 + scale * 0.84 * t, scale * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(scale * 0.38 * t, -scale * 0.6 + scale * 0.84 * t, scale * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      // Wood perch bar
      drawRoundedRect(ctx, -scale * 0.46, scale * 0.2, scale * 0.92, scale * 0.14, 7);
      ctx.fillStyle = '#C99B68';
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'frame': {
      // Golden memory frame of Mimi & Grey Baby
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, -scale * 0.42, -scale * 0.34, scale * 0.84, scale * 0.68, 8);
      ctx.fillStyle = '#E9BA63';
      ctx.fill();
      ctx.stroke();

      drawRoundedRect(ctx, -scale * 0.33, -scale * 0.25, scale * 0.66, scale * 0.5, 4);
      ctx.fillStyle = '#FAF4E8';
      ctx.fill();
      ctx.stroke();

      // Tiny silhouette of Mimi & Grey Baby inside
      ctx.fillStyle = '#8B6851';
      ctx.beginPath();
      ctx.arc(-scale * 0.12, -scale * 0.04, scale * 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9EA3A8';
      ctx.beginPath();
      ctx.arc(scale * 0.14, 0, scale * 0.09, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D96859';
      ctx.beginPath();
      ctx.arc(scale * 0.18, scale * 0.08, scale * 0.04, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}

export interface GreyBabySprites {
  chick?: HTMLImageElement | null;
  adult?: HTMLImageElement | null;
  chickWalkStrip?: HTMLImageElement | null;
  chickEatStrip?: HTMLImageElement | null;
  chickFlyStrip?: HTMLImageElement | null;
  walkStrip?: HTMLImageElement | null;
  eatStrip?: HTMLImageElement | null;
  flyStrip?: HTMLImageElement | null;
}

/**
 * Draw Grey Baby (非洲灰鹦鹉) with 11 visible growth stages (0..10) and dedicated
 * 4-frame sprite-sheet animations for walking, eating, and flying.
 * Keeps the vector renderer as a clean fallback while images load.
 */
export function drawGreyBaby(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  baseSize: number,
  time: number,
  bird: BirdRenderState,
  sprites?: GreyBabySprites
): void {
  const stage = Math.max(0, Math.min(10, bird.growthStage));
  const useChick = stage <= 4;
  const preferredImg = useChick ? sprites?.chick ?? sprites?.adult : sprites?.adult ?? sprites?.chick;
  if (preferredImg && preferredImg.complete && preferredImg.naturalWidth > 0) {
    drawIllustratedGreyBaby(ctx, px, py, baseSize, time, bird, preferredImg, useChick, sprites);
    return;
  }

  // Fallback procedural vector parrot while sprite images finish loading
  const growthScale = useChick ? 0.52 + stage * 0.042 : 0.78 + (stage - 5) * 0.056;
  const s = baseSize * growthScale;

  const isSick = bird.mood === 'sick';
  const isFatty = isSick && bird.symptomKey === 'fatty';
  const isSkinny = isSick && bird.symptomKey === 'pdd';
  const isBloated = isSick && bird.symptomKey === 'crop';

  const breathRate = isSick && (bird.symptomKey === 'fever' || bird.symptomKey === 'airway') ? 5.2 : 2.3;
  const breath = Math.sin(time * breathRate) * 0.032;
  const hopY =
    bird.mood === 'walk'
      ? -Math.abs(Math.sin(bird.hopPhase)) * s * 0.16
      : bird.mood === 'celebrate'
        ? -Math.abs(Math.sin(time * 9)) * s * 0.24
        : 0;
  const shiverX = bird.wrongShiverTimer > 0 ? Math.sin(time * 42) * 4 : 0;

  ctx.save();
  ctx.translate(px + shiverX, py + hopY);

  // Soft floor contact shadow
  ctx.fillStyle = 'rgba(90, 70, 55, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, s * 0.56 - hopY * 0.6, s * 0.54, s * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stage 10 adult radiant sunlit halo
  if (stage >= 10 || bird.mood === 'celebrate') {
    const halo = ctx.createRadialGradient(0, -s * 0.05, s * 0.2, 0, -s * 0.05, s * 1.1);
    halo.addColorStop(0, 'rgba(255, 224, 146, 0.42)');
    halo.addColorStop(1, 'rgba(255, 224, 146, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -s * 0.05, s * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.scale(bird.facing, 1);

  const ink = PALETTE.ink;
  ctx.strokeStyle = ink;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Feet (little zygodactyl parrot toes)
  const footShift = bird.mood === 'walk' ? Math.sin(bird.hopPhase) * s * 0.08 : 0;
  ctx.strokeStyle = stage >= 2 ? '#6E6964' : '#A0968E';
  ctx.lineWidth = Math.max(2.5, s * 0.055);
  // Back foot
  ctx.beginPath();
  ctx.moveTo(-s * 0.14, s * 0.36);
  ctx.lineTo(-s * 0.18 - footShift, s * 0.52);
  ctx.lineTo(-s * 0.08 - footShift, s * 0.54);
  ctx.stroke();
  // Front foot
  ctx.beginPath();
  ctx.moveTo(s * 0.12, s * 0.36);
  ctx.lineTo(s * 0.14 + footShift, s * 0.52);
  ctx.lineTo(s * 0.26 + footShift, s * 0.54);
  ctx.stroke();

  // Iconic African Grey red tail (emerges gently from stage 4, vivid crimson by stage 7..10)
  const tailWag =
    bird.mood === 'happy' || bird.mood === 'celebrate'
      ? Math.sin(time * 14) * 0.14
      : isSick && bird.symptomKey === 'airway'
        ? Math.sin(time * 5.2) * 0.16
        : Math.sin(time * 1.6) * 0.03;
  ctx.save();
  ctx.translate(-s * 0.36, s * 0.24);
  ctx.rotate(tailWag);
  const tailLength = s * (0.28 + stage * 0.035);
  const tailColor =
    stage < 4 ? '#A8ADB2' : stage < 7 ? '#D8968A' : stage < 9 ? PALETTE.tailCoral : PALETTE.tailRed;
  ctx.fillStyle = tailColor;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.08);
  ctx.quadraticCurveTo(-tailLength * 0.7, s * 0.06, -tailLength, s * 0.22);
  ctx.quadraticCurveTo(-tailLength * 0.55, s * 0.32, s * 0.04, s * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Body (adjusts gently for chick fluff, fatty liver roundness, PDD slimness, crop puff)
  const bodyRx = s * (isFatty ? 0.54 : isSkinny ? 0.36 : 0.44) * (1 + breath);
  const bodyRy = s * (isFatty ? 0.52 : 0.48) * (1 - breath * 0.5);
  const bodyFill = stage <= 1 ? '#D6D4CF' : stage <= 4 ? '#B6BABE' : '#9FA5AB';

  ctx.fillStyle = bodyFill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(-s * 0.04, s * 0.08, bodyRx, bodyRy, -0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft lighter belly patch (or slight bloated crop highlight in level 1)
  ctx.fillStyle = isBloated ? '#EDE3D2' : '#D9DCE0';
  ctx.beginPath();
  ctx.ellipse(s * 0.14, s * 0.12, bodyRx * (isBloated ? 0.62 : 0.48), bodyRy * 0.58, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Stage 6+ iconic African Grey silvery scalloped chest feathers
  if (stage >= 6) {
    ctx.strokeStyle = 'rgba(240, 243, 246, 0.75)';
    ctx.lineWidth = 1.6;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const fx = -s * 0.06 + col * s * 0.13;
        const fy = s * 0.02 + row * s * 0.12;
        ctx.beginPath();
        ctx.arc(fx, fy, s * 0.055, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
    }
  }

  // Wing (flaps joyfully during celebrate or gentle flutter on pet)
  const wingFlap =
    bird.mood === 'celebrate'
      ? -0.55 - Math.abs(Math.sin(time * 13)) * 0.55
      : bird.petTimer > 0
        ? -0.22 - Math.sin(time * 16) * 0.12
        : isSick
          ? 0.14
          : Math.sin(time * 2) * 0.03;

  ctx.save();
  ctx.translate(-s * 0.06, -s * 0.04);
  ctx.rotate(wingFlap);
  ctx.fillStyle = stage <= 1 ? '#C6C4BF' : '#858B92';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(-s * 0.1, s * 0.18, s * 0.28, s * 0.38, 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Silvery wing highlights for healthy/older stages
  if (stage >= 5 && !(isSick && (bird.symptomKey === 'pbfd' || bird.symptomKey === 'pluck'))) {
    ctx.strokeStyle = 'rgba(232, 236, 240, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-s * 0.22, s * 0.16);
    ctx.quadraticCurveTo(-s * 0.1, s * 0.24, s * 0.02, s * 0.14);
    ctx.moveTo(-s * 0.2, s * 0.3);
    ctx.quadraticCurveTo(-s * 0.09, s * 0.37, s * 0.0, s * 0.28);
    ctx.stroke();
  }
  ctx.restore();

  // Head & expressive neck tilt
  const peckDip = bird.mood === 'peck' ? 0.45 + Math.sin(time * 16) * 0.18 : 0;
  const sickDroop = isSick ? 0.16 : 0;
  const headAngle = bird.headTilt + peckDip + sickDroop;

  ctx.save();
  ctx.translate(s * 0.08, -s * 0.34);
  ctx.rotate(headAngle);

  // Head circle
  ctx.fillStyle = stage <= 1 ? '#D9D7D2' : '#ACB1B6';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute fluffy crown tufts (especially adorable on chicks)
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-s * 0.06, -s * 0.33);
  ctx.quadraticCurveTo(-s * 0.12, -s * 0.47, -s * 0.01, -s * 0.44);
  ctx.moveTo(s * 0.02, -s * 0.33);
  ctx.quadraticCurveTo(s * 0.06, -s * 0.48, s * 0.14, -s * 0.4);
  ctx.stroke();

  // Iconic African Grey pale white facial eye patch
  ctx.fillStyle = '#F7F5F0';
  ctx.beginPath();
  ctx.ellipse(s * 0.14, -s * 0.03, s * 0.17, s * 0.12, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Rosy warm blush cheek
  ctx.fillStyle = bird.petTimer > 0 || bird.mood === 'celebrate' ? 'rgba(235, 138, 126, 0.55)' : 'rgba(235, 152, 138, 0.32)';
  ctx.beginPath();
  ctx.ellipse(s * 0.07, s * 0.09, s * 0.085, s * 0.055, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye (happy crescent when petted/celebrating, sleepy droopy when sick, bright round normally)
  const isBlinking = bird.blinkTimer > 0 && bird.blinkTimer < 0.14;
  ctx.strokeStyle = '#3B2F27';
  ctx.fillStyle = '#3B2F27';
  ctx.lineWidth = 2.4;

  if (bird.petTimer > 0 || bird.mood === 'celebrate') {
    // Happy smiling arc eye ^_^
    ctx.beginPath();
    ctx.arc(s * 0.14, -s * 0.02, s * 0.065, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (isBlinking || bird.mood === 'sleep') {
    ctx.beginPath();
    ctx.moveTo(s * 0.08, -s * 0.03);
    ctx.quadraticCurveTo(s * 0.14, s * 0.02, s * 0.2, -s * 0.03);
    ctx.stroke();
  } else if (isSick) {
    // Gentle droopy tired eye (cute, never scary)
    ctx.beginPath();
    ctx.arc(s * 0.14, -s * 0.02, s * 0.062, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(s * 0.16, -s * 0.04, s * 0.02, 0, Math.PI * 2);
    ctx.fill();
    // Soft eyelid
    ctx.fillStyle = '#E8E6E0';
    ctx.beginPath();
    ctx.ellipse(s * 0.14, -s * 0.065, s * 0.08, s * 0.04, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(s * 0.07, -s * 0.06);
    ctx.lineTo(s * 0.21, -s * 0.045);
    ctx.stroke();
  } else {
    // Stage 6+ subtle pale golden iris ring like real African Greys
    if (stage >= 6) {
      ctx.fillStyle = '#ECE2B8';
      ctx.beginPath();
      ctx.arc(s * 0.14, -s * 0.03, s * 0.078, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#332720';
    ctx.beginPath();
    ctx.arc(s * 0.14, -s * 0.03, s * 0.056, 0, Math.PI * 2);
    ctx.fill();
    // Bright catchlight
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(s * 0.165, -s * 0.052, s * 0.022, 0, Math.PI * 2);
    ctx.fill();
  }

  // Curved parrot beak
  ctx.fillStyle = stage <= 1 ? '#7E726A' : '#4E4743';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(s * 0.27, -s * 0.06);
  ctx.quadraticCurveTo(s * 0.48, -s * 0.04, s * 0.42, s * 0.14);
  ctx.quadraticCurveTo(s * 0.34, s * 0.09, s * 0.25, s * 0.09);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gentle glossy highlight on beak
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(s * 0.31, -s * 0.02);
  ctx.quadraticCurveTo(s * 0.38, -s * 0.01, s * 0.39, s * 0.04);
  ctx.stroke();

  // Gentle non-scary mite crust dots on beak only during level 2 sick state
  if (isSick && bird.symptomKey === 'mite') {
    ctx.fillStyle = '#FAF3E4';
    ctx.beginPath();
    ctx.arc(s * 0.31, -s * 0.02, s * 0.032, 0, Math.PI * 2);
    ctx.arc(s * 0.35, s * 0.03, s * 0.026, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft sheen sparkle on adult healthy head
  if (stage >= 8 && !isSick) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.1, -s * 0.18, s * 0.08, s * 0.035, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // end head

  // Undo facing flip for gentle floating symptom icon bubble
  ctx.scale(bird.facing, 1);

  if (isSick && bird.symptomKey) {
    drawGentleSymptomCue(ctx, s * 0.68, -s * 0.72, s * 0.32, time, bird.symptomKey);
  }

  ctx.restore();
}

function isSpriteReady(img: HTMLImageElement | null | undefined): img is HTMLImageElement {
  return Boolean(img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0);
}

export type BirdStripKind = 'idle' | 'walk' | 'eat' | 'fly';

/**
 * Pixel-calibrated sizing and anchor metrics across all 8 sprite sheets (512x512 cells):
 * - Chick stages 0..4 are petite (0.60..0.78) so the fledgling sits naturally against the tent & rug.
 * - stripSizeBoost compensates for exact opaque body area (sqrt(area)) inside each 512px cell:
 *   · Chick: idle=348px -> 0.80, walk=328px -> 0.85, eat=321px -> 0.87, fly=249px -> 1.14
 *   · Adult: idle=326px -> 0.80, walk=270px -> 0.96, eat=276px -> 0.94, fly=213px -> 1.22
 *   resulting in uniform visual body size across static, walking, eating, and flying states.
 */
export function getGreyBabyMetrics(
  baseSize: number,
  growthStage: number,
  stripKind: BirdStripKind = 'idle',
  isChickOverride?: boolean
): {
  isChick: boolean;
  spriteScale: number;
  stripSizeBoost: number;
  drawH: number;
  idleDrawH: number;
} {
  const stage = Math.max(0, Math.min(10, growthStage));
  const isChick = isChickOverride ?? stage <= 4;
  const spriteScale = isChick ? 0.60 + stage * 0.045 : 1.16 + (stage - 5) * 0.062;
  const idleBoost = 0.80;
  const stripSizeBoost =
    stripKind === 'fly'
      ? isChick
        ? 1.14
        : 1.22
      : stripKind === 'eat'
        ? isChick
          ? 0.87
          : 0.94
        : stripKind === 'walk'
          ? isChick
            ? 0.85
            : 0.96
          : idleBoost;

  const idleDrawH = baseSize * 1.48 * spriteScale * idleBoost;
  const drawH = baseSize * 1.48 * spriteScale * stripSizeBoost;
  return {
    isChick,
    spriteScale,
    stripSizeBoost,
    drawH,
    idleDrawH,
  };
}

/**
 * Illustrated sprite renderer for Grey Baby matching the user's reference African Grey Parrot.
 * Uses dedicated 4-frame sprite strips for walking (ground stroll), eating (peck & happy chew),
 * and flying (full wingbeat cycle), while preserving 11 growth stages, soft contact shadow,
 * sleep Zzz, pet blush, and symptom cue bubble during diagnosis.
 */
function drawIllustratedGreyBaby(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  baseSize: number,
  time: number,
  bird: BirdRenderState,
  idleImg: HTMLImageElement,
  isChickSprite: boolean,
  sprites?: GreyBabySprites
): void {
  const stage = Math.max(0, Math.min(10, bird.growthStage));

  // Select stage-appropriate 4-frame strip (baby chick strips for stages 0..4, adult strips for stages 5..10)
  const walkCandidate = isChickSprite ? sprites?.chickWalkStrip : sprites?.walkStrip;
  const eatCandidate = isChickSprite ? sprites?.chickEatStrip : sprites?.eatStrip;
  const flyCandidate = isChickSprite ? sprites?.chickFlyStrip : sprites?.flyStrip;

  let activeStrip: HTMLImageElement | null = null;
  let frameCount = 1;
  let frameIndex = 0;
  let stripKind: BirdStripKind = 'idle';

  if (bird.mood === 'fly' && isSpriteReady(flyCandidate)) {
    activeStrip = flyCandidate;
    frameCount = 4;
    // Baby chick flutters slightly faster & cuter than gliding adult
    const flyFps = isChickSprite ? 9.5 : 8.5;
    frameIndex = Math.floor(bird.animTime * flyFps) % 4;
    stripKind = 'fly';
  } else if ((bird.mood === 'peck' || bird.mood === 'drink') && isSpriteReady(eatCandidate)) {
    activeStrip = eatCandidate;
    frameCount = 4;
    // Natural eating / sipping rhythm: look down -> peck/sip -> swallow -> lift head
    const eatSequence = bird.mood === 'drink' ? [0, 1, 1, 3, 3, 0] : [0, 1, 1, 2, 2, 3];
    frameIndex = eatSequence[Math.floor(bird.animTime * (bird.mood === 'drink' ? 4.4 : 5.2)) % eatSequence.length];
    stripKind = 'eat';
  } else if (bird.mood === 'walk' && isSpriteReady(walkCandidate)) {
    activeStrip = walkCandidate;
    frameCount = 4;
    // Cheerful waddling stride (baby chick takes slightly quicker little steps)
    const walkFps = isChickSprite ? 7.8 : 7.2;
    frameIndex = Math.floor(bird.animTime * walkFps) % 4;
    stripKind = 'walk';
  }

  const drawImg = activeStrip ?? idleImg;
  const srcFrameW = activeStrip ? Math.round(activeStrip.naturalWidth / frameCount) : idleImg.naturalWidth;
  const srcFrameH = activeStrip ? activeStrip.naturalHeight : idleImg.naturalHeight;
  const srcX = activeStrip ? frameIndex * srcFrameW : 0;

  // Pixel-calibrated size normalization so standing, walking, eating, and flying have identical body scale
  const { drawH, idleDrawH } = getGreyBabyMetrics(baseSize, stage, stripKind, isChickSprite);
  const drawW = drawH * (srcFrameW / srcFrameH);

  const isSick = bird.mood === 'sick';
  const isFatty = isSick && bird.symptomKey === 'fatty';
  const isSkinny = isSick && bird.symptomKey === 'pdd';

  const breathRate = isSick && (bird.symptomKey === 'fever' || bird.symptomKey === 'airway') ? 5.0 : 2.3;
  const breath = stripKind === 'fly' ? 0 : Math.sin(time * breathRate) * 0.022;

  // Keep hop gentle when using the dedicated walk strip so feet stay grounded naturally
  const hopY =
    stripKind === 'fly'
      ? Math.sin(bird.animTime * 8.5 * (Math.PI / 2)) * baseSize * 0.035
      : bird.mood === 'walk'
        ? -Math.abs(Math.sin(bird.hopPhase)) * baseSize * (activeStrip ? 0.035 : 0.14)
        : bird.mood === 'celebrate'
          ? -Math.abs(Math.sin(time * 8.5)) * baseSize * 0.22
          : 0;
  const shiverX = bird.wrongShiverTimer > 0 ? Math.sin(time * 42) * 4.5 : 0;

  // Expressive tilt (subtler when frame animation already drives the pose)
  const walkWobble = bird.mood === 'walk' ? Math.sin(bird.hopPhase * 2) * (activeStrip ? 0.022 : 0.055) : 0;
  const peckTilt = bird.mood === 'peck' && !activeStrip ? 0.24 + Math.sin(time * 16) * 0.11 : 0;
  const petSway = bird.petTimer > 0 ? Math.sin(time * 8.5) * 0.065 : 0;
  const celebrateTilt = bird.mood === 'celebrate' ? Math.sin(time * 10) * 0.09 : 0;
  const sickDroop = isSick ? 0.06 : 0;
  const bodyAngle =
    stripKind === 'fly'
      ? bird.flightTilt
      : bird.headTilt * 0.45 +
        walkWobble +
        peckTilt +
        petSway +
        celebrateTilt +
        sickDroop +
        (bird.perchTilt ?? 0);

  // Foot anchor sits at py + baseSize * 0.54 when on the ground
  const footY = py + baseSize * 0.54;
  // Ground shadow stays projected down on the cozy floor when flying high
  const altitudePx = Math.max(0, bird.altitude);

  ctx.save();
  ctx.translate(px + shiverX, footY);

  // Soft floor contact shadow anchored beneath feet (subtle tiny contact shadow on perches/swing)
  const shadowAltitudeFactor = Math.max(0.32, 1 - altitudePx / (baseSize * 4.2));
  const shadowScale = Math.max(0.42, (1 + hopY / (baseSize * 1.4)) * shadowAltitudeFactor);
  const shadowAlpha = bird.onElevatedFixture ? 0.14 : Math.max(0.08, 0.26 * shadowAltitudeFactor);
  const shadowRefW = idleDrawH * (srcFrameW / srcFrameH);
  ctx.fillStyle = `rgba(72, 52, 38, ${shadowAlpha.toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(
    0,
    bird.onElevatedFixture ? 2 : altitudePx,
    shadowRefW * (bird.onElevatedFixture ? 0.2 : stripKind === 'fly' ? 0.30 : 0.34) * shadowScale,
    idleDrawH * (bird.onElevatedFixture ? 0.042 : 0.068) * shadowScale,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Grounded sprites sit at -0.95*idleDrawH with torso centroid at ~0.51..0.53 of cell height -> -0.43*idleDrawH above footY.
  // Aligning the flying pivot to the exact same torso height (-0.43*idleDrawH) guarantees zero vertical/horizontal jump on takeoff & landing!
  const torsoPivotY = isChickSprite ? -idleDrawH * 0.44 : -idleDrawH * 0.42;

  // Radiant golden aura for stage 10 adult or celebrate burst
  const auraY = torsoPivotY;
  if (stage >= 10 || bird.mood === 'celebrate') {
    const halo = ctx.createRadialGradient(0, auraY, idleDrawH * 0.12, 0, auraY, idleDrawH * 0.72);
    halo.addColorStop(0, 'rgba(255, 226, 152, 0.38)');
    halo.addColorStop(1, 'rgba(255, 226, 152, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, auraY, idleDrawH * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }

  // Transform around feet pivot (or matched torso center when flying)
  ctx.save();
  if (stripKind === 'fly') {
    ctx.translate(0, torsoPivotY + hopY);
    ctx.scale(bird.facing, 1);
    ctx.rotate(bodyAngle);
  } else {
    ctx.translate(0, hopY);
    const scaleX = (isFatty ? 1.12 : isSkinny ? 0.88 : 1.0) * (1 + breath);
    const scaleY = (bird.mood === 'sleep' ? 0.94 : 1.0) * (1 - breath * 0.7);
    ctx.scale(bird.facing * scaleX, scaleY);
    ctx.rotate(bodyAngle);
  }

  // Slight soft dim when feeling unwell so healthy recovery visibly brightens the feathers
  if (isSick) {
    ctx.filter = 'saturate(0.86) brightness(0.95)';
  } else if (stage >= 9 || bird.mood === 'celebrate') {
    ctx.filter = 'brightness(1.03) saturate(1.06)';
  }

  if (stripKind === 'fly') {
    // Draw flying cell centered on its measured torso centroid:
    // chick fly torso = (0.43, 0.43), adult fly torso = (0.37, 0.53)
    const flyAnchorX = isChickSprite ? -drawW * 0.43 : -drawW * 0.37;
    const flyAnchorY = isChickSprite ? -drawH * 0.43 : -drawH * 0.53;
    ctx.drawImage(drawImg, srcX, 0, srcFrameW, srcFrameH, flyAnchorX, flyAnchorY, drawW, drawH);
  } else {
    // Draw ground sprite with bottom-center anchored right at the feet pivot (y=486/512 ≈ 0.95)
    ctx.drawImage(drawImg, srcX, 0, srcFrameW, srcFrameH, -drawW * 0.5, -drawH * 0.95, drawW, drawH);
  }
  ctx.filter = 'none';

  // Subtle rosy blush glow near cheek when petted or celebrating (grounded states)
  if ((bird.petTimer > 0 || bird.mood === 'celebrate') && stripKind !== 'fly') {
    const cheekX = isChickSprite ? drawW * 0.16 : drawW * 0.18;
    const cheekY = isChickSprite ? -drawH * 0.61 : -drawH * 0.67;
    const blush = ctx.createRadialGradient(cheekX, cheekY, 2, cheekX, cheekY, drawW * 0.085);
    blush.addColorStop(0, 'rgba(242, 138, 128, 0.52)');
    blush.addColorStop(1, 'rgba(242, 138, 128, 0)');
    ctx.fillStyle = blush;
    ctx.beginPath();
    ctx.arc(cheekX, cheekY, drawW * 0.085, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // end bird sprite transform

  // Gentle floating sleep Zzz at night
  if (bird.mood === 'sleep' && !isSick) {
    ctx.save();
    ctx.font = `700 ${Math.max(12, Math.round(baseSize * 0.17))}px "Nunito", sans-serif`;
    ctx.fillStyle = 'rgba(255, 246, 218, 0.9)';
    ctx.strokeStyle = 'rgba(90, 70, 55, 0.55)';
    ctx.lineWidth = 2.5;
    const zFloat = (time * 14) % 24;
    const zx = bird.facing * drawW * 0.28;
    const zy = -drawH * 0.86 - zFloat;
    ctx.strokeText('z', zx, zy);
    ctx.fillText('z', zx, zy);
    ctx.restore();
  }

  // Gentle non-scary symptom thought bubble during diagnosis (placed clearly off to the side of the head)
  if (isSick && bird.symptomKey) {
    drawGentleSymptomCue(
      ctx,
      bird.facing * drawW * 0.56,
      -drawH * 0.86 + hopY,
      Math.max(20, baseSize * 0.25),
      time,
      bird.symptomKey
    );
  }

  ctx.restore();
}

/**
 * Cute non-scary storybook thought bubble illustrating the current ailment gently
 */
function drawGentleSymptomCue(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  time: number,
  symptomKey: LevelData['symptomKey']
): void {
  const floatY = Math.sin(time * 2.8) * 4;
  ctx.save();
  ctx.translate(x, y + floatY);

  // Soft bubble
  ctx.fillStyle = 'rgba(250, 244, 232, 0.94)';
  ctx.strokeStyle = PALETTE.peach;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Small trailing dots
  ctx.fillStyle = 'rgba(250, 244, 232, 0.94)';
  ctx.beginPath();
  ctx.arc(-r * 0.82, r * 0.74, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute minimal pictograph inside bubble
  ctx.strokeStyle = PALETTE.ink;
  ctx.fillStyle = PALETTE.peach;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';

  switch (symptomKey) {
    case 'crop':
    case 'pdd': {
      // Spiral tummy swirl
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.5; a += 0.25) {
        const rr = (a / (Math.PI * 3.5)) * r * 0.52;
        const sx = Math.cos(a + time * 2) * rr;
        const sy = Math.sin(a + time * 2) * rr;
        if (a === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      break;
    }
    case 'mite':
    case 'pbfd': {
      // Tiny drifting feather
      ctx.fillStyle = '#B7BCC1';
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.45, r * 0.22, -0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'fever':
    case 'airway': {
      // Soft breath puff waves
      ctx.strokeStyle = '#7AA7B8';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.42, i * r * 0.25);
        ctx.quadraticCurveTo(0, i * r * 0.25 - 4, r * 0.42, i * r * 0.25);
        ctx.stroke();
      }
      break;
    }
    case 'mouth':
    case 'kidney': {
      // Water droplet
      ctx.fillStyle = '#8BC7DF';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.48);
      ctx.quadraticCurveTo(r * 0.42, r * 0.1, 0, r * 0.46);
      ctx.quadraticCurveTo(-r * 0.42, r * 0.1, 0, -r * 0.48);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'fatty': {
      // Sunflower seed icon
      ctx.fillStyle = '#8F7B6A';
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.26, r * 0.45, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'pluck': {
      // Soft little rain cloud (mood)
      ctx.fillStyle = '#A8B7C2';
      ctx.beginPath();
      ctx.arc(-r * 0.2, 0, r * 0.24, 0, Math.PI * 2);
      ctx.arc(r * 0.1, -r * 0.08, r * 0.28, 0, Math.PI * 2);
      ctx.arc(r * 0.3, r * 0.04, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

export function drawFoodPellet(ctx: CanvasRenderingContext2D, pellet: FoodPellet, w: number, h: number): void {
  const x = pellet.x * w;
  const y = pellet.y * h;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = pellet.color;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  if (pellet.kind === 'seed') {
    ctx.beginPath();
    ctx.ellipse(0, 0, pellet.size * 1.15, pellet.size * 0.72, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (pellet.kind === 'carrot') {
    ctx.beginPath();
    ctx.arc(0, 0, pellet.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-2, 0, pellet.size * 0.72, 0, Math.PI * 2);
    ctx.arc(2.5, -1, pellet.size * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawParticle(ctx: CanvasRenderingContext2D, p: FloatingParticle): void {
  const alpha = Math.max(0, 1 - p.life / p.maxLife);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  if (p.kind === 'heart') {
    const s = p.size;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s * 1.15, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.55, -s * 1.15, s, -s * 0.35, 0, s * 0.35);
    ctx.fill();
  } else if (p.kind === 'sparkle') {
    const s = p.size;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * s * 0.35, Math.sin(a + Math.PI / 4) * s * 0.35);
    }
    ctx.closePath();
    ctx.fill();
  } else if (p.kind === 'bubble') {
    ctx.strokeStyle = p.color;
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (p.kind === 'leaf' || p.kind === 'feather') {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 'ring') {
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * (1 + (p.life / p.maxLife) * 2.2), 0, Math.PI * 2);
    ctx.stroke();
  } else if (p.kind === 'droplet') {
    const s = p.size;
    ctx.fillStyle = p.color;
    ctx.strokeStyle = 'rgba(72, 118, 138, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.15);
    ctx.bezierCurveTo(s * 0.85, -s * 0.1, s * 0.78, s * 0.85, 0, s * 0.92);
    ctx.bezierCurveTo(-s * 0.78, s * 0.85, -s * 0.85, -s * 0.1, 0, -s * 1.15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.arc(-s * 0.18, s * 0.15, s * 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}


// =============================================================================
// Habitat fixtures now live in a dedicated module:
//   faux branch tree + hidden vine swing + luxury hanging birdcage + perch stand
// Re-exported here so existing imports keep working.
// =============================================================================

export {
  HABITAT_FIXTURES_VISIBLE,
  getSanctuaryFixtureLayout,
  drawSanctuaryTree,
  drawTreeForegroundAccents,
  drawPerchStand,
  drawAerialSwing,
  drawBirdcageBack,
  drawBirdcageFront,
} from './treeHabitat';
export type { SanctuaryFixtureLayout, PropImages, Rect } from './treeHabitat';
