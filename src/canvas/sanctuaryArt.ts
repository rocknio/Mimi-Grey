import { DecorId, LevelData, WeatherMode } from '../types/game';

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
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  alpha = 1
): { drawX: number; drawY: number; drawW: number; drawH: number } {
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const scale = Math.max(w / iw, h / ih);
  const drawW = iw * scale;
  const drawH = ih * scale;
  const drawX = (w - drawW) / 2;
  // Bias slightly toward showing the cozy braided rug & floor nicely on tall screens
  const drawY = (h - drawH) * 0.56;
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
  blendAlpha: number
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

  // Compute arched window bounds relative to the illustrated 3:2 room layout
  const winX = rect.drawX + rect.drawW * 0.275;
  const winY = rect.drawY + rect.drawH * 0.085;
  const winW = rect.drawW * 0.45;
  const winH = rect.drawH * 0.49;

  // Live atmospheric accents clipped to the cottage arched window
  ctx.save();
  drawRoundedRect(ctx, winX, winY, winW, winH, Math.min(winW, winH) * 0.22);
  ctx.clip();

  if (weather === 'rain') {
    // Soft live diagonal rain outside the window panes
    ctx.strokeStyle = 'rgba(232, 244, 252, 0.52)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 46; i++) {
      const rx = winX + ((i * 59 + time * 42) % winW);
      const ry = winY + ((i * 41 + time * 235) % winH);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 7, ry + 20);
      ctx.stroke();
    }
  } else if (weather === 'night') {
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
  } else {
    // Distant tiny birds gently gliding past the sunlit forest window
    const birdCycle = (time * 0.068) % 1;
    const bx = winX - 24 + birdCycle * (winW + 48);
    const by = winY + winH * 0.32 + Math.sin(time * 3.1) * 7;
    const silhouetteColor = weather === 'sunset' ? 'rgba(132, 82, 62, 0.65)' : 'rgba(84, 114, 92, 0.58)';
    drawDistantSilhouetteBird(ctx, bx, by, time, silhouetteColor);
    drawDistantSilhouetteBird(ctx, bx - 20, by + 9, time + 1.3, silhouetteColor);
  }
  ctx.restore();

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
  const growthScale = 0.68 + stage * 0.046;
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
  // Scale grows smoothly across 0..10 (chick 0..4: 0.94..1.17, adult 5..10: 1.18..1.50)
  const spriteScale = isChickSprite ? 0.94 + stage * 0.058 : 1.18 + (stage - 5) * 0.064;

  // Select stage-appropriate 4-frame strip (baby chick strips for stages 0..4, adult strips for stages 5..10)
  const walkCandidate = isChickSprite ? sprites?.chickWalkStrip : sprites?.walkStrip;
  const eatCandidate = isChickSprite ? sprites?.chickEatStrip : sprites?.eatStrip;
  const flyCandidate = isChickSprite ? sprites?.chickFlyStrip : sprites?.flyStrip;

  let activeStrip: HTMLImageElement | null = null;
  let frameCount = 1;
  let frameIndex = 0;
  let stripKind: 'idle' | 'walk' | 'eat' | 'fly' = 'idle';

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

  // Fly frames have wider wingspan inside the 512x512 cell so boost slightly to keep torso scale identical
  const stripSizeBoost =
    stripKind === 'fly'
      ? isChickSprite
        ? 1.18
        : 1.24
      : stripKind === 'eat'
        ? 1.05
        : stripKind === 'walk'
          ? 1.04
          : 1.0;
  const drawH = baseSize * 1.48 * spriteScale * stripSizeBoost;
  const drawW = drawH * (srcFrameW / srcFrameH);

  const isSick = bird.mood === 'sick';
  const isFatty = isSick && bird.symptomKey === 'fatty';
  const isSkinny = isSick && bird.symptomKey === 'pdd';

  const breathRate = isSick && (bird.symptomKey === 'fever' || bird.symptomKey === 'airway') ? 5.0 : 2.3;
  const breath = stripKind === 'fly' ? 0 : Math.sin(time * breathRate) * 0.022;

  // Keep hop gentle when using the dedicated walk strip so feet stay grounded naturally
  const hopY =
    stripKind === 'fly'
      ? Math.sin(bird.animTime * 8.5 * (Math.PI / 2)) * baseSize * 0.05
      : bird.mood === 'walk'
        ? -Math.abs(Math.sin(bird.hopPhase)) * baseSize * (activeStrip ? 0.04 : 0.16)
        : bird.mood === 'celebrate'
          ? -Math.abs(Math.sin(time * 8.5)) * baseSize * 0.25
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
  ctx.fillStyle = `rgba(72, 52, 38, ${shadowAlpha.toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(
    0,
    bird.onElevatedFixture ? 2 : altitudePx,
    drawW * (bird.onElevatedFixture ? 0.2 : stripKind === 'fly' ? 0.27 : 0.34) * shadowScale,
    drawH * (bird.onElevatedFixture ? 0.042 : 0.068) * shadowScale,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Radiant golden aura for stage 10 adult or celebrate burst
  const auraY = stripKind === 'fly' ? -drawH * 0.42 : -drawH * 0.46;
  if (stage >= 10 || bird.mood === 'celebrate') {
    const halo = ctx.createRadialGradient(0, auraY, drawH * 0.12, 0, auraY, drawH * 0.72);
    halo.addColorStop(0, 'rgba(255, 226, 152, 0.38)');
    halo.addColorStop(1, 'rgba(255, 226, 152, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, auraY, drawH * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }

  // Transform around feet pivot (or body center when flying)
  ctx.save();
  if (stripKind === 'fly') {
    // Center rotation around flying torso midpoint (normalized at ~52% height of 512px frame)
    ctx.translate(0, -drawH * 0.45 + hopY);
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
    ctx.drawImage(drawImg, srcX, 0, srcFrameW, srcFrameH, -drawW * 0.42, -drawH * 0.52, drawW, drawH);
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
// Interactive Sanctuary Habitat Fixtures:
// 1) Wooden Perch Stand (站架)
// 2) Aerial Hanging Swing with pendulum physics (空中秋千)
// 3) Cozy Open-Door Birdcage with Food & Water Bowls (鸟笼 + 吃食/喝水)
// =============================================================================

export interface SanctuaryFixtureLayout {
  stand: {
    baseX: number;
    baseY: number;
    perchX: number; // pixel center of T-bar perch
    perchY: number; // pixel top surface of T-bar where bird feet land
    barHalfW: number;
    hitRect: { x: number; y: number; w: number; h: number };
  };
  swing: {
    anchorX: number;
    anchorY: number;
    ropeLen: number;
    barHalfW: number;
    barX: number; // dynamic rotated center X
    barY: number; // dynamic rotated center Y (where bird feet land)
    angle: number;
    hitRadius: number;
  };
  cage: {
    cx: number;
    baseY: number;
    w: number;
    h: number;
    floorY: number; // inner tray floor where bowls & bird sit
    doorCenterX: number;
    doorCenterY: number;
    foodBowlX: number;
    foodBowlY: number;
    waterBowlX: number;
    waterBowlY: number;
    eatStandX: number;
    drinkStandX: number;
    bowlHitRadius: number;
    hitRect: { x: number; y: number; w: number; h: number };
  };
}

/**
 * Compute responsive pixel geometry for the Perch Stand, Aerial Swing, and Birdcage
 * so they integrate harmoniously into the arched window cottage on both desktop (16:9)
 * and narrow mobile (9:16) frames without clipping or crowding the center rug.
 */
export function getSanctuaryFixtureLayout(
  w: number,
  h: number,
  swingAngle: number
): SanctuaryFixtureLayout {
  const unit = Math.min(w, h);
  const isCompact = w < 640;

  // 1. Perch Stand (站架) — left mid-floor beside the braided rug
  const standBaseX = w * (isCompact ? 0.17 : 0.19);
  const standBaseY = h * (isCompact ? 0.77 : 0.79);
  const standH = Math.max(92, Math.min(168, unit * (isCompact ? 0.28 : 0.235)));
  const standBarHalfW = Math.max(38, Math.min(68, unit * 0.088));
  const standPerchY = standBaseY - standH;

  // 2. Aerial Hanging Swing (空中秋千) — centered inside upper arched window
  const swingAnchorX = w * 0.50;
  const swingAnchorY = h * (isCompact ? 0.08 : 0.075);
  const swingRopeLen = Math.max(96, Math.min(188, h * (isCompact ? 0.21 : 0.245)));
  const swingBarHalfW = Math.max(40, Math.min(70, unit * 0.095));
  const swingBarX = swingAnchorX + Math.sin(swingAngle) * swingRopeLen;
  const swingBarY = swingAnchorY + Math.cos(swingAngle) * swingRopeLen;

  // 3. Cozy Open-Door Birdcage (鸟笼) — right side resting on a warm wooden side table
  const cageW = Math.max(118, Math.min(204, unit * (isCompact ? 0.31 : 0.272)));
  const cageH = cageW * 1.24;
  const cageCx = w * (isCompact ? 0.79 : 0.81);
  const cageBaseY = h * (isCompact ? 0.748 : 0.775);
  const cageFloorY = cageBaseY - cageH * 0.105;
  const foodBowlX = cageCx - cageW * 0.23;
  const waterBowlX = cageCx + cageW * 0.23;
  const bowlY = cageFloorY - cageH * 0.015;

  return {
    stand: {
      baseX: standBaseX,
      baseY: standBaseY,
      perchX: standBaseX,
      perchY: standPerchY,
      barHalfW: standBarHalfW,
      hitRect: {
        x: standBaseX - standBarHalfW - 14,
        y: standPerchY - 34,
        w: (standBarHalfW + 14) * 2,
        h: standH + 46,
      },
    },
    swing: {
      anchorX: swingAnchorX,
      anchorY: swingAnchorY,
      ropeLen: swingRopeLen,
      barHalfW: swingBarHalfW,
      barX: swingBarX,
      barY: swingBarY,
      angle: swingAngle,
      hitRadius: Math.max(54, swingBarHalfW * 1.25),
    },
    cage: {
      cx: cageCx,
      baseY: cageBaseY,
      w: cageW,
      h: cageH,
      floorY: cageFloorY,
      doorCenterX: cageCx - cageW * 0.32,
      doorCenterY: cageFloorY - cageH * 0.28,
      foodBowlX,
      foodBowlY: bowlY,
      waterBowlX,
      waterBowlY: bowlY,
      eatStandX: foodBowlX + cageW * 0.13,
      drinkStandX: waterBowlX - cageW * 0.13,
      bowlHitRadius: Math.max(24, cageW * 0.22),
      hitRect: {
        x: cageCx - cageW * 0.56,
        y: cageBaseY - cageH * 1.06,
        w: cageW * 1.12,
        h: cageH * 1.16,
      },
    },
  };
}

/**
 * Draw the permanent natural apple-wood Perch Stand (站架) with a woven rope wrap,
 * small wooden climbing rung, and warm storybook outlines.
 */
export function drawPerchStand(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['stand'],
  highlight = false
): void {
  const { baseX, baseY, perchY, barHalfW } = layout;
  const poleH = baseY - perchY;
  const ink = PALETTE.ink;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Soft floor contact shadow beneath circular wooden base
  ctx.fillStyle = 'rgba(78, 56, 38, 0.24)';
  ctx.beginPath();
  ctx.ellipse(baseX, baseY + 5, barHalfW * 0.92, barHalfW * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gentle interactive highlight ring when active/hovered
  if (highlight) {
    ctx.strokeStyle = 'rgba(233, 186, 99, 0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(baseX, perchY, barHalfW * 1.05, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Thick round wooden base platter
  const baseGrad = ctx.createLinearGradient(baseX - barHalfW, baseY - 12, baseX + barHalfW, baseY + 12);
  baseGrad.addColorStop(0, '#E3C296');
  baseGrad.addColorStop(0.55, '#CFA36E');
  baseGrad.addColorStop(1, '#AE7E4B');
  ctx.fillStyle = baseGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(baseX, baseY - 2, barHalfW * 0.78, barHalfW * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Base top inner ring detail
  ctx.strokeStyle = 'rgba(255, 245, 224, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(baseX, baseY - 4, barHalfW * 0.62, barHalfW * 0.13, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  // Vertical natural apple-wood trunk pole
  const poleW = Math.max(9, barHalfW * 0.21);
  const poleGrad = ctx.createLinearGradient(baseX - poleW / 2, 0, baseX + poleW / 2, 0);
  poleGrad.addColorStop(0, '#9A7045');
  poleGrad.addColorStop(0.45, '#D4AC79');
  poleGrad.addColorStop(1, '#8C623B');
  ctx.fillStyle = poleGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.1;
  drawRoundedRect(ctx, baseX - poleW / 2, perchY + 4, poleW, poleH - 6, poleW * 0.4);
  ctx.fill();
  ctx.stroke();

  // Small diagonal side twig with two tiny fresh leaves for Feather Land charm
  const twigY = baseY - poleH * 0.42;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(baseX + poleW * 0.3, twigY);
  ctx.quadraticCurveTo(baseX + barHalfW * 0.48, twigY - 8, baseX + barHalfW * 0.66, twigY - 20);
  ctx.stroke();
  ctx.strokeStyle = '#B88959';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Two cute sage leaves on the side twig
  ctx.fillStyle = '#89B483';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(baseX + barHalfW * 0.72, twigY - 24, 8, 4.5, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#A8CE9D';
  ctx.beginPath();
  ctx.ellipse(baseX + barHalfW * 0.56, twigY - 19, 6.5, 3.8, -1.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Little hanging wooden chewing toy charm under left side of T-bar
  const charmX = baseX - barHalfW * 0.68;
  ctx.strokeStyle = '#B59B76';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(charmX, perchY + 7);
  ctx.lineTo(charmX, perchY + 26);
  ctx.stroke();
  const beadColors = ['#E9BA63', '#E59472', '#7FA97B'];
  beadColors.forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(charmX, perchY + 14 + idx * 7, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Main horizontal T-bar perch (slightly organic natural wood cylinder)
  const barH = Math.max(10, barHalfW * 0.22);
  const barGrad = ctx.createLinearGradient(0, perchY - barH * 0.4, 0, perchY + barH * 0.7);
  barGrad.addColorStop(0, '#E9CAA0');
  barGrad.addColorStop(0.55, '#C89B67');
  barGrad.addColorStop(1, '#986C42');
  ctx.fillStyle = barGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  drawRoundedRect(ctx, baseX - barHalfW, perchY - barH * 0.35, barHalfW * 2, barH, barH * 0.5);
  ctx.fill();
  ctx.stroke();

  // Woven sisal rope grip wrapping the center joint
  ctx.strokeStyle = '#E8DAC1';
  ctx.lineWidth = 2.2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(baseX + i * 4.2, perchY - barH * 0.35);
    ctx.lineTo(baseX + i * 4.2 - 2, perchY + barH * 0.62);
    ctx.stroke();
  }

  // Top warm specular sheen on perch bar
  ctx.strokeStyle = 'rgba(255, 250, 236, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(baseX - barHalfW * 0.84, perchY - barH * 0.14);
  ctx.lineTo(baseX + barHalfW * 0.84, perchY - barH * 0.14);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw the Aerial Hanging Swing (空中秋千) suspended from the arched window top.
 * Uses real pendulum angle so both ropes, colorful wooden beads, and the perch bar swing together.
 */
export function drawAerialSwing(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['swing'],
  highlight = false
): void {
  const { anchorX, anchorY, ropeLen, barHalfW, angle } = layout;
  const ink = PALETTE.ink;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Brass ceiling/window hook ring at anchor
  ctx.fillStyle = '#E6B95E';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(anchorX, anchorY, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rotate the entire pendulum assembly cleanly around the anchor
  ctx.translate(anchorX, anchorY);
  ctx.rotate(-angle);

  const ropeTopSpread = barHalfW * 0.22;
  const ropeBotSpread = barHalfW * 0.84;

  // Soft highlight halo when hovering / calling bird to swing
  if (highlight) {
    ctx.strokeStyle = 'rgba(233, 186, 99, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, ropeLen, barHalfW * 1.08, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Two braided natural hemp ropes
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(-ropeTopSpread, 4);
  ctx.lineTo(-ropeBotSpread, ropeLen);
  ctx.moveTo(ropeTopSpread, 4);
  ctx.lineTo(ropeBotSpread, ropeLen);
  ctx.stroke();

  ctx.strokeStyle = '#DFC9A4';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Cute pastel wooden beads along both swing ropes
  const beads = [
    { t: 0.36, color: '#E9BA63', r: 4.5 },
    { t: 0.56, color: '#7FA97B', r: 5 },
    { t: 0.76, color: '#E59472', r: 4.6 },
  ];
  beads.forEach((bead) => {
    const lx = -ropeTopSpread + (-ropeBotSpread + ropeTopSpread) * bead.t;
    const rx = ropeTopSpread + (ropeBotSpread - ropeTopSpread) * bead.t;
    const by = 4 + (ropeLen - 4) * bead.t;
    ctx.fillStyle = bead.color;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(lx, by, bead.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, by, bead.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Top decorative arched wood spreader bar near the hook
  ctx.fillStyle = '#D3A974';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, -ropeTopSpread - 6, 3, (ropeTopSpread + 6) * 2, 7, 3.5);
  ctx.fill();
  ctx.stroke();

  // Main wooden swing perch bar (bird feet land at y = ropeLen)
  const barH = Math.max(10, barHalfW * 0.22);
  const barGrad = ctx.createLinearGradient(0, ropeLen - 3, 0, ropeLen + barH);
  barGrad.addColorStop(0, '#EED2A9');
  barGrad.addColorStop(0.55, '#CA9D69');
  barGrad.addColorStop(1, '#986C42');
  ctx.fillStyle = barGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  drawRoundedRect(ctx, -barHalfW, ropeLen - 2, barHalfW * 2, barH, barH * 0.5);
  ctx.fill();
  ctx.stroke();

  // Tiny brass bell dangling underneath center of the swing bar
  const bellY = ropeLen + barH + 2;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, ropeLen + barH - 2);
  ctx.lineTo(0, bellY + 4);
  ctx.stroke();
  ctx.fillStyle = '#F2CA69';
  ctx.beginPath();
  ctx.arc(0, bellY + 8, 5, Math.PI, 0);
  ctx.lineTo(6, bellY + 12);
  ctx.lineTo(-6, bellY + 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw the BACK layer of the cozy Open-Door Birdcage (鸟笼后层 + 内部食盆/水碗),
 * rendered BEFORE the bird so when Grey Baby enters the cage it naturally sits inside.
 */
export function drawBirdcageBack(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['cage'],
  foodLevel: number,
  waterLevel: number,
  time: number
): void {
  const { cx, baseY, w: cw, h: ch, floorY, foodBowlX, foodBowlY, waterBowlX, waterBowlY } = layout;
  const ink = PALETTE.ink;
  const left = cx - cw / 2;
  const top = baseY - ch;
  const domeR = cw / 2;
  const domeCy = top + domeR;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Soft shadow on floor beneath the wooden cage table/base
  ctx.fillStyle = 'rgba(72, 52, 36, 0.24)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + ch * 0.14, cw * 0.58, cw * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Short sturdy wooden table legs supporting the birdcage
  ctx.fillStyle = '#B88958';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  const legW = Math.max(8, cw * 0.075);
  const legH = ch * 0.14;
  drawRoundedRect(ctx, left + cw * 0.12, baseY - 2, legW, legH, 3);
  ctx.fill();
  ctx.stroke();
  drawRoundedRect(ctx, left + cw * 0.88 - legW, baseY - 2, legW, legH, 3);
  ctx.fill();
  ctx.stroke();

  // Warm translucent cream interior glow behind the cage bars so the silhouette reads cleanly
  ctx.fillStyle = 'rgba(255, 249, 236, 0.28)';
  ctx.beginPath();
  ctx.arc(cx, domeCy, domeR, Math.PI, 0);
  ctx.lineTo(left + cw, floorY + 8);
  ctx.lineTo(left, floorY + 8);
  ctx.closePath();
  ctx.fill();

  // Back wire bars (softer, slightly recessed opacity for authentic 3D cage depth)
  ctx.strokeStyle = 'rgba(138, 108, 72, 0.42)';
  ctx.lineWidth = 1.6;
  const backBarFractions = [-0.72, -0.44, -0.16, 0.16, 0.44, 0.72];
  backBarFractions.forEach((frac) => {
    const bx = cx + frac * (cw * 0.48);
    const domeTopY = domeCy - Math.sqrt(Math.max(0, domeR * domeR - (bx - cx) * (bx - cx)));
    ctx.beginPath();
    ctx.moveTo(bx, domeTopY + 3);
    ctx.lineTo(bx, floorY);
    ctx.stroke();
  });

  // Back horizontal brass ring
  ctx.strokeStyle = 'rgba(155, 118, 74, 0.48)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(left + 4, domeCy + 4);
  ctx.lineTo(left + cw - 4, domeCy + 4);
  ctx.stroke();

  // Small interior rest perch bar inside upper-back of cage
  const innerPerchY = floorY - ch * 0.44;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(left + cw * 0.14, innerPerchY);
  ctx.lineTo(left + cw * 0.86, innerPerchY);
  ctx.stroke();
  ctx.strokeStyle = '#CFA36E';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Warm wooden tray floor inside cage
  const trayH = baseY - floorY + 6;
  const trayGrad = ctx.createLinearGradient(left, floorY, left, baseY + 6);
  trayGrad.addColorStop(0, '#E8CA9F');
  trayGrad.addColorStop(0.55, '#CFA06A');
  trayGrad.addColorStop(1, '#A47545');
  ctx.fillStyle = trayGrad;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  drawRoundedRect(ctx, left - 6, floorY - 3, cw + 12, trayH, 8);
  ctx.fill();
  ctx.stroke();

  // --- Interior Food Bowl (食盆 — left side inside cage) ---
  const bowlRx = Math.max(15, cw * 0.145);
  const bowlRy = bowlRx * 0.56;
  const foodRatio = Math.max(0, Math.min(1, foodLevel / 100));

  // Bowl ceramic body
  ctx.fillStyle = '#FAF3E4';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(foodBowlX - bowlRx, foodBowlY - bowlRy * 0.5);
  ctx.quadraticCurveTo(foodBowlX - bowlRx * 0.88, foodBowlY + bowlRy * 1.15, foodBowlX, foodBowlY + bowlRy * 1.15);
  ctx.quadraticCurveTo(foodBowlX + bowlRx * 0.88, foodBowlY + bowlRy * 1.15, foodBowlX + bowlRx, foodBowlY - bowlRy * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm sage decorative stripe on food bowl
  ctx.strokeStyle = PALETTE.sage;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(foodBowlX - bowlRx * 0.72, foodBowlY + bowlRy * 0.35);
  ctx.quadraticCurveTo(foodBowlX, foodBowlY + bowlRy * 0.65, foodBowlX + bowlRx * 0.72, foodBowlY + bowlRy * 0.35);
  ctx.stroke();

  // Bowl rim interior
  ctx.fillStyle = '#E5D5BC';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(foodBowlX, foodBowlY - bowlRy * 0.45, bowlRx, bowlRy * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dynamic grain/seed mound proportional to foodLevel
  if (foodRatio > 0.04) {
    const moundH = bowlRy * (0.28 + foodRatio * 0.88);
    ctx.fillStyle = '#E6B75F';
    ctx.strokeStyle = '#9D7434';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(foodBowlX - bowlRx * 0.82, foodBowlY - bowlRy * 0.35);
    ctx.quadraticCurveTo(foodBowlX, foodBowlY - bowlRy * 0.45 - moundH, foodBowlX + bowlRx * 0.82, foodBowlY - bowlRy * 0.35);
    ctx.quadraticCurveTo(foodBowlX, foodBowlY - bowlRy * 0.02, foodBowlX - bowlRx * 0.82, foodBowlY - bowlRy * 0.35);
    ctx.fill();
    ctx.stroke();

    // Cute colorful grain & veggie flecks on top
    const speckCount = Math.max(2, Math.round(foodRatio * 7));
    const speckColors = ['#F7DE98', '#EE965B', '#7FA97B', '#D49E48'];
    for (let i = 0; i < speckCount; i++) {
      const frac = speckCount === 1 ? 0 : (i / (speckCount - 1) - 0.5) * 1.2;
      const sx = foodBowlX + frac * bowlRx * 0.9;
      const sy = foodBowlY - bowlRy * 0.42 - (1 - Math.abs(frac) * 0.7) * moundH * 0.55;
      ctx.fillStyle = speckColors[i % speckColors.length];
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- Interior Water Bowl (水碗 — right side inside cage) ---
  const waterRatio = Math.max(0, Math.min(1, waterLevel / 100));

  ctx.fillStyle = '#FAF3E4';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(waterBowlX - bowlRx, waterBowlY - bowlRy * 0.5);
  ctx.quadraticCurveTo(waterBowlX - bowlRx * 0.88, waterBowlY + bowlRy * 1.15, waterBowlX, waterBowlY + bowlRy * 1.15);
  ctx.quadraticCurveTo(waterBowlX + bowlRx * 0.88, waterBowlY + bowlRy * 1.15, waterBowlX + bowlRx, waterBowlY - bowlRy * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sky-blue decorative wave stripe on water bowl
  ctx.strokeStyle = '#73B9D4';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(waterBowlX - bowlRx * 0.72, waterBowlY + bowlRy * 0.35);
  ctx.quadraticCurveTo(waterBowlX, waterBowlY + bowlRy * 0.65, waterBowlX + bowlRx * 0.72, waterBowlY + bowlRy * 0.35);
  ctx.stroke();

  // Water bowl rim interior
  ctx.fillStyle = '#D9E5E8';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(waterBowlX, waterBowlY - bowlRy * 0.45, bowlRx, bowlRy * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dynamic shimmering clean water fill proportional to waterLevel
  if (waterRatio > 0.04) {
    const waterScale = 0.45 + waterRatio * 0.44;
    const ripple = Math.sin(time * 3.4) * 1.2;
    ctx.fillStyle = '#8FD0E6';
    ctx.beginPath();
    ctx.ellipse(
      waterBowlX,
      waterBowlY - bowlRy * (0.34 + waterRatio * 0.16),
      bowlRx * waterScale,
      bowlRy * 0.42 * waterScale,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    // Shimmer highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(
      waterBowlX - bowlRx * 0.18 + ripple * 0.4,
      waterBowlY - bowlRy * (0.38 + waterRatio * 0.16),
      bowlRx * waterScale * 0.36,
      bowlRy * 0.12,
      -0.1,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draw the FRONT layer of the Open-Door Birdcage (前层栏杆、敞开的温馨小门、顶环与底部微缩食量/水量指示),
 * rendered AFTER the bird when the bird is inside the cage, creating real depth.
 */
export function drawBirdcageFront(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['cage'],
  foodLevel: number,
  waterLevel: number,
  time: number,
  highlight = false
): void {
  const { cx, baseY, w: cw, h: ch, floorY } = layout;
  const ink = PALETTE.ink;
  const left = cx - cw / 2;
  const top = baseY - ch;
  const domeR = cw / 2;
  const domeCy = top + domeR;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Top hanging finial ring
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.arc(cx, top - 8, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#E5B85B';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Front vertical bars — leave a wide arched open doorway in the lower-left/center so bird & bowls stay super clear
  const doorLeft = cx - cw * 0.32;
  const doorRight = cx + cw * 0.16;
  const doorTop = floorY - ch * 0.5;

  const frontBarFractions = [-0.88, -0.58, -0.28, 0.0, 0.28, 0.58, 0.88];
  frontBarFractions.forEach((frac) => {
    const bx = cx + frac * (cw * 0.48);
    const domeTopY = domeCy - Math.sqrt(Math.max(0, domeR * domeR - (bx - cx) * (bx - cx)));
    const insideDoor = bx > doorLeft + 3 && bx < doorRight - 3;

    ctx.strokeStyle = '#8F6A42';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(bx, domeTopY + 1);
    ctx.lineTo(bx, insideDoor ? doorTop : floorY - 2);
    ctx.stroke();
  });

  // Outer arched dome frame & side pillars (warm antique brass with brown ink outline)
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.2;
  ctx.beginPath();
  ctx.moveTo(left, floorY - 2);
  ctx.lineTo(left, domeCy);
  ctx.arc(cx, domeCy, domeR, Math.PI, 0);
  ctx.lineTo(left + cw, floorY - 2);
  ctx.stroke();

  ctx.strokeStyle = '#DDB061';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Horizontal mid-arch brass band
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(left, domeCy);
  ctx.lineTo(left + cw, domeCy);
  ctx.stroke();
  ctx.strokeStyle = '#E3B96A';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Open doorway arched frame
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(doorLeft, floorY - 2);
  ctx.lineTo(doorLeft, doorTop + 10);
  ctx.quadraticCurveTo((doorLeft + doorRight) / 2, doorTop - 8, doorRight, doorTop + 10);
  ctx.lineTo(doorRight, floorY - 2);
  ctx.stroke();
  ctx.strokeStyle = '#E6BE70';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Swung-open little cage door panel on the left hinge (inviting open entrance!)
  const openDoorW = (doorRight - doorLeft) * 0.54;
  ctx.fillStyle = 'rgba(255, 248, 232, 0.22)';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(doorLeft, floorY - 4);
  ctx.lineTo(doorLeft - openDoorW, floorY + 2);
  ctx.lineTo(doorLeft - openDoorW, doorTop + 10);
  ctx.lineTo(doorLeft, doorTop + 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Door vertical mini-wire
  ctx.strokeStyle = '#9D774B';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(doorLeft - openDoorW * 0.5, doorTop + 9);
  ctx.lineTo(doorLeft - openDoorW * 0.5, floorY - 1);
  ctx.stroke();

  // Soft golden outline when highlighted
  if (highlight) {
    ctx.strokeStyle = 'rgba(233, 186, 99, 0.78)';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, left - 8, top - 6, cw + 16, ch + 14, 18);
    ctx.stroke();
  }

  // Compact storybook status badges directly beneath the cage base: Food % & Water %
  const pillY = baseY + ch * 0.065;
  const pillW = Math.max(54, cw * 0.44);
  const pillH = 18;
  const drawMiniMeter = (
    x: number,
    ratio: number,
    fillColor: string,
    iconKind: 'food' | 'water'
  ) => {
    const low = ratio <= 0.25;
    const pulse = low ? 0.85 + Math.sin(time * 5.2) * 0.15 : 1;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.fillStyle = low ? '#FFF1E8' : 'rgba(250, 244, 232, 0.94)';
    ctx.strokeStyle = low ? PALETTE.peach : ink;
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, x - pillW / 2, pillY, pillW, pillH, 9);
    ctx.fill();
    ctx.stroke();

    // Mini icon dot
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    if (iconKind === 'food') {
      ctx.arc(x - pillW / 2 + 8.5, pillY + pillH / 2, 3.6, 0, Math.PI * 2);
    } else {
      ctx.moveTo(x - pillW / 2 + 8.5, pillY + 4.5);
      ctx.bezierCurveTo(x - pillW / 2 + 12.2, pillY + 9, x - pillW / 2 + 11.8, pillY + 13.5, x - pillW / 2 + 8.5, pillY + 13.5);
      ctx.bezierCurveTo(x - pillW / 2 + 5.2, pillY + 13.5, x - pillW / 2 + 4.8, pillY + 9, x - pillW / 2 + 8.5, pillY + 4.5);
    }
    ctx.fill();

    // Bar track
    const barX = x - pillW / 2 + 16;
    const barW = pillW - 22;
    const barY = pillY + 6;
    const barH = 6;
    ctx.fillStyle = '#E4D8C3';
    drawRoundedRect(ctx, barX, barY, barW, barH, 3);
    ctx.fill();
    if (ratio > 0.01) {
      ctx.fillStyle = low ? PALETTE.peach : fillColor;
      drawRoundedRect(ctx, barX, barY, Math.max(4, barW * ratio), barH, 3);
      ctx.fill();
    }
    ctx.restore();
  };

  drawMiniMeter(cx - cw * 0.25, Math.max(0, Math.min(1, foodLevel / 100)), '#E6B24E', 'food');
  drawMiniMeter(cx + cw * 0.25, Math.max(0, Math.min(1, waterLevel / 100)), '#64B5D4', 'water');

  ctx.restore();
}

