import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { DECOR_LIST } from '../data/levels';
import { DecorId, LevelData, ToolMode, WeatherMode } from '../types/game';
import {
  BirdRenderState,
  drawDecorItem,
  drawFoodPellet,
  drawGreyBaby,
  drawIllustratedSanctuaryBackdrop,
  drawParticle,
  drawSanctuaryBackground,
  FloatingParticle,
  FoodPellet,
  GreyBabySprites,
  PALETTE,
} from '../canvas/sanctuaryArt';

const SCENE_IMAGE_PATHS: Record<WeatherMode, string> = {
  morning: './assets/scene-morning.png',
  afternoon: './assets/scene-afternoon.png',
  rain: './assets/scene-rain.png',
  sunset: './assets/scene-sunset.png',
  night: './assets/scene-night.png',
};

const BIRD_SPRITE_PATHS = {
  chick: './assets/greybaby-chick.png',
  adult: './assets/greybaby-adult.png',
} as const;

export interface SanctuaryCanvasHandle {
  triggerHealBurst: (effect: LevelData['healEffect']) => void;
  triggerWrongShiver: () => void;
  capturePostcardDataUrl: () => string | null;
}

interface SanctuaryCanvasProps {
  weather: WeatherMode;
  growthStage: number;
  toolMode: ToolMode;
  enabledDecor: DecorId[];
  decorPositions: Partial<Record<DecorId, { x: number; y: number }>>;
  activeLevel: LevelData | null;
  levelOutcome: 'choosing' | 'correct' | 'wrong';
  hideBird?: boolean;
  onPetBird: () => void;
  onFeedBird: () => void;
  onMoveDecor: (id: DecorId, pos: { x: number; y: number }) => void;
}

export const SanctuaryCanvas = React.forwardRef<SanctuaryCanvasHandle, SanctuaryCanvasProps>(
  (
    {
      weather,
      growthStage,
      toolMode,
      enabledDecor,
      decorPositions,
      activeLevel,
      levelOutcome,
      hideBird = false,
      onPetBird,
      onFeedBird,
      onMoveDecor,
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const propsRef = useRef({
      weather,
      growthStage,
      toolMode,
      enabledDecor,
      decorPositions,
      activeLevel,
      levelOutcome,
      hideBird,
      onPetBird,
      onFeedBird,
      onMoveDecor,
    });
    propsRef.current = {
      weather,
      growthStage,
      toolMode,
      enabledDecor,
      decorPositions,
      activeLevel,
      levelOutcome,
      hideBird,
      onPetBird,
      onFeedBird,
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
      blinkTimer: 2.2,
      headTilt: 0,
      celebrateTimer: 0,
      wrongShiverTimer: 0,
    });

    const targetPosRef = useRef<{ x: number; y: number; waitTimer: number }>({
      x: 0.5,
      y: 0.79,
      waitTimer: 1.8,
    });
    const pelletsRef = useRef<FoodPellet[]>([]);
    const particlesRef = useRef<FloatingParticle[]>([]);
    const nextPelletId = useRef(1);
    const draggingDecorRef = useRef<DecorId | null>(null);
    const sceneImagesRef = useRef<Partial<Record<WeatherMode, HTMLImageElement>>>({});
    const birdSpritesRef = useRef<GreyBabySprites>({});
    const weatherFadeRef = useRef<{ current: WeatherMode; prev: WeatherMode; alpha: number }>({
      current: weather,
      prev: weather,
      alpha: 1,
    });

    // Preload all 5 Feather Land illustrated sanctuary scenes and user-styled Grey Baby sprites
    useEffect(() => {
      (Object.keys(SCENE_IMAGE_PATHS) as WeatherMode[]).forEach((mode) => {
        if (sceneImagesRef.current[mode]) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = SCENE_IMAGE_PATHS[mode];
        sceneImagesRef.current[mode] = img;
      });
      if (!birdSpritesRef.current.chick) {
        const chickImg = new Image();
        chickImg.decoding = 'async';
        chickImg.src = BIRD_SPRITE_PATHS.chick;
        birdSpritesRef.current.chick = chickImg;
      }
      if (!birdSpritesRef.current.adult) {
        const adultImg = new Image();
        adultImg.decoding = 'async';
        adultImg.src = BIRD_SPRITE_PATHS.adult;
        birdSpritesRef.current.adult = adultImg;
      }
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

        const { weather: curWeather, growthStage: curStage, toolMode: curTool, enabledDecor: curDecor, activeLevel: curLevel, levelOutcome: curOutcome, hideBird: curHideBird } =
          propsRef.current;

        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        const unit = Math.min(w, h);

        // Update bird AI & state
        const b = birdRef.current;
        b.growthStage = curStage;
        if (b.petTimer > 0) b.petTimer = Math.max(0, b.petTimer - dt);
        if (b.celebrateTimer > 0) b.celebrateTimer = Math.max(0, b.celebrateTimer - dt);
        if (b.wrongShiverTimer > 0) b.wrongShiverTimer = Math.max(0, b.wrongShiverTimer - dt);

        b.blinkTimer -= dt;
        if (b.blinkTimer <= -0.15) {
          b.blinkTimer = 2.4 + Math.random() * 3.4;
        }

        const inLevelChoosing = Boolean(curLevel && curOutcome !== 'correct');
        b.symptomKey = inLevelChoosing && curLevel ? curLevel.symptomKey : null;

        if (b.celebrateTimer > 0) {
          b.mood = 'celebrate';
          b.headTilt = Math.sin(time * 7) * 0.12;
          if (!curLevel && b.y < 0.74) {
            b.y += (0.79 - b.y) * Math.min(1, dt * 4);
          }
        } else if (inLevelChoosing) {
          // Gently focus bird in upper-center clear zone during diagnosis
          const focusX = 0.5;
          const focusY = w < 640 ? 0.34 : 0.44;
          b.x += (focusX - b.x) * Math.min(1, dt * 4.5);
          b.y += (focusY - b.y) * Math.min(1, dt * 4.5);
          b.mood = 'sick';
          b.headTilt = Math.sin(time * 1.5) * 0.06;
        } else {
          // Return smoothly to cozy braided rug if coming back from diagnosis
          if (b.y < 0.72) {
            b.y += (0.79 - b.y) * Math.min(1, dt * 5);
          }
          // Free cozy habitat roaming or eating food pellets
          const pellets = pelletsRef.current;
          if (pellets.length > 0) {
            const nearest = pellets[0];
            const dx = nearest.x - b.x;
            const dy = nearest.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dx !== 0) b.facing = dx >= 0 ? 1 : -1;
            if (dist > 0.032) {
              const speed = 0.16;
              b.x += (dx / dist) * speed * dt;
              b.y += (dy / dist) * speed * dt;
              b.mood = 'walk';
              b.hopPhase += dt * 13;
              b.headTilt = 0;
            } else {
              b.mood = 'peck';
              b.headTilt = 0;
              // Finish eating pellet cleanly (fixes Feather Land leftover food issue!)
              if (now - nearest.createdAt > 550) {
                pellets.shift();
                spawnParticles(nearest.x * w, nearest.y * h - 10, 5, 'sparkle', ['#F4C96B', '#7FA97B'], 40);
                propsRef.current.onFeedBird();
              }
            }
          } else {
            // Wander gently across floor & rug
            const tp = targetPosRef.current;
            const dx = tp.x - b.x;
            const dy = tp.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.014) {
              const speed = 0.085;
              b.facing = dx >= 0 ? 1 : -1;
              b.x += (dx / dist) * speed * dt;
              b.y += (dy / dist) * speed * dt;
              b.mood = 'walk';
              b.hopPhase += dt * 10;
              b.headTilt = 0;
            } else {
              b.mood = b.petTimer > 0 ? 'happy' : curWeather === 'night' && tp.waitTimer > 1.2 ? 'sleep' : 'idle';
              b.headTilt = b.petTimer > 0 ? Math.sin(time * 9) * 0.16 : Math.sin(time * 0.9) * 0.05;
              tp.waitTimer -= dt;
              if (tp.waitTimer <= 0) {
                tp.x = 0.28 + Math.random() * 0.44;
                tp.y = 0.74 + Math.random() * 0.11;
                tp.waitTimer = 2.6 + Math.random() * 3.8;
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
        if (fade.current !== curWeather) {
          fade.prev = fade.current;
          fade.current = curWeather;
          fade.alpha = 0;
        }
        if (fade.alpha < 1) {
          fade.alpha = Math.min(1, fade.alpha + dt * 2.2);
        }
        const curImg = sceneImagesRef.current[fade.current] ?? null;
        const prevImg = sceneImagesRef.current[fade.prev] ?? null;
        const drewArt = drawIllustratedSanctuaryBackdrop(
          ctx,
          w,
          h,
          time,
          curWeather,
          hasLamp,
          curImg,
          prevImg,
          fade.alpha
        );
        if (!drewArt) {
          drawSanctuaryBackground(ctx, w, h, time, curWeather, hasLamp);
        }

        // Background/wall/window/hanging decor behind bird
        const decorScale = Math.max(46, Math.min(84, unit * 0.11));
        const backDecors = curDecor.filter((id) => {
          const m = DECOR_LIST.find((d) => d.id === id);
          return m && m.zone !== 'floor';
        });
        const floorDecors = curDecor.filter((id) => {
          const m = DECOR_LIST.find((d) => d.id === id);
          return m && m.zone === 'floor';
        });

        backDecors.forEach((id) => {
          const pos = getDecorPos(id);
          drawDecorItem(ctx, id, pos.x * w, pos.y * h, decorScale, time, curWeather, curTool === 'decor');
        });

        // Show subtle anchor hints when in decor mode
        if (curTool === 'decor') {
          ctx.save();
          ctx.fillStyle = 'rgba(250, 244, 232, 0.72)';
          ctx.strokeStyle = PALETTE.sage;
          ctx.lineWidth = 1.5;
          DECOR_LIST.forEach((d) => {
            if (!curDecor.includes(d.id)) return;
            const pos = getDecorPos(d.id);
            ctx.beginPath();
            ctx.arc(pos.x * w, pos.y * h + decorScale * 0.52, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
          ctx.restore();
        }

        // Floor decors sorted by Y with bird
        floorDecors
          .filter((id) => getDecorPos(id).y <= b.y)
          .forEach((id) => {
            const pos = getDecorPos(id);
            drawDecorItem(ctx, id, pos.x * w, pos.y * h, decorScale, time, curWeather, curTool === 'decor');
          });

        // Wide feeding area subtle highlight when feed tool active
        if (curTool === 'feed' && !curLevel) {
          ctx.save();
          ctx.strokeStyle = 'rgba(127, 169, 123, 0.45)';
          ctx.fillStyle = 'rgba(243, 231, 210, 0.16)';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.roundRect?.(w * 0.16, h * 0.72, w * 0.68, h * 0.16, 20);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Food pellets
        pelletsRef.current.forEach((pellet) => drawFoodPellet(ctx, pellet, w, h));

        // Grey Baby!
        if (!curHideBird) {
          const birdSize = Math.max(66, Math.min(118, unit * 0.155));
          drawGreyBaby(ctx, b.x * w, b.y * h, birdSize, time, b, birdSpritesRef.current);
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
      const { toolMode: curTool, enabledDecor: curDecor, decorPositions: curPos, activeLevel: curLevel } =
        propsRef.current;

      // Decor drag hit test
      if (curTool === 'decor' && !curLevel) {
        const hitRadius = Math.max(44, Math.min(w, h) * 0.08);
        for (let i = curDecor.length - 1; i >= 0; i--) {
          const id = curDecor[i];
          const meta = DECOR_LIST.find((d) => d.id === id);
          const pos = curPos[id] || (meta ? { x: meta.defaultX, y: meta.defaultY } : { x: 0.5, y: 0.5 });
          if (Math.hypot(px - pos.x * w, py - pos.y * h) <= hitRadius) {
            draggingDecorRef.current = id;
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            return;
          }
        }
      }

      // Wide feeding area takes priority in feed mode so clicking anywhere on floor drops food reliably
      if (curTool === 'feed' && !curLevel) {
        const clampedX = Math.max(0.16, Math.min(0.84, nx));
        const clampedY = Math.max(0.73, Math.min(0.86, ny));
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
            x: Math.max(0.16, Math.min(0.84, clampedX + (Math.random() - 0.5) * 0.055)),
            y: Math.max(0.74, Math.min(0.86, clampedY + (Math.random() - 0.5) * 0.03)),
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
      const birdHit = Math.max(66, Math.min(w, h) * 0.14);
      if (Math.hypot(px - birdPx, py - birdPy) <= birdHit) {
        b.petTimer = 1.65;
        spawnParticles(birdPx, birdPy - 28, 7, 'heart', ['#E88A7D', '#F3B49F', '#E9BA63'], 58);
        propsRef.current.onPetBird();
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
