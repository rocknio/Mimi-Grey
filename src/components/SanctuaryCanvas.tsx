import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { DECOR_LIST } from '../data/levels';
import { DecorId, LevelData, SceneThemeMode, ToolMode, WeatherMode } from '../types/game';
import {
  BirdRenderState,
  drawAerialSwing,
  drawBirdcageBack,
  drawBirdcageFront,
  drawDecorItem,
  drawFoodPellet,
  drawGreyBaby,
  drawIllustratedSanctuaryBackdrop,
  drawParticle,
  drawPerchStand,
  drawSanctuaryBackground,
  drawSanctuaryTree,
  drawTreeForegroundAccents,
  PropImages,
  FloatingParticle,
  FoodPellet,
  getGreyBabyMetrics,
  getSanctuaryFixtureLayout,
  getSceneGroundZone,
  GreyBabySprites,
  HABITAT_FIXTURES_VISIBLE,
  PALETTE,
  SceneGroundZone,
} from '../canvas/sanctuaryArt';

const SCENE_IMAGE_PATHS: Record<
  SceneThemeMode,
  {
    landscape: Record<WeatherMode, string>;
    portrait: Record<WeatherMode, string>;
  }
> = {
  cottage: {
    landscape: {
      morning: './assets/scene-morning.png',
      afternoon: './assets/scene-afternoon.png',
      rain: './assets/scene-rain.png',
      sunset: './assets/scene-sunset.png',
      night: './assets/scene-night.png',
    },
    portrait: {
      morning: './assets/scene-morning-portrait.png',
      afternoon: './assets/scene-afternoon-portrait.png',
      rain: './assets/scene-rain-portrait.png',
      sunset: './assets/scene-sunset-portrait.png',
      night: './assets/scene-night-portrait.png',
    },
  },
  forest: {
    landscape: {
      morning: './assets/scene-forest-morning.png',
      afternoon: './assets/scene-forest-afternoon.png',
      rain: './assets/scene-forest-rain.png',
      sunset: './assets/scene-forest-sunset.png',
      night: './assets/scene-forest-night.png',
    },
    portrait: {
      morning: './assets/scene-forest-morning-portrait.png',
      afternoon: './assets/scene-forest-afternoon-portrait.png',
      rain: './assets/scene-forest-rain-portrait.png',
      sunset: './assets/scene-forest-sunset-portrait.png',
      night: './assets/scene-forest-night-portrait.png',
    },
  },
};

const BIRD_SPRITE_PATHS = {
  chick: './assets/greybaby-chick.png',
  adult: './assets/greybaby-adult.png',
  chickWalkStrip: './assets/greybaby-chick-walk-strip.png',
  chickEatStrip: './assets/greybaby-chick-eat-strip.png',
  chickFlyStrip: './assets/greybaby-chick-fly-strip.png',
  walkStrip: './assets/greybaby-walk-strip.png',
  eatStrip: './assets/greybaby-eat-strip.png',
  flyStrip: './assets/greybaby-fly-strip.png',
} as const;

/** Decor props temporarily retired from the room. */
const HIDDEN_DECOR_IDS: DecorId[] = ['lamp'];

const PROP_IMAGE_PATHS = {
  trunk: './assets/tree-trunk.png',
  bough: './assets/tree-bough.png',
  cage: './assets/birdcage.png',
  stand: './assets/perch-stand.png',
  swing: './assets/vine-swing.png',
} as const;

export type BirdActivityZone =
  | 'floor'
  | 'air'
  | 'flying_to_stand'
  | 'on_stand'
  | 'flying_to_swing'
  | 'on_swing'
  | 'flying_to_cage_eat'
  | 'in_cage_eat'
  | 'flying_to_cage_drink'
  | 'in_cage_drink';

export interface BirdDebugSnapshot {
  mood: BirdRenderState['mood'];
  activity: BirdActivityZone;
  x: number;
  y: number;
  footY: number;
  altitude: number;
  facing: 1 | -1;
  pellets: number;
  swingAngle: number;
  groundZone?: {
    minX: number;
    maxX: number;
    minFootY: number;
    maxFootY: number;
  };
}

export interface SanctuaryCanvasHandle {
  triggerHealBurst: (effect: LevelData['healEffect']) => void;
  triggerWrongShiver: () => void;
  triggerFlightTour: (targetX?: number, targetY?: number) => void;
  sendToStand: () => void;
  sendToSwing: () => void;
  sendToCage: (action?: 'eat' | 'drink') => void;
  spawnRefillEffect: (kind: 'food' | 'water') => void;
  getBirdState: () => BirdDebugSnapshot;
  capturePostcardDataUrl: () => string | null;
}

interface SanctuaryCanvasProps {
  weather: WeatherMode;
  sceneTheme?: SceneThemeMode;
  growthStage: number;
  toolMode: ToolMode;
  enabledDecor: DecorId[];
  decorPositions: Partial<Record<DecorId, { x: number; y: number }>>;
  activeLevel: LevelData | null;
  levelOutcome: 'choosing' | 'correct' | 'wrong';
  cageFood: number;
  cageWater: number;
  hideBird?: boolean;
  onPetBird: () => void;
  onFeedBird: () => void;
  onBirdFly?: () => void;
  onBirdPerchStand?: () => void;
  onBirdSwing?: () => void;
  onCageEat?: () => void;
  onCageDrink?: () => void;
  onRefillCageFood?: () => void;
  onRefillCageWater?: () => void;
  onNotify?: (msg: string) => void;
  onMoveDecor: (id: DecorId, pos: { x: number; y: number }) => void;
}

export const SanctuaryCanvas = React.forwardRef<SanctuaryCanvasHandle, SanctuaryCanvasProps>(
  (
    {
      weather,
      sceneTheme = 'forest',
      growthStage,
      toolMode,
      enabledDecor,
      decorPositions,
      activeLevel,
      levelOutcome,
      cageFood,
      cageWater,
      hideBird = false,
      onPetBird,
      onFeedBird,
      onBirdFly,
      onBirdPerchStand,
      onBirdSwing,
      onCageEat,
      onCageDrink,
      onRefillCageFood,
      onRefillCageWater,
      onNotify,
      onMoveDecor,
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const propsRef = useRef({
      weather,
      sceneTheme,
      growthStage,
      toolMode,
      enabledDecor,
      decorPositions,
      activeLevel,
      levelOutcome,
      cageFood,
      cageWater,
      hideBird,
      onPetBird,
      onFeedBird,
      onBirdFly,
      onBirdPerchStand,
      onBirdSwing,
      onCageEat,
      onCageDrink,
      onRefillCageFood,
      onRefillCageWater,
      onNotify,
      onMoveDecor,
    });
    propsRef.current = {
      weather,
      sceneTheme,
      growthStage,
      toolMode,
      enabledDecor,
      decorPositions,
      activeLevel,
      levelOutcome,
      cageFood,
      cageWater,
      hideBird,
      onPetBird,
      onFeedBird,
      onBirdFly,
      onBirdPerchStand,
      onBirdSwing,
      onCageEat,
      onCageDrink,
      onRefillCageFood,
      onRefillCageWater,
      onNotify,
      onMoveDecor,
    };

    const birdRef = useRef<BirdRenderState>({
      x: 0.5,
      y: 0.79,
      facing: 1,
      growthStage,
      mood: 'idle',
      symptomKey: null,
      petTimer: 0,
      hopPhase: 0,
      animTime: 0,
      altitude: 0,
      flightTilt: 0,
      perchTilt: 0,
      onElevatedFixture: false,
      blinkTimer: 2.2,
      headTilt: 0,
      celebrateTimer: 0,
      wrongShiverTimer: 0,
    });

    const targetPosRef = useRef<{
      x: number;
      y: number;
      waitTimer: number;
      activity: BirdActivityZone;
      isLanding: boolean;
      airHopsLeft: number;
      roamCountSinceFlight: number;
      flightPath: { x: number; y: number }[];
      flightWobblePhase: number;
      prevHeading: number;
      actionElapsed: number;
      cageActionTick: number;
      initializedSceneKey: string;
    }>({
      x: 0.48,
      y: 0.78,
      waitTimer: 1.8,
      activity: 'floor',
      isLanding: false,
      airHopsLeft: 0,
      roamCountSinceFlight: 0,
      actionElapsed: 0,
      cageActionTick: 0,
      flightPath: [],
      flightWobblePhase: 0,
      prevHeading: Number.NaN,
      initializedSceneKey: '',
    });

    // Smooth pendulum state for the aerial hanging swing
    const swingPhysicsRef = useRef({
      angle: 0.04,
      vel: 0,
    });

    const fixtureHighlightRef = useRef<{ kind: 'stand' | 'swing' | 'cage' | null; timer: number }>({
      kind: null,
      timer: 0,
    });

    const eatStartRef = useRef<{ pelletId: number; startedAt: number } | null>(null);
    const flapSfxCooldownRef = useRef(0);
    const pelletsRef = useRef<FoodPellet[]>([]);
    const particlesRef = useRef<FloatingParticle[]>([]);
    const nextPelletId = useRef(1);
    const draggingDecorRef = useRef<DecorId | null>(null);
    const sceneImagesRef = useRef<
      Partial<Record<SceneThemeMode, {
        landscape: Partial<Record<WeatherMode, HTMLImageElement>>;
        portrait: Partial<Record<WeatherMode, HTMLImageElement>>;
      }>>
    >({});
    const birdSpritesRef = useRef<GreyBabySprites>({});
    const propImagesRef = useRef<PropImages>({});
    const weatherFadeRef = useRef<{
      current: WeatherMode;
      prev: WeatherMode;
      theme: SceneThemeMode;
      isPortrait: boolean;
      alpha: number;
    }>({
      current: weather,
      prev: weather,
      theme: sceneTheme,
      isPortrait: false,
      alpha: 1,
    });

    // Preload both Cottage and Feather Land Forest illustrated scenes (both landscape and portrait versions)
    useEffect(() => {
      (Object.keys(SCENE_IMAGE_PATHS) as SceneThemeMode[]).forEach((theme) => {
        if (!sceneImagesRef.current[theme]) {
          sceneImagesRef.current[theme] = { landscape: {}, portrait: {} };
        }
        (['landscape', 'portrait'] as const).forEach((orient) => {
          (Object.keys(SCENE_IMAGE_PATHS[theme][orient]) as WeatherMode[]).forEach((mode) => {
            if (sceneImagesRef.current[theme]![orient][mode]) return;
            const img = new Image();
            img.decoding = 'async';
            img.src = SCENE_IMAGE_PATHS[theme][orient][mode];
            sceneImagesRef.current[theme]![orient][mode] = img;
          });
        });
      });
      (Object.keys(BIRD_SPRITE_PATHS) as (keyof typeof BIRD_SPRITE_PATHS)[]).forEach((key) => {
        if (birdSpritesRef.current[key]) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = BIRD_SPRITE_PATHS[key];
        birdSpritesRef.current[key] = img;
      });
      (Object.keys(PROP_IMAGE_PATHS) as (keyof typeof PROP_IMAGE_PATHS)[]).forEach((key) => {
        if (propImagesRef.current[key]) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = PROP_IMAGE_PATHS[key];
        propImagesRef.current[key] = img;
      });
    }, []);

    const spawnParticles = (
      x: number,
      y: number,
      count: number,
      kind: FloatingParticle['kind'],
      colors: string[],
      spread = 70
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 28 + Math.random() * spread;
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 28,
          y: y + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          life: 0,
          maxLife: 0.9 + Math.random() * 0.9,
          size: 5 + Math.random() * 6,
          kind,
          color: colors[i % colors.length],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 2.5,
        });
      }
    };

    const getCanvasDims = () => {
      const canvas = canvasRef.current;
      const w = canvas?.clientWidth || window.innerWidth;
      const h = canvas?.clientHeight || window.innerHeight;
      return { w, h, unit: Math.min(w, h) };
    };

    /**
     * Convert a pixel foot landing position (footPxX, footPxY) into normalized bird anchor (x, y).
     * drawIllustratedGreyBaby draws the bird's feet at py + birdSize * 0.54.
     */
    const footPxToBirdNorm = (footPxX: number, footPxY: number, w: number, h: number, scaleFactor = 1) => {
      const birdSize = Math.max(66, Math.min(118, Math.min(w, h) * 0.155)) * scaleFactor;
      return {
        x: Math.max(0.08, Math.min(0.92, footPxX / Math.max(1, w))),
        y: Math.max(0.08, Math.min(0.92, (footPxY - birdSize * 0.54) / Math.max(1, h))),
      };
    };

    const clampNorm = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

    const resolveActiveGroundZone = (w: number, h: number): SceneGroundZone => {
      const curTheme = propsRef.current.sceneTheme ?? 'forest';
      const curWeather = propsRef.current.weather;
      const orient = h > w ? 'portrait' : 'landscape';
      const activeImg = sceneImagesRef.current[curTheme]?.[orient]?.[curWeather] ?? null;
      return getSceneGroundZone(curTheme, curWeather, w, h, activeImg);
    };

    /**
     * Random flight-choreography planner. Picks one of several arcs (sweeping pass,
     * climbing arc, low swoop, full loop, zig-zag or tightening spiral) and emits a
     * short list of waypoints inside the air space; ends above a valid ground X so
     * descending onto the grass clearing requires zero horizontal jump.
     */
    const planFlightPath = (
      fromX: number,
      fromY: number,
      targetX?: number,
      targetY?: number,
      groundZone?: SceneGroundZone
    ) => {
      const tp = targetPosRef.current;
      const { w, h } = getCanvasDims();
      const gz = groundZone ?? resolveActiveGroundZone(w, h);
      const AX0 = 0.16;
      const AX1 = 0.84;
      const AY0 = 0.20;
      const AY1 = Math.min(0.58, gz.minBirdY - 0.06);
      const rnd = (a: number, b: number) => a + Math.random() * (b - a);
      const push = (x: number, y: number) =>
        pts.push({ x: clampNorm(x, AX0, AX1), y: clampNorm(y, AY0, Math.max(AY0 + 0.08, AY1)) });

      const pts: { x: number; y: number }[] = [];
      // Smoothly lift off directly from the bird's exact standing spot before banking across the sky
      if (fromY > AY1 + 0.02) {
        pts.push({
          x: clampNorm(fromX, AX0, AX1),
          y: clampNorm(fromY - 0.10, AY0 + 0.06, Math.max(AY0 + 0.12, fromY - 0.06)),
        });
      }

      const farX = fromX < 0.5 ? rnd(0.58, 0.82) : rnd(0.18, 0.42);
      const shapes = ['sweep', 'arc', 'swoop', 'loop', 'zigzag', 'spiral'];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];

      if (shape === 'sweep') {
        push((fromX + farX) * 0.5, clampNorm(fromY - rnd(0.14, 0.26), AY0, AY1));
        push(farX, rnd(AY0 + 0.02, AY1 - 0.06));
      } else if (shape === 'arc') {
        push(fromX + (farX - fromX) * 0.3, AY0 + 0.02);
        push(fromX + (farX - fromX) * 0.72, AY0 + 0.07);
        push(farX, rnd(AY0 + 0.08, AY1 - 0.06));
      } else if (shape === 'swoop') {
        push(fromX + (farX - fromX) * 0.45, AY1 - rnd(0, 0.04));
        push(farX, rnd(AY0 + 0.03, AY0 + 0.16));
      } else if (shape === 'loop') {
        const lcx = clampNorm((fromX + farX) / 2, AX0 + 0.09, AX1 - 0.09);
        const lcy = clampNorm((Math.min(fromY, AY1) + AY0) / 2 + 0.04, AY0 + 0.08, AY1 - 0.06);
        const r = rnd(0.07, 0.1);
        const dir = Math.random() < 0.5 ? 1 : -1;
        for (let i = 1; i <= 6; i++) {
          const a = (i / 6) * Math.PI * 2 * dir;
          push(lcx + Math.cos(a) * r, lcy + Math.sin(a) * r * 0.72);
        }
        push(farX, rnd(AY0 + 0.04, AY1 - 0.08));
      } else if (shape === 'zigzag') {
        const px = farX;
        push(fromX + (px - fromX) * 0.33, AY0 + rnd(0.02, 0.08));
        push(fromX + (px - fromX) * 0.66, AY1 - rnd(0.04, 0.10));
        push(px, rnd(AY0 + 0.06, AY1 - 0.10));
      } else {
        const scx = clampNorm(farX, AX0 + 0.1, AX1 - 0.1);
        const scy = clampNorm((AY0 + AY1) / 2, AY0 + 0.09, AY1 - 0.07);
        for (let i = 0; i < 5; i++) {
          const a = (i / 4) * Math.PI * 1.5;
          const r = 0.11 - i * 0.018;
          push(scx + Math.cos(a) * r, scy + Math.sin(a) * r * 0.8);
        }
      }

      if (typeof targetX === 'number' && typeof targetY === 'number') {
        push(targetX, targetY);
        // Glide above a valid grass X near targetX before final descent
        const landHoverX = clampNorm(targetX, gz.minX + 0.02, gz.maxX - 0.02);
        if (Math.abs(landHoverX - targetX) > 0.03) {
          push(landHoverX, clampNorm(targetY + 0.06, AY0 + 0.08, AY1));
        }
      } else {
        // Return smoothly over the clear grass zone so final descent lands cleanly on grass
        const landHoverX = clampNorm(
          fromX >= gz.minX && fromX <= gz.maxX ? fromX + rnd(-0.08, 0.08) : rnd(gz.minX + 0.03, gz.maxX - 0.03),
          gz.minX + 0.02,
          gz.maxX - 0.02
        );
        push(landHoverX, clampNorm(AY1 - rnd(0.02, 0.08), AY0 + 0.08, AY1));
      }

      tp.flightPath = pts;
      tp.flightWobblePhase = Math.random() * Math.PI * 2;
      tp.prevHeading = Number.NaN;
      tp.activity = 'air';
      tp.isLanding = false;
      tp.waitTimer = 0;
      tp.airHopsLeft = 0;
      tp.roamCountSinceFlight = 0;
      return pts;
    };

    const sendBirdToStandInternal = () => {
      if (!HABITAT_FIXTURES_VISIBLE) return;
      const { w, h } = getCanvasDims();
      const layout = getSanctuaryFixtureLayout(w, h, swingPhysicsRef.current.angle);
      const target = footPxToBirdNorm(layout.stand.perchX, layout.stand.perchY, w, h);
      const tp = targetPosRef.current;
      const b = birdRef.current;
      tp.activity = 'flying_to_stand';
      tp.x = target.x;
      tp.y = target.y;
      tp.waitTimer = 5.5 + Math.random() * 3.0;
      tp.actionElapsed = 0;
      tp.airHopsLeft = 0;
      tp.roamCountSinceFlight = 0;
      b.facing = target.x >= b.x ? 1 : -1;
      fixtureHighlightRef.current = { kind: 'stand', timer: 1.0 };
      propsRef.current.onBirdFly?.();
      spawnParticles(layout.stand.perchX, layout.stand.perchY - 8, 5, 'sparkle', ['#F4C96B', '#7FA97B'], 34);
    };

    const sendBirdToSwingInternal = () => {
      if (!HABITAT_FIXTURES_VISIBLE) return;
      const { w, h } = getCanvasDims();
      const layout = getSanctuaryFixtureLayout(w, h, swingPhysicsRef.current.angle);
      const target = footPxToBirdNorm(layout.swing.barX, layout.swing.barY, w, h);
      const tp = targetPosRef.current;
      const b = birdRef.current;
      tp.activity = 'flying_to_swing';
      tp.x = target.x;
      tp.y = target.y;
      tp.waitTimer = 6.5 + Math.random() * 3.5;
      tp.actionElapsed = 0;
      tp.airHopsLeft = 0;
      tp.roamCountSinceFlight = 0;
      b.facing = target.x >= b.x ? 1 : -1;
      fixtureHighlightRef.current = { kind: 'swing', timer: 1.1 };
      propsRef.current.onBirdFly?.();
      spawnParticles(layout.swing.barX, layout.swing.barY - 6, 6, 'sparkle', ['#FAF4E8', '#E9BA63'], 38);
    };

    const sendBirdToCageInternal = (preferred?: 'eat' | 'drink') => {
      if (!HABITAT_FIXTURES_VISIBLE) return;
      const { w, h } = getCanvasDims();
      const { cageFood: curFood, cageWater: curWater } = propsRef.current;
      let action: 'eat' | 'drink' | null = null;
      if (preferred === 'eat') {
        if (curFood > 0) action = 'eat';
        else {
          propsRef.current.onNotify?.('鸟笼食盆空啦！点击食盆或在「日常任务」中给灰宝宝加食吧~');
          fixtureHighlightRef.current = { kind: 'cage', timer: 1.2 };
          return;
        }
      } else if (preferred === 'drink') {
        if (curWater > 0) action = 'drink';
        else {
          propsRef.current.onNotify?.('鸟笼水碗空啦！点击水碗或在「日常任务」中给灰宝宝加水吧~');
          fixtureHighlightRef.current = { kind: 'cage', timer: 1.2 };
          return;
        }
      } else {
        if (curFood > 0 && curWater > 0) {
          action = curFood >= curWater ? 'eat' : 'drink';
        } else if (curFood > 0) {
          action = 'eat';
        } else if (curWater > 0) {
          action = 'drink';
        } else {
          propsRef.current.onNotify?.('鸟笼里食盆和水碗都空啦，快在任务里加食、加水吧~');
          fixtureHighlightRef.current = { kind: 'cage', timer: 1.2 };
          return;
        }
      }

      const layout = getSanctuaryFixtureLayout(w, h, swingPhysicsRef.current.angle);
      const standPxX = action === 'eat' ? layout.cage.eatStandX : layout.cage.drinkStandX;
      const target = footPxToBirdNorm(standPxX, layout.cage.floorY + 2, w, h, 0.82);
      const tp = targetPosRef.current;
      const b = birdRef.current;
      tp.activity = action === 'eat' ? 'flying_to_cage_eat' : 'flying_to_cage_drink';
      tp.x = target.x;
      tp.y = target.y;
      tp.waitTimer = 4.2;
      tp.actionElapsed = 0;
      tp.cageActionTick = 0;
      tp.airHopsLeft = 0;
      tp.roamCountSinceFlight = 0;
      b.facing = target.x >= b.x ? 1 : -1;
      fixtureHighlightRef.current = { kind: 'cage', timer: 1.1 };
      propsRef.current.onBirdFly?.();
      spawnParticles(
        action === 'eat' ? layout.cage.foodBowlX : layout.cage.waterBowlX,
        layout.cage.floorY - 12,
        5,
        action === 'eat' ? 'sparkle' : 'droplet',
        action === 'eat' ? ['#F4C96B', '#7FA97B'] : ['#73B9D4', '#C3EBF7'],
        32
      );
    };

    useImperativeHandle(ref, () => ({
      triggerHealBurst(effect) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const bx = birdRef.current.x * rect.width;
        const by = birdRef.current.y * rect.height;
        birdRef.current.celebrateTimer = 3.2;
        birdRef.current.mood = 'celebrate';

        const effectMap: Record<
          LevelData['healEffect'],
          { kind: FloatingParticle['kind']; colors: string[] }
        > = {
          warmth: { kind: 'sparkle', colors: ['#F4C96B', '#FFE9A8', '#E59472'] },
          bubbles: { kind: 'bubble', colors: ['#A8D8EA', '#D8F1F8', '#FFFFFF'] },
          breeze: { kind: 'leaf', colors: ['#7FA97B', '#A9CFA5', '#DCECD7'] },
          sunbeam: { kind: 'sparkle', colors: ['#F9D67A', '#FFF4C2', '#E9BA63'] },
          leaves: { kind: 'leaf', colors: ['#7FA97B', '#EE965B', '#F4C96B'] },
          stars: { kind: 'sparkle', colors: ['#F6D782', '#C9CDD1', '#A8D8EA'] },
          mint: { kind: 'bubble', colors: ['#9CD4BE', '#D6F3E7', '#FFFFFF'] },
          water: { kind: 'droplet', colors: ['#7CC4DF', '#B8E5F5', '#FFFFFF'] },
          rainbow: { kind: 'heart', colors: ['#E59472', '#E9BA63', '#7FA97B', '#8BC4DB'] },
          golden: { kind: 'sparkle', colors: ['#F5C95D', '#FFEAA8', '#E88B7B'] },
        };

        const cfg = effectMap[effect];
        spawnParticles(bx, by - 16, 26, cfg.kind, cfg.colors, 110);
        spawnParticles(bx, by, 4, 'ring', [cfg.colors[0]], 10);
        spawnParticles(bx, by - 24, 8, 'heart', ['#E88A7D', '#F2B5A7'], 65);
      },
      triggerWrongShiver() {
        birdRef.current.wrongShiverTimer = 0.55;
      },
      triggerFlightTour(targetX?: number, targetY?: number) {
        const b = birdRef.current;
        const tp = targetPosRef.current;
        const nx =
          typeof targetX === 'number'
            ? Math.max(0.18, Math.min(0.82, targetX))
            : b.x < 0.5
              ? 0.68 + Math.random() * 0.12
              : 0.22 + Math.random() * 0.14;
        const ny =
          typeof targetY === 'number'
            ? Math.max(0.24, Math.min(0.56, targetY))
            : 0.30 + Math.random() * 0.18;
        planFlightPath(b.x, b.y, nx, ny);
        b.mood = 'fly';
        b.facing = nx >= b.x ? 1 : -1;
        propsRef.current.onBirdFly?.();
        const canvas = canvasRef.current;
        if (canvas) {
          const rect = canvas.getBoundingClientRect();
          spawnParticles(b.x * rect.width, b.y * rect.height - 16, 6, 'feather', ['#C9CDD1', '#FAF4E8', '#E38474'], 55);
        }
      },
      sendToStand() {
        sendBirdToStandInternal();
      },
      sendToSwing() {
        sendBirdToSwingInternal();
      },
      sendToCage(action?: 'eat' | 'drink') {
        sendBirdToCageInternal(action);
      },
      spawnRefillEffect(kind: 'food' | 'water') {
        const { w, h } = getCanvasDims();
        const layout = getSanctuaryFixtureLayout(w, h, swingPhysicsRef.current.angle);
        fixtureHighlightRef.current = { kind: 'cage', timer: 1.2 };
        if (kind === 'food') {
          spawnParticles(
            layout.cage.foodBowlX,
            layout.cage.foodBowlY - 14,
            12,
            'sparkle',
            ['#F5C95D', '#EE965B', '#7FA97B'],
            48
          );
        } else {
          spawnParticles(
            layout.cage.waterBowlX,
            layout.cage.waterBowlY - 14,
            14,
            'droplet',
            ['#64B5D4', '#A8DFF0', '#FFFFFF'],
            48
          );
        }
      },
      getBirdState() {
        const b = birdRef.current;
        const { w, h, unit } = getCanvasDims();
        const birdSize = Math.max(66, Math.min(118, unit * 0.155));
        const footY = b.y + (birdSize * 0.54) / Math.max(1, h);
        const gz = resolveActiveGroundZone(w, h);
        return {
          mood: b.mood,
          activity: targetPosRef.current.activity,
          x: Number(b.x.toFixed(3)),
          y: Number(b.y.toFixed(3)),
          footY: Number(footY.toFixed(3)),
          altitude: Math.round(b.altitude),
          facing: b.facing,
          pellets: pelletsRef.current.length,
          swingAngle: Number(swingPhysicsRef.current.angle.toFixed(3)),
          groundZone: {
            minX: Number(gz.minX.toFixed(3)),
            maxX: Number(gz.maxX.toFixed(3)),
            minFootY: Number(gz.minFootY.toFixed(3)),
            maxFootY: Number(gz.maxFootY.toFixed(3)),
          },
        };
      },
      capturePostcardDataUrl() {
        const canvas = canvasRef.current;
        if (!canvas) return null;
        try {
          return canvas.toDataURL('image/png');
        } catch {
          return null;
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animId = 0;
      let lastTs = performance.now();

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      const getDecorPos = (id: DecorId): { x: number; y: number } => {
        const custom = propsRef.current.decorPositions[id];
        if (custom) return custom;
        const meta = DECOR_LIST.find((d) => d.id === id);
        return meta ? { x: meta.defaultX, y: meta.defaultY } : { x: 0.5, y: 0.5 };
      };

      const frame = (now: number) => {
        const dt = Math.min((now - lastTs) / 1000, 0.05);
        lastTs = now;
        const time = now / 1000;

        const {
          weather: curWeather,
          growthStage: curStage,
          toolMode: curTool,
          enabledDecor: curDecor,
          activeLevel: curLevel,
          levelOutcome: curOutcome,
          cageFood: curCageFood,
          cageWater: curCageWater,
          hideBird: curHideBird,
        } = propsRef.current;

        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        const unit = Math.min(w, h);
        const showFixtures = !curLevel && HABITAT_FIXTURES_VISIBLE;

        // Update aerial swing pendulum physics
        const sp = swingPhysicsRef.current;
        const tp = targetPosRef.current;
        const onSwing = tp.activity === 'on_swing' && showFixtures;
        const breezeDrive = Math.sin(time * 1.4) * 0.045;
        // When Grey Baby is swinging, pump joyfully back and forth; otherwise settle gently with window breeze
        const gravityK = onSwing ? 7.2 : 6.0;
        const damping = onSwing ? 0.32 : 1.15;
        let accel = -gravityK * Math.sin(sp.angle) - damping * sp.vel + breezeDrive;
        if (onSwing) {
          // Gentle joyful pumping motion (periodic harmonic drive matching swing frequency)
          accel += Math.sin(time * 2.65) * 1.35;
        }
        sp.vel += accel * dt;
        sp.angle = Math.max(-0.42, Math.min(0.42, sp.angle + sp.vel * dt));

        if (fixtureHighlightRef.current.timer > 0) {
          fixtureHighlightRef.current.timer = Math.max(0, fixtureHighlightRef.current.timer - dt);
          if (fixtureHighlightRef.current.timer === 0) {
            fixtureHighlightRef.current.kind = null;
          }
        }

        const fixtures = getSanctuaryFixtureLayout(w, h, sp.angle);

        // Update bird AI & state
        const b = birdRef.current;
        b.growthStage = curStage;
        b.animTime += dt;
        b.perchTilt = 0;
        b.onElevatedFixture = false;
        if (b.petTimer > 0) b.petTimer = Math.max(0, b.petTimer - dt);
        if (b.celebrateTimer > 0) b.celebrateTimer = Math.max(0, b.celebrateTimer - dt);
        if (b.wrongShiverTimer > 0) b.wrongShiverTimer = Math.max(0, b.wrongShiverTimer - dt);
        if (flapSfxCooldownRef.current > 0) flapSfxCooldownRef.current = Math.max(0, flapSfxCooldownRef.current - dt);

        b.blinkTimer -= dt;
        if (b.blinkTimer <= -0.15) {
          b.blinkTimer = 2.4 + Math.random() * 3.4;
        }

        const inLevelChoosing = Boolean(curLevel && curOutcome !== 'correct');
        b.symptomKey = inLevelChoosing && curLevel ? curLevel.symptomKey : null;
        const curTheme = propsRef.current.sceneTheme ?? 'forest';
        const isPortrait = h > w;
        const orient = isPortrait ? 'portrait' : 'landscape';
        const activeBackdropImg = sceneImagesRef.current[curTheme]?.[orient]?.[curWeather] ?? null;
        const groundZone = getSceneGroundZone(curTheme, curWeather, w, h, activeBackdropImg);
        const groundShadowY = groundZone.midBirdY;

        // Keep grounded bird comfortably inside the active painting's open grass/rug zone when switching scenes or orientation
        const sceneKey = `${curTheme}:${orient}:${curWeather}:${Math.round(w / 32)}x${Math.round(h / 32)}`;
        if (tp.initializedSceneKey !== sceneKey) {
          const firstInit = tp.initializedSceneKey === '';
          tp.initializedSceneKey = sceneKey;
          if (tp.activity === 'floor' && !inLevelChoosing) {
            tp.x = clampNorm(tp.x, groundZone.minX + 0.02, groundZone.maxX - 0.02);
            tp.y = clampNorm(tp.y, groundZone.minBirdY, groundZone.maxBirdY);
            if (firstInit || !tp.isLanding) {
              b.x = clampNorm(b.x, groundZone.minX + 0.02, groundZone.maxX - 0.02);
              b.y = clampNorm(firstInit ? groundZone.midBirdY : b.y, groundZone.minBirdY, groundZone.maxBirdY);
            }
          }
          // Re-clamp any existing dropped food pellets onto the new scene's valid ground surface
          pelletsRef.current.forEach((p) => {
            p.x = clampNorm(p.x, groundZone.minX + 0.01, groundZone.maxX - 0.01);
            p.y = clampNorm(p.y, groundZone.minFootY + 0.005, groundZone.maxFootY - 0.005);
          });
        }

        const startSmoothGroundLanding = (preferredX?: number, preferredBirdY?: number) => {
          tp.activity = 'floor';
          tp.isLanding = true;
          const landX = clampNorm(preferredX ?? b.x, groundZone.minX + 0.02, groundZone.maxX - 0.02);
          const landY = clampNorm(preferredBirdY ?? groundZone.midBirdY, groundZone.minBirdY, groundZone.maxBirdY);
          tp.x = landX;
          tp.y = landY;
          tp.waitTimer = 2.2 + Math.random() * 2.6;
        };

        if (b.celebrateTimer > 0) {
          b.mood = 'celebrate';
          b.headTilt = Math.sin(time * 7) * 0.12;
          b.flightTilt = 0;
          b.altitude = Math.max(0, b.altitude - dt * 260);
          tp.activity = 'floor';
          tp.isLanding = false;
          tp.airHopsLeft = 0;
          if (!curLevel) {
            const settleX = clampNorm(b.x, groundZone.minX + 0.02, groundZone.maxX - 0.02);
            b.x += (settleX - b.x) * Math.min(1, dt * 4);
            b.y += (groundZone.midBirdY - b.y) * Math.min(1, dt * 4);
            tp.x = settleX;
            tp.y = groundZone.midBirdY;
          }
        } else if (inLevelChoosing) {
          // Gently focus bird in upper-center clear zone during diagnosis
          const focusX = 0.5;
          const focusY = w < 640 ? 0.34 : 0.44;
          b.x += (focusX - b.x) * Math.min(1, dt * 4.5);
          b.y += (focusY - b.y) * Math.min(1, dt * 4.5);
          b.mood = 'sick';
          b.altitude = 0;
          b.flightTilt = 0;
          b.headTilt = Math.sin(time * 1.5) * 0.06;
          tp.activity = 'floor';
          tp.isLanding = true;
          tp.x = clampNorm(0.5, groundZone.minX + 0.02, groundZone.maxX - 0.02);
          tp.y = groundZone.midBirdY;
          tp.airHopsLeft = 0;
          eatStartRef.current = null;
        } else {
          const pellets = pelletsRef.current;
          const isBusyWithFixture =
            tp.activity === 'flying_to_stand' ||
            tp.activity === 'flying_to_swing' ||
            tp.activity === 'flying_to_cage_eat' ||
            tp.activity === 'flying_to_cage_drink' ||
            tp.activity === 'in_cage_eat' ||
            tp.activity === 'in_cage_drink';

          if (pellets.length > 0 && tp.activity !== 'air' && !isBusyWithFixture) {
            // If pellets are dropped on the floor while resting, swoop or stroll to eat them on the grass!
            tp.activity = 'floor';
            const nearest = pellets[0];
            // Stand so the BEAK (not the body centre) lands on the food on the ground plane:
            // In the eat sprite strip, frame 1's low beak dips right down to the feet line (y ≈ 482/512).
            const eatBirdPx = Math.max(66, Math.min(118, unit * 0.155));
            const { isChick: chickNow, drawH: eatDrawH } = getGreyBabyMetrics(eatBirdPx, b.growthStage, 'eat');
            const beakCellDx = chickNow ? 168 : 178;
            const sideDir = b.x <= nearest.x ? -1 : 1;
            const beakReach = ((beakCellDx / 512) * eatDrawH) / w;
            const eatStandX = clampNorm(nearest.x + sideDir * beakReach, groundZone.minX, groundZone.maxX);
            // Place feet on the exact same grass plane as the pellet (footPxY = nearest.y * h + 3px)
            const eatStandPos = footPxToBirdNorm(eatStandX * w, nearest.y * h + 3, w, h);
            const eatStandY = clampNorm(eatStandPos.y, groundZone.minBirdY - 0.015, groundZone.maxBirdY + 0.015);
            const dx = eatStandX - b.x;
            const dy = eatStandY - b.y;
            const dist = Math.hypot(dx, dy);

            if (tp.isLanding || b.y < groundZone.minBirdY - 0.02) {
              tp.isLanding = true;
              const flySpeed = 0.28;
              if (Math.abs(dx) > 0.004) b.facing = nearest.x >= b.x ? 1 : -1;
              if (dist <= 0.018) {
                b.x = eatStandX;
                b.y = eatStandY;
                tp.isLanding = false;
                b.altitude = 0;
                b.flightTilt = 0;
              } else {
                b.x += (dx / Math.max(0.001, dist)) * flySpeed * dt;
                b.y += (dy / Math.max(0.001, dist)) * flySpeed * dt;
                b.mood = 'fly';
                b.flightTilt = Math.max(-0.20, Math.min(0.24, (dy / Math.max(0.05, dist)) * 0.30));
                b.altitude = Math.max(0, (eatStandY - b.y) * h);
                b.headTilt = 0;
              }
              eatStartRef.current = null;
            } else if (dist > 0.018) {
              const speed = 0.145;
              b.facing = dx >= 0 ? 1 : -1;
              b.x += (dx / dist) * speed * dt;
              b.y += (dy / dist) * speed * dt;
              b.mood = 'walk';
              b.hopPhase += dt * 12;
              b.altitude = 0;
              b.flightTilt = 0;
              b.headTilt = 0;
              eatStartRef.current = null;
            } else {
              tp.isLanding = false;
              b.facing = nearest.x >= b.x ? 1 : -1;
              b.mood = 'peck';
              b.altitude = 0;
              b.flightTilt = 0;
              b.headTilt = 0;
              if (!eatStartRef.current || eatStartRef.current.pelletId !== nearest.id) {
                eatStartRef.current = { pelletId: nearest.id, startedAt: now };
                b.animTime = 0;
              }
              if (now - eatStartRef.current.startedAt > 1120) {
                pellets.shift();
                eatStartRef.current = null;
                spawnParticles(nearest.x * w, nearest.y * h - 8, 6, 'sparkle', ['#F4C96B', '#7FA97B'], 42);
                propsRef.current.onFeedBird();
              }
            }
          } else {
            eatStartRef.current = null;

            const flyTowards = (destX: number, destY: number, speed = 0.27): boolean => {
              const dx = destX - b.x;
              const dy = destY - b.y;
              const dist = Math.hypot(dx, dy);
              if (dist <= 0.020) {
                b.x = destX;
                b.y = destY;
                return true;
              }
              if (Math.abs(dx) > 0.004) b.facing = dx >= 0 ? 1 : -1;
              b.x += (dx / dist) * speed * dt;
              b.y += (dy / dist) * speed * dt;
              b.mood = 'fly';
              b.altitude = Math.max(0, (groundShadowY - b.y) * h);
              const verticalRatio = dy / Math.max(0.04, dist);
              b.flightTilt = Math.max(-0.24, Math.min(0.24, verticalRatio * 0.28));
              b.headTilt = 0;
              return false;
            };

            if (tp.activity === 'flying_to_stand') {
              const dest = footPxToBirdNorm(fixtures.stand.perchX, fixtures.stand.perchY, w, h);
              if (flyTowards(dest.x, dest.y, 0.28)) {
                tp.activity = 'on_stand';
                tp.isLanding = false;
                tp.waitTimer = 5.5 + Math.random() * 3.5;
                b.facing = 1; // face toward cozy room center
                b.mood = 'idle';
                b.altitude = 0;
                b.flightTilt = 0;
                b.onElevatedFixture = true;
                spawnParticles(fixtures.stand.perchX, fixtures.stand.perchY - 12, 6, 'sparkle', ['#F4C96B', '#A9CFA5'], 40);
                propsRef.current.onBirdPerchStand?.();
              }
            } else if (tp.activity === 'on_stand') {
              // Stay crisply anchored on the wooden perch stand even if viewport resizes
              const dest = footPxToBirdNorm(fixtures.stand.perchX, fixtures.stand.perchY, w, h);
              b.x = dest.x;
              b.y = dest.y;
              b.altitude = 0;
              b.flightTilt = 0;
              b.onElevatedFixture = true;
              b.mood = b.petTimer > 0 ? 'happy' : curWeather === 'night' ? 'sleep' : 'idle';
              b.headTilt = b.petTimer > 0 ? Math.sin(time * 9) * 0.16 : Math.sin(time * 1.1) * 0.08;
              tp.waitTimer -= dt;
              if (tp.waitTimer <= 0) {
                const roll = Math.random();
                if (roll < 0.38 && curWeather !== 'night') {
                  sendBirdToSwingInternal();
                } else if (roll < 0.72 && (curCageFood > 0 || curCageWater > 0)) {
                  sendBirdToCageInternal();
                } else {
                  startSmoothGroundLanding(
                    groundZone.minX + 0.03 + Math.random() * Math.max(0.04, groundZone.maxX - groundZone.minX - 0.06),
                    groundZone.midBirdY
                  );
                  propsRef.current.onBirdFly?.();
                }
              }
            } else if (tp.activity === 'flying_to_swing') {
              const dest = footPxToBirdNorm(fixtures.swing.barX, fixtures.swing.barY, w, h);
              if (flyTowards(dest.x, dest.y, 0.29)) {
                tp.activity = 'on_swing';
                tp.isLanding = false;
                tp.waitTimer = 6.5 + Math.random() * 3.5;
                sp.vel += b.facing * 1.15;
                b.mood = 'happy';
                b.altitude = 0;
                b.flightTilt = 0;
                b.onElevatedFixture = true;
                spawnParticles(fixtures.swing.barX, fixtures.swing.barY - 12, 8, 'sparkle', ['#FFE293', '#FAF4E8', '#7FA97B'], 48);
                propsRef.current.onBirdSwing?.();
              }
            } else if (tp.activity === 'on_swing') {
              const dest = footPxToBirdNorm(fixtures.swing.barX, fixtures.swing.barY, w, h);
              b.x = dest.x;
              b.y = dest.y;
              b.altitude = 0;
              b.flightTilt = 0;
              b.perchTilt = -sp.angle * 0.65;
              b.onElevatedFixture = true;
              b.mood = b.petTimer > 0 ? 'happy' : 'idle';
              b.headTilt = Math.sin(time * 2.65) * 0.14;
              if (Math.abs(sp.angle) > 0.2 && Math.random() < dt * 2.4) {
                spawnParticles(fixtures.swing.barX, fixtures.swing.barY - 24, 1, 'sparkle', ['#F4D078', '#FAF4E8'], 24);
              }
              tp.waitTimer -= dt;
              if (tp.waitTimer <= 0) {
                const roll = Math.random();
                if (roll < 0.35) {
                  sendBirdToStandInternal();
                } else if (roll < 0.68 && (curCageFood > 0 || curCageWater > 0)) {
                  sendBirdToCageInternal();
                } else {
                  startSmoothGroundLanding(
                    groundZone.minX + 0.03 + Math.random() * Math.max(0.04, groundZone.maxX - groundZone.minX - 0.06),
                    groundZone.midBirdY
                  );
                  propsRef.current.onBirdFly?.();
                }
              }
            } else if (tp.activity === 'flying_to_cage_eat') {
              const dest = footPxToBirdNorm(fixtures.cage.eatStandX, fixtures.cage.floorY + 2, w, h, 0.82);
              if (flyTowards(dest.x, dest.y, 0.27)) {
                tp.activity = 'in_cage_eat';
                tp.isLanding = false;
                tp.actionElapsed = 0;
                tp.cageActionTick = 0;
                b.facing = -1;
                b.mood = 'peck';
                b.animTime = 0;
                b.altitude = 0;
                b.flightTilt = 0;
                b.onElevatedFixture = true;
              }
            } else if (tp.activity === 'in_cage_eat') {
              const dest = footPxToBirdNorm(fixtures.cage.eatStandX, fixtures.cage.floorY + 2, w, h, 0.82);
              b.x = dest.x;
              b.y = dest.y;
              b.facing = -1;
              b.mood = 'peck';
              b.altitude = 0;
              b.flightTilt = 0;
              b.onElevatedFixture = true;
              tp.actionElapsed += dt;
              tp.cageActionTick += dt;

              if (curCageFood <= 0) {
                if (curCageWater > 0) {
                  tp.activity = 'in_cage_drink';
                  tp.actionElapsed = 0;
                  tp.cageActionTick = 0;
                  b.animTime = 0;
                } else {
                  startSmoothGroundLanding(undefined, groundZone.midBirdY);
                }
              } else {
                if (tp.cageActionTick >= 1.25) {
                  tp.cageActionTick = 0;
                  spawnParticles(
                    fixtures.cage.foodBowlX,
                    fixtures.cage.foodBowlY - 8,
                    5,
                    'sparkle',
                    ['#F4C96B', '#EE965B', '#7FA97B'],
                    34
                  );
                  propsRef.current.onCageEat?.();
                }
                if (tp.actionElapsed >= 3.8) {
                  if (curCageWater > 0 && Math.random() < 0.7) {
                    tp.activity = 'in_cage_drink';
                    tp.actionElapsed = 0;
                    tp.cageActionTick = 0;
                    b.animTime = 0;
                  } else {
                    startSmoothGroundLanding(undefined, groundZone.midBirdY);
                    propsRef.current.onBirdFly?.();
                  }
                }
              }
            } else if (tp.activity === 'flying_to_cage_drink') {
              const dest = footPxToBirdNorm(fixtures.cage.drinkStandX, fixtures.cage.floorY + 2, w, h, 0.82);
              if (flyTowards(dest.x, dest.y, 0.27)) {
                tp.activity = 'in_cage_drink';
                tp.isLanding = false;
                tp.actionElapsed = 0;
                tp.cageActionTick = 0;
                b.facing = 1;
                b.mood = 'drink';
                b.animTime = 0;
                b.altitude = 0;
                b.flightTilt = 0;
                b.onElevatedFixture = true;
              }
            } else if (tp.activity === 'in_cage_drink') {
              const dest = footPxToBirdNorm(fixtures.cage.drinkStandX, fixtures.cage.floorY + 2, w, h, 0.82);
              b.x = dest.x;
              b.y = dest.y;
              b.facing = 1;
              b.mood = 'drink';
              b.altitude = 0;
              b.flightTilt = 0;
              b.onElevatedFixture = true;
              tp.actionElapsed += dt;
              tp.cageActionTick += dt;

              if (curCageWater <= 0) {
                startSmoothGroundLanding(undefined, groundZone.midBirdY);
              } else {
                if (tp.cageActionTick >= 1.25) {
                  tp.cageActionTick = 0;
                  spawnParticles(
                    fixtures.cage.waterBowlX,
                    fixtures.cage.waterBowlY - 8,
                    6,
                    'droplet',
                    ['#64B5D4', '#B5E6F7', '#FFFFFF'],
                    34
                  );
                  propsRef.current.onCageDrink?.();
                }
                if (tp.actionElapsed >= 3.5) {
                  startSmoothGroundLanding(undefined, groundZone.midBirdY);
                  propsRef.current.onBirdFly?.();
                }
              }
            } else if (tp.activity === 'air') {
              // Free flight along a randomly choreographed path — lifts off continuously from exact ground spot!
              if (tp.flightPath.length === 0) {
                planFlightPath(b.x, b.y, undefined, undefined, groundZone);
              }
              const node = tp.flightPath[0];
              const dx = node.x - b.x;
              const dy = node.y - b.y;
              const dist = Math.hypot(dx, dy);

              if (dist <= 0.022) {
                tp.flightPath.shift();
                if (tp.flightPath.length === 0) {
                  // Tour finished -> descend smoothly onto the grass clearing directly beneath current X!
                  startSmoothGroundLanding(b.x, groundZone.midBirdY);
                }
              } else {
                const inv = 1 / Math.max(0.001, dist);
                const nx = dx * inv;
                const ny = dy * inv;
                // Gentle lateral curve (damped near ground during liftoff so takeoff never jerks sideways)
                const liftoffBlend = clampNorm((groundZone.midBirdY - b.y) / 0.12, 0.15, 1);
                const wobble = Math.sin(time * 2.4 + tp.flightWobblePhase) * 0.20 * liftoffBlend;
                const cruise = 0.21 + Math.min(0.09, dist * 0.36);
                b.x = clampNorm(b.x + (nx - ny * wobble) * cruise * dt, 0.12, 0.88);
                // IMPORTANT: upper bound is groundZone.maxBirdY + 0.04 (NOT 0.66!) so takeoff climbs smoothly with zero snap!
                b.y = clampNorm(b.y + (ny + nx * wobble) * cruise * dt, 0.18, groundZone.maxBirdY + 0.04);
                b.mood = 'fly';
                b.altitude = Math.max(0, (groundShadowY - b.y) * h);
                if (Math.abs(dx) > 0.005) b.facing = dx >= 0 ? 1 : -1;

                const heading = Math.atan2(dy, dx);
                if (!Number.isNaN(tp.prevHeading)) {
                  let dh = heading - tp.prevHeading;
                  while (dh > Math.PI) dh -= Math.PI * 2;
                  while (dh < -Math.PI) dh += Math.PI * 2;
                  const targetTilt = clampNorm(dh * 1.6 + ny * 0.2, -0.26, 0.26);
                  b.flightTilt += (targetTilt - b.flightTilt) * Math.min(1, dt * 7);
                }
                tp.prevHeading = heading;
                b.headTilt = 0;

                if (flapSfxCooldownRef.current <= 0) {
                  flapSfxCooldownRef.current = 0.46;
                  if (Math.random() < 0.35) {
                    spawnParticles(b.x * w, b.y * h + 10, 1, 'sparkle', ['#FAF4E8', '#F4D99B'], 18);
                  }
                }
              }
            } else {
              // Grounded mode on the grass clearing (forest) or braided rug (cottage)
              tp.x = clampNorm(tp.x, groundZone.minX, groundZone.maxX);
              tp.y = clampNorm(tp.y, groundZone.minBirdY, groundZone.maxBirdY);
              const dx = tp.x - b.x;
              const dy = tp.y - b.y;
              const dist = Math.hypot(dx, dy);

              if (tp.isLanding || b.y < groundZone.minBirdY - 0.015) {
                tp.isLanding = true;
                // Keep flying smoothly all the way down until touching the grass at (tp.x, tp.y) — never switch to walk mid-air!
                if (dist <= 0.016) {
                  b.x = tp.x;
                  b.y = tp.y;
                  tp.isLanding = false;
                  b.mood = 'idle';
                  b.altitude = 0;
                  b.flightTilt = 0;
                  b.headTilt = 0;
                } else {
                  const landSpeed = 0.23 + Math.min(0.06, dist * 0.25);
                  if (Math.abs(dx) > 0.008) b.facing = dx >= 0 ? 1 : -1;
                  b.x += (dx / dist) * landSpeed * dt;
                  b.y += (dy / dist) * landSpeed * dt;
                  b.mood = 'fly';
                  b.altitude = Math.max(0, (tp.y - b.y) * h);
                  const targetTilt = clampNorm((dy / Math.max(0.06, dist)) * 0.18, -0.16, 0.18);
                  b.flightTilt += (targetTilt - b.flightTilt) * Math.min(1, dt * 8);
                  b.headTilt = 0;
                }
              } else if (dist > 0.014) {
                const walkSpeed = 0.092;
                b.facing = dx >= 0 ? 1 : -1;
                b.x = clampNorm(b.x + (dx / dist) * walkSpeed * dt, groundZone.minX, groundZone.maxX);
                b.y = clampNorm(b.y + (dy / dist) * walkSpeed * dt, groundZone.minBirdY, groundZone.maxBirdY);
                b.mood = 'walk';
                b.hopPhase += dt * 10;
                b.altitude = 0;
                b.flightTilt = 0;
                b.headTilt = 0;
              } else {
                b.altitude = 0;
                b.flightTilt = 0;
                b.mood = b.petTimer > 0 ? 'happy' : curWeather === 'night' && tp.waitTimer > 1.2 ? 'sleep' : 'idle';
                b.headTilt = b.petTimer > 0 ? Math.sin(time * 9) * 0.16 : Math.sin(time * 0.9) * 0.05;
                tp.waitTimer -= dt;
                if (tp.waitTimer <= 0) {
                  const roll = Math.random();
                  if (curWeather !== 'night' && b.petTimer <= 0 && (tp.roamCountSinceFlight >= 2 || roll < 0.52)) {
                    const pick = Math.random();
                    if (HABITAT_FIXTURES_VISIBLE && pick < 0.34) {
                      sendBirdToSwingInternal();
                    } else if (HABITAT_FIXTURES_VISIBLE && pick < 0.62) {
                      sendBirdToStandInternal();
                    } else if (HABITAT_FIXTURES_VISIBLE && pick < 0.86 && (curCageFood > 0 || curCageWater > 0)) {
                      sendBirdToCageInternal();
                    } else {
                      const path = planFlightPath(b.x, b.y, undefined, undefined, groundZone);
                      const firstNode = path[1] ?? path[0] ?? { x: b.x, y: b.y };
                      b.facing = firstNode.x >= b.x ? 1 : -1;
                      propsRef.current.onBirdFly?.();
                    }
                  } else {
                    // Stroll gently within the painted grass clearing / braided rug
                    const spanX = Math.max(0.06, groundZone.maxX - groundZone.minX - 0.04);
                    const spanY = Math.max(0.02, groundZone.maxBirdY - groundZone.minBirdY);
                    tp.x = groundZone.minX + 0.02 + Math.random() * spanX;
                    tp.y = groundZone.minBirdY + Math.random() * spanY;
                    tp.waitTimer = 2.4 + Math.random() * 3.0;
                    tp.roamCountSinceFlight += 1;
                  }
                }
              }
            }
          }
        }

        // Update particles
        const parts = particlesRef.current;
        for (let i = parts.length - 1; i >= 0; i--) {
          const p = parts[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            parts.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += (p.kind === 'bubble' || p.kind === 'heart' ? -18 : 22) * dt;
          p.rotation += p.vr * dt;
        }

        // --- RENDER ---
        ctx.clearRect(0, 0, w, h);
        const hasLamp = curDecor.includes('lamp');
        const fade = weatherFadeRef.current;
        if (fade.current !== curWeather || fade.theme !== curTheme || fade.isPortrait !== isPortrait) {
          fade.prev = fade.current;
          fade.current = curWeather;
          fade.theme = curTheme;
          fade.isPortrait = isPortrait;
          fade.alpha = 0;
        }
        if (fade.alpha < 1) {
          fade.alpha = Math.min(1, fade.alpha + dt * 2.2);
        }
        const curThemeMap = sceneImagesRef.current[curTheme]?.[orient] ?? {};
        const curImg = curThemeMap[fade.current] ?? null;
        const prevImg = curThemeMap[fade.prev] ?? curImg;
        const isForest = curTheme === 'forest';
        const drewArt = drawIllustratedSanctuaryBackdrop(
          ctx,
          w,
          h,
          time,
          curWeather,
          hasLamp,
          curImg,
          prevImg,
          fade.alpha,
          isForest
        );
        if (!drewArt) {
          drawSanctuaryBackground(ctx, w, h, time, curWeather, hasLamp);
        }

        // Background/wall/window/hanging decor behind bird
        const decorScale = Math.max(46, Math.min(84, unit * 0.11));
        const visibleDecor = curDecor.filter((id) => !HIDDEN_DECOR_IDS.includes(id));
        const backDecors = visibleDecor.filter((id) => {
          const m = DECOR_LIST.find((d) => d.id === id);
          return m && m.zone !== 'floor';
        });
        const floorDecors = visibleDecor.filter((id) => {
          const m = DECOR_LIST.find((d) => d.id === id);
          return m && m.zone === 'floor';
        });

        backDecors.forEach((id) => {
          const pos = getDecorPos(id);
          drawDecorItem(ctx, id, pos.x * w, pos.y * h, decorScale, time, curWeather, curTool === 'decor');
        });

        // Permanent habitat fixtures: faux branch tree (boughs that hold everything),
        // the hidden vine swing, the perch stand, and the luxury hanging cage back layer.
        if (showFixtures) {
          drawSanctuaryTree(ctx, fixtures.tree, propImagesRef.current, time);
          drawAerialSwing(
            ctx,
            fixtures.swing,
            propImagesRef.current.swing,
            fixtureHighlightRef.current.kind === 'swing',
            time
          );
          drawTreeForegroundAccents(ctx, fixtures.tree, time);
          drawPerchStand(
            ctx,
            fixtures.stand,
            propImagesRef.current.stand,
            fixtureHighlightRef.current.kind === 'stand'
          );
          drawBirdcageBack(
            ctx,
            fixtures.cage,
            curCageFood,
            curCageWater,
            time,
            propImagesRef.current.cage
          );
        }

        // Show subtle anchor hints when in decor mode
        if (curTool === 'decor') {
          ctx.save();
          ctx.fillStyle = 'rgba(250, 244, 232, 0.72)';
          ctx.strokeStyle = PALETTE.sage;
          ctx.lineWidth = 1.5;
          DECOR_LIST.forEach((d) => {
            if (!curDecor.includes(d.id) || HIDDEN_DECOR_IDS.includes(d.id)) return;
            const pos = getDecorPos(d.id);
            ctx.beginPath();
            ctx.arc(pos.x * w, pos.y * h + decorScale * 0.52, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
          ctx.restore();
        }

        // Floor decors sorted by Y behind bird
        floorDecors
          .filter((id) => getDecorPos(id).y <= b.y)
          .forEach((id) => {
            const pos = getDecorPos(id);
            drawDecorItem(ctx, id, pos.x * w, pos.y * h, decorScale, time, curWeather, curTool === 'decor');
          });

        // Biome-aware ground feeding area highlight when feed tool active
        if (curTool === 'feed' && !curLevel) {
          const feedX = groundZone.minX * w;
          const feedY = Math.max(0.68, groundZone.minFootY - 0.012) * h;
          const feedW = (groundZone.maxX - groundZone.minX) * w;
          const feedH = Math.max(36, (groundZone.maxFootY - groundZone.minFootY + 0.024) * h);
          ctx.save();
          ctx.strokeStyle = isForest ? 'rgba(116, 162, 98, 0.58)' : 'rgba(127, 169, 123, 0.48)';
          ctx.fillStyle = isForest ? 'rgba(232, 244, 206, 0.16)' : 'rgba(243, 231, 210, 0.16)';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.roundRect?.(feedX, feedY, feedW, feedH, 18);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Food pellets — sit cleanly on the grass/rug plane, and nudge gently to the beak tip during low-peck frames
        {
          const eatBirdPx = Math.max(66, Math.min(118, unit * 0.155));
          const { isChick: chickNow, drawH: eatDrawH } = getGreyBabyMetrics(eatBirdPx, b.growthStage, 'eat');
          const eatSeq = [0, 1, 1, 2, 2, 3];
          const eatFrame = eatSeq[Math.floor(b.animTime * 5.2) % eatSeq.length];
          const beakCellDx = chickNow ? 168 : 178;
          // Frame 1 dips beak right to the grass line (-10/512); lifted chewing frames raise the crumb slightly (-96/512)
          const beakCellDy = eatFrame === 1 ? -10 : eatFrame === 0 ? -68 : -96;
          const feetY = b.y * h + eatBirdPx * 0.54;
          const peckingId = b.mood === 'peck' && eatStartRef.current ? eatStartRef.current.pelletId : null;
          pelletsRef.current.forEach((pellet) => {
            if (pellet.id === peckingId && eatStartRef.current && now - eatStartRef.current.startedAt > 180) {
              const bx = b.x * w + b.facing * (beakCellDx / 512) * eatDrawH;
              const by = feetY + (beakCellDy / 512) * eatDrawH;
              drawFoodPellet(ctx, { ...pellet, x: bx / w, y: by / h }, w, h);
            } else {
              drawFoodPellet(ctx, pellet, w, h);
            }
          });
        }

        const birdInCage =
          tp.activity === 'in_cage_eat' || tp.activity === 'in_cage_drink';

        // If bird is NOT inside the cage, draw the cage front bars BEFORE the bird so flying in front looks right
        if (showFixtures && !birdInCage) {
          drawBirdcageFront(
            ctx,
            fixtures.cage,
            curCageFood,
            curCageWater,
            time,
            fixtureHighlightRef.current.kind === 'cage',
            propImagesRef.current.cage
          );
        }

        // Grey Baby! (Slightly cozy compact scale when comfortably inside the birdcage)
        if (!curHideBird) {
          const baseBirdSize = Math.max(66, Math.min(118, unit * 0.155));
          const birdSize = birdInCage ? baseBirdSize * 0.82 : baseBirdSize;
          drawGreyBaby(ctx, b.x * w, b.y * h, birdSize, time, b, birdSpritesRef.current);
        }

        // When Grey Baby is inside the cage eating or drinking, draw front bars & open door AFTER bird for real 3D enclosure!
        if (showFixtures && birdInCage) {
          drawBirdcageFront(
            ctx,
            fixtures.cage,
            curCageFood,
            curCageWater,
            time,
            fixtureHighlightRef.current.kind === 'cage',
            propImagesRef.current.cage
          );
        }

        // Floor decors in front of bird
        floorDecors
          .filter((id) => getDecorPos(id).y > b.y)
          .forEach((id) => {
            const pos = getDecorPos(id);
            drawDecorItem(ctx, id, pos.x * w, pos.y * h, decorScale, time, curWeather, curTool === 'decor');
          });

        // Particles on top
        particlesRef.current.forEach((p) => drawParticle(ctx, p));

        animId = window.requestAnimationFrame(frame);
      };

      animId = window.requestAnimationFrame(frame);
      return () => {
        window.cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return { px: 0, py: 0, nx: 0, ny: 0, w: 1, h: 1 };
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      return { px, py, nx: px / rect.width, ny: py / rect.height, w: rect.width, h: rect.height };
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const { px, py, nx, ny, w, h } = getCanvasPoint(e);
      const {
        toolMode: curTool,
        enabledDecor: curDecor,
        decorPositions: curPos,
        activeLevel: curLevel,
        cageFood: curCageFood,
        cageWater: curCageWater,
      } = propsRef.current;

      // Decor drag hit test
      if (curTool === 'decor' && !curLevel) {
        const hitRadius = Math.max(44, Math.min(w, h) * 0.08);
        for (let i = curDecor.length - 1; i >= 0; i--) {
          const id = curDecor[i];
          if (HIDDEN_DECOR_IDS.includes(id)) continue;
          const meta = DECOR_LIST.find((d) => d.id === id);
          const pos = curPos[id] || (meta ? { x: meta.defaultX, y: meta.defaultY } : { x: 0.5, y: 0.5 });
          if (Math.hypot(px - pos.x * w, py - pos.y * h) <= hitRadius) {
            draggingDecorRef.current = id;
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            return;
          }
        }
      }

      const fixtures = getSanctuaryFixtureLayout(w, h, swingPhysicsRef.current.angle);
      const groundZone = resolveActiveGroundZone(w, h);

      // In feed mode: clicking the cage food/water bowl refills it directly; otherwise drops pellets on the real ground!
      if (curTool === 'feed' && !curLevel) {
        if (
          HABITAT_FIXTURES_VISIBLE &&
          Math.hypot(px - fixtures.cage.foodBowlX, py - fixtures.cage.foodBowlY) <= fixtures.cage.bowlHitRadius * 1.15
        ) {
          propsRef.current.onRefillCageFood?.();
          return;
        }
        if (
          HABITAT_FIXTURES_VISIBLE &&
          Math.hypot(px - fixtures.cage.waterBowlX, py - fixtures.cage.waterBowlY) <= fixtures.cage.bowlHitRadius * 1.15
        ) {
          propsRef.current.onRefillCageWater?.();
          return;
        }

        // Clamp strictly onto the active painting's grass lawn / braided rug so food never lands in mid-air or on the tent!
        const clampedX = clampNorm(nx, groundZone.minX + 0.015, groundZone.maxX - 0.015);
        const clampedY = clampNorm(ny, groundZone.minFootY + 0.008, groundZone.maxFootY - 0.008);
        const paletteChoices: { color: string; kind: FoodPellet['kind'] }[] = [
          { color: '#E8BC66', kind: 'seed' },
          { color: '#EE955B', kind: 'carrot' },
          { color: '#7FA97B', kind: 'broccoli' },
        ];
        if (pelletsRef.current.length > 14) {
          pelletsRef.current.splice(0, 3);
        }
        for (let i = 0; i < 3; i++) {
          const pick = paletteChoices[(nextPelletId.current + i) % paletteChoices.length];
          pelletsRef.current.push({
            id: nextPelletId.current++,
            x: clampNorm(clampedX + (Math.random() - 0.5) * 0.048, groundZone.minX + 0.01, groundZone.maxX - 0.01),
            y: clampNorm(clampedY + (Math.random() - 0.5) * 0.022, groundZone.minFootY + 0.004, groundZone.maxFootY - 0.004),
            color: pick.color,
            kind: pick.kind,
            size: 5 + Math.random() * 2.2,
            createdAt: performance.now(),
          });
        }
        spawnParticles(clampedX * w, clampedY * h, 4, 'sparkle', ['#F4D078', '#A5C79E'], 30);
        return;
      }

      // Check petting Grey Baby directly
      const b = birdRef.current;
      const birdPx = b.x * w;
      const birdPy = b.y * h;
      const birdHit = Math.max(58, Math.min(w, h) * 0.125);
      if (Math.hypot(px - birdPx, py - birdPy) <= birdHit) {
        b.petTimer = 1.65;
        if (targetPosRef.current.activity === 'on_swing') {
          // Gentle playful push on the swing when petting Grey Baby on the swing!
          swingPhysicsRef.current.vel += (swingPhysicsRef.current.vel >= 0 ? 1 : -1) * 0.95;
        }
        spawnParticles(birdPx, birdPy - 28, 7, 'heart', ['#E88A7D', '#F3B49F', '#E9BA63'], 58);
        propsRef.current.onPetBird();
        return;
      }

      // Interactive sanctuary fixtures in normal habitat mode
      if (curTool === 'pet' && !curLevel) {
        // Fixture hit tests only exist while the painted props are shown
        if (HABITAT_FIXTURES_VISIBLE) {
        // 1) Aerial Swing hit test -> beckon Grey Baby to fly up & swing!
        if (Math.hypot(px - fixtures.swing.barX, py - fixtures.swing.barY) <= fixtures.swing.hitRadius) {
          sendBirdToSwingInternal();
          propsRef.current.onNotify?.('灰宝宝正展翅飞上空中秋千荡秋千呢~');
          return;
        }

        // 2) Wooden Perch Stand hit test -> fly up & perch on the stand!
        const sr = fixtures.stand.hitRect;
        if (px >= sr.x && px <= sr.x + sr.w && py >= sr.y && py <= sr.y + sr.h) {
          sendBirdToStandInternal();
          propsRef.current.onNotify?.('灰宝宝飞到原木站架上歇脚看风景啦~');
          return;
        }

        // 3) Birdcage food bowl / water bowl / cage body hit test
        const cr = fixtures.cage.hitRect;
        if (px >= cr.x && px <= cr.x + cr.w && py >= cr.y && py <= cr.y + cr.h) {
          const distFood = Math.hypot(px - fixtures.cage.foodBowlX, py - fixtures.cage.foodBowlY);
          const distWater = Math.hypot(px - fixtures.cage.waterBowlX, py - fixtures.cage.waterBowlY);
          if (distFood <= fixtures.cage.bowlHitRadius * 1.1) {
            if (curCageFood < 40) {
              propsRef.current.onRefillCageFood?.();
            } else {
              sendBirdToCageInternal('eat');
              propsRef.current.onNotify?.('灰宝宝飞进鸟笼，开心地去吃香喷喷的谷物啦~');
            }
            return;
          }
          if (distWater <= fixtures.cage.bowlHitRadius * 1.1) {
            if (curCageWater < 40) {
              propsRef.current.onRefillCageWater?.();
            } else {
              sendBirdToCageInternal('drink');
              propsRef.current.onNotify?.('灰宝宝飞进鸟笼，低头喝几口清凉的山泉水~');
            }
            return;
          }
          // Clicking anywhere else on the birdcage invites Grey Baby inside to eat or drink
          sendBirdToCageInternal();
          return;
        }

        }

        // 4) Open air or grass/rug ground tap -> free flight or grounded stroll
        const tp = targetPosRef.current;
        if (ny >= 0.16 && ny <= Math.min(0.60, groundZone.minFootY - 0.12)) {
          const flyX = Math.max(0.16, Math.min(0.84, nx));
          const flyY = Math.max(0.22, Math.min(0.54, ny));
          planFlightPath(b.x, b.y, flyX, flyY, groundZone);
          b.facing = flyX >= b.x ? 1 : -1;
          spawnParticles(flyX * w, flyY * h, 5, 'sparkle', ['#FAF4E8', '#F4C96B'], 36);
          propsRef.current.onBirdFly?.();
        } else if (ny > groundZone.minFootY - 0.12 && ny <= 0.94) {
          const walkFootX = clampNorm(nx, groundZone.minX + 0.015, groundZone.maxX - 0.015);
          const walkFootY = clampNorm(ny, groundZone.minFootY, groundZone.maxFootY);
          const walkBirdPos = footPxToBirdNorm(walkFootX * w, walkFootY * h, w, h);
          tp.activity = 'floor';
          tp.x = clampNorm(walkBirdPos.x, groundZone.minX, groundZone.maxX);
          tp.y = clampNorm(walkBirdPos.y, groundZone.minBirdY, groundZone.maxBirdY);
          tp.isLanding = b.y < groundZone.minBirdY - 0.015;
          tp.airHopsLeft = 0;
          tp.waitTimer = 2.6;
          spawnParticles(walkFootX * w, walkFootY * h, 3, 'ring', ['#7FA97B'], 12);
        }
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!draggingDecorRef.current) return;
      const { nx, ny } = getCanvasPoint(e);
      const id = draggingDecorRef.current;
      const meta = DECOR_LIST.find((d) => d.id === id);
      const minY = meta?.zone === 'floor' ? 0.58 : 0.14;
      const maxY = meta?.zone === 'floor' ? 0.84 : 0.56;
      propsRef.current.onMoveDecor(id, {
        x: Math.max(0.08, Math.min(0.92, nx)),
        y: Math.max(minY, Math.min(maxY, ny)),
      });
    };

    const handlePointerUp = () => {
      draggingDecorRef.current = null;
    };

    return (
      <canvas
        ref={canvasRef}
        className="sanctuary-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          cursor: toolMode === 'feed' ? 'crosshair' : toolMode === 'decor' ? 'grab' : 'pointer',
        }}
      />
    );
  }
);

SanctuaryCanvas.displayName = 'SanctuaryCanvas';
