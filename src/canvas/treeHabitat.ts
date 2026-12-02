/**
 * Sanctuary habitat props, image-driven edition.
 *
 * Every prop is a hand-painted watercolor illustration (generated art, magenta-keyed to
 * transparent PNG) laid out so it physically hangs from the branch tree:
 *
 *   · tree-trunk.png  — dried branch trunk standing on the floor
 *   · tree-bough.png  — long bough crossing the room, holding everything
 *   · vine-swing.png  — the hidden swing: two living vines + a mossy twig
 *   · birdcage.png    — ornate brass hanging cage with open door and two bowls
 *   · perch-stand.png — natural branch perch stand on a turned plinth
 *
 * All interaction anchors (feet landing points, hit rects, bowl centres) are derived from
 * the same layout maths, so gameplay stays exact while the art is painted.
 */

/**
 * Master switch for the painted habitat props (tree, bough, vine swing, hanging cage,
 * perch stand). Set to false to present the bare, clean room.
 */
export const HABITAT_FIXTURES_VISIBLE = false;

/* ---------------------------------------------------------------- layout */

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SanctuaryFixtureLayout {
  tree: {
    baseX: number;
    baseY: number;
    trunkW: number;
    trunkRect: Rect;
    boughRect: Rect;
    /** bough centre-line y at a given view x (used to hang things off the branch) */
    boughYAt: (viewX: number) => number;
    swingAnchorX: number;
    swingAnchorY: number;
    cageAnchorX: number;
    cageAnchorY: number;
    swayPhase: number;
  };
  stand: {
    baseX: number;
    baseY: number;
    perchX: number;
    perchY: number;
    barHalfW: number;
    rect: Rect;
    hitRect: Rect;
  };
  swing: {
    anchorX: number;
    anchorY: number;
    ropeLen: number;
    barHalfW: number;
    barX: number;
    barY: number;
    angle: number;
    hitRadius: number;
    rect: Rect;
  };
  cage: {
    cx: number;
    baseY: number;
    w: number;
    h: number;
    floorY: number;
    doorCenterX: number;
    doorCenterY: number;
    foodBowlX: number;
    foodBowlY: number;
    waterBowlX: number;
    waterBowlY: number;
    eatStandX: number;
    drinkStandX: number;
    bowlHitRadius: number;
    rect: Rect;
    hitRect: Rect;
    /** band (in view pixels) where the front bars must be redrawn over the bird */
    barsBand: { y0: number; y1: number };
  };
}

/* --- fractions measured from the painted PNGs (content, after magenta keying) --- */
const TRUNK_ASPECT = 600 / 1337;
const BOUGH_ASPECT = 787 / 1471;
const CAGE_ASPECT = 1467 / 717;
const CAGE_BODY_L = 0.091;
const CAGE_BODY_R = 0.781;
const CAGE_CHAIN_X = 0.46;
const CAGE_DOME_TOP = 0.082;
const CAGE_BAND_Y = 0.409;
const CAGE_TRAY_TOP = 0.763;
const CAGE_TRAY_BOTTOM = 0.83;
const CAGE_FOOD_BOWL = { x: 0.314, y: 0.842, rx: 0.0467, ry: 0.0082 };
const CAGE_WATER_BOWL = { x: 0.551, y: 0.842, rx: 0.0467, ry: 0.0082 };
const STAND_ASPECT = 833 / 1053;
const STAND_BAR_TOP = 0.237;
const STAND_BAR_L = 0.2;
const STAND_BAR_R = 0.93;
const SWING_ASPECT = 531 / 902;
const SWING_BAR_TOP = 0.867;
const SWING_BAR_L = 0.235;
const SWING_BAR_R = 0.76;

/** bough centre-line in image fractions (approximated from the painting) */
function boughCentre(fx: number): number {
  const t = Math.max(0, Math.min(1, fx));
  return 0.28 + 0.34 * t;
}

export function getSanctuaryFixtureLayout(
  w: number,
  h: number,
  swingAngle: number
): SanctuaryFixtureLayout {
  const unit = Math.min(w, h);
  const isCompact = w < 640;

  /* ---------------- the bough: spans most of the room, hung with props ---------------- */
  const boughW = w * (isCompact ? 0.84 : 0.72);
  const boughH = boughW * BOUGH_ASPECT;
  const boughX = w * (isCompact ? 0.19 : 0.36);

  const swingAnchorX = w * (isCompact ? 0.5 : 0.505);
  const swingAnchorY = h * (isCompact ? 0.212 : 0.2);

  const swingFx = (swingAnchorX - boughX) / boughW;
  const boughY = swingAnchorY - boughCentre(swingFx) * boughH;
  const boughRect: Rect = { x: boughX, y: boughY, w: boughW, h: boughH };
  const boughYAt = (viewX: number) => boughRect.y + boughCentre((viewX - boughRect.x) / boughRect.w) * boughRect.h;

  /* ---------------- the trunk standing on the floor ---------------- */
  const baseX = w * (isCompact ? 0.9 : 0.905);
  const baseY = h * (isCompact ? 0.868 : 0.874);
  const branchAtTrunk = boughYAt(baseX);
  const trunkTopY = branchAtTrunk - h * 0.02;
  const trunkH = Math.max(0, baseY - trunkTopY);
  const trunkW = Math.min(trunkH * TRUNK_ASPECT * 0.76, w * (isCompact ? 0.15 : 0.17));
  const trunkRect: Rect = { x: baseX - trunkW * 0.5, y: trunkTopY, w: trunkW, h: trunkH };

  /* ---------------- the hidden vine swing ---------------- */
  const swingRopeLen = h * (isCompact ? 0.2 : 0.255);
  const swingDisplayH = swingRopeLen / SWING_BAR_TOP;
  const swingDisplayW = swingDisplayH * SWING_ASPECT;
  const swingRect: Rect = {
    x: swingAnchorX - swingDisplayW * 0.5,
    y: swingAnchorY,
    w: swingDisplayW,
    h: swingDisplayH,
  };
  const swingBarHalfW = swingDisplayW * ((SWING_BAR_R - SWING_BAR_L) / 2);
  const swingBarX = swingAnchorX + Math.sin(swingAngle) * swingRopeLen;
  const swingBarY = swingAnchorY + Math.cos(swingAngle) * swingRopeLen;

  /* ---------------- the hanging luxury cage ---------------- */
  const cageDisplayH = h * (isCompact ? 0.34 : 0.42);
  const cageDisplayW = cageDisplayH / CAGE_ASPECT;
  const cageCx = w * (isCompact ? 0.665 : 0.762);
  const cageAnchorX = cageCx + w * 0.004;
  const cageAnchorY = h * (isCompact ? 0.235 : 0.268);
  const cageRect: Rect = {
    x: cageAnchorX - cageDisplayW * CAGE_CHAIN_X,
    y: cageAnchorY,
    w: cageDisplayW,
    h: cageDisplayH,
  };
  const cageFloorY = cageRect.y + CAGE_TRAY_TOP * cageDisplayH;
  const cageBaseY = cageRect.y + CAGE_TRAY_BOTTOM * cageDisplayH;
  const cageBodyW = cageDisplayW * (CAGE_BODY_R - CAGE_BODY_L);

  const foodBowlX = cageRect.x + CAGE_FOOD_BOWL.x * cageDisplayW;
  const foodBowlY = cageRect.y + CAGE_FOOD_BOWL.y * cageDisplayH;
  const waterBowlX = cageRect.x + CAGE_WATER_BOWL.x * cageDisplayW;
  const waterBowlY = cageRect.y + CAGE_WATER_BOWL.y * cageDisplayH;

  /* ---------------- the perch stand on the left floor ---------------- */
  const standBaseX = w * (isCompact ? 0.16 : 0.182);
  const standBaseY = h * (isCompact ? 0.795 : 0.806);
  const standBarHalfTarget = Math.max(38, Math.min(66, unit * 0.086));
  // derive the drawn height so the painted perch bar lands exactly on standPerchY
  const standH = Math.max(110, Math.min(230, unit * (isCompact ? 0.31 : 0.26)));
  const standDisplayH = standH / (1 - STAND_BAR_TOP);
  const standDisplayW = standDisplayH * STAND_ASPECT;
  const standPerchY = standBaseY - standH;
  const standRect: Rect = {
    x: standBaseX - standDisplayW * 0.5,
    y: standPerchY - STAND_BAR_TOP * standDisplayH,
    w: standDisplayW,
    h: standDisplayH,
  };
  const standBarHalfW = ((STAND_BAR_R - STAND_BAR_L) / 2) * standDisplayW;
  const barHalfW = Math.min(standBarHalfW, standBarHalfTarget * 1.35);

  return {
    tree: {
      baseX,
      baseY,
      trunkW,
      trunkRect,
      boughRect,
      boughYAt,
      swingAnchorX,
      swingAnchorY,
      cageAnchorX,
      cageAnchorY,
      swayPhase: 0,
    },
    stand: {
      baseX: standBaseX,
      baseY: standBaseY,
      perchX: standBaseX,
      perchY: standPerchY,
      barHalfW,
      rect: standRect,
      hitRect: {
        x: standRect.x,
        y: standRect.y,
        w: standRect.w,
        h: standRect.h,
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
      hitRadius: Math.max(46, swingBarHalfW * 1.6),
      rect: swingRect,
    },
    cage: {
      cx: cageCx,
      baseY: cageBaseY,
      w: cageBodyW,
      h: cageDisplayH,
      floorY: cageFloorY,
      doorCenterX: cageRect.x + CAGE_BODY_R * cageDisplayW * 0.9,
      doorCenterY: cageRect.y + (CAGE_BAND_Y + CAGE_TRAY_TOP) * 0.5 * cageDisplayH,
      foodBowlX,
      foodBowlY,
      waterBowlX,
      waterBowlY,
      eatStandX: foodBowlX + cageBodyW * 0.26,
      drinkStandX: waterBowlX - cageBodyW * 0.2,
      bowlHitRadius: Math.max(20, cageBodyW * 0.3),
      rect: cageRect,
      hitRect: {
        x: cageRect.x,
        y: cageRect.y,
        w: cageRect.w,
        h: cageRect.h,
      },
      barsBand: {
        y0: cageRect.y + CAGE_BAND_Y * cageDisplayH,
        y1: cageRect.y + (CAGE_TRAY_TOP - 0.005) * cageDisplayH,
      },
    },
  };
}

/* ---------------------------------------------------------------- painting */

export interface PropImages {
  trunk?: HTMLImageElement | null;
  bough?: HTMLImageElement | null;
  cage?: HTMLImageElement | null;
  stand?: HTMLImageElement | null;
  swing?: HTMLImageElement | null;
}

function blit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null | undefined,
  rect: Rect
): boolean {
  if (!img || !img.complete || img.naturalWidth === 0) return false;
  ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h);
  return true;
}

/** Soft warm shadow shaped like the prop, so painted art still sits on the floor. */
function castShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha = 0.22
): void {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 1, x, y, Math.max(rx, ry));
  g.addColorStop(0, `rgba(74, 52, 34, ${alpha})`);
  g.addColorStop(0.65, `rgba(74, 52, 34, ${alpha * 0.55})`);
  g.addColorStop(1, 'rgba(74, 52, 34, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Painted faux tree: the dried trunk on the right plus the bough that crosses the room.
 * The bough breathes very gently so the scene never feels frozen.
 */
export function drawSanctuaryTree(
  ctx: CanvasRenderingContext2D,
  tree: SanctuaryFixtureLayout['tree'],
  imgs: PropImages,
  time: number
): void {
  const { trunkRect, boughRect, baseX, baseY } = tree;

  // Contact shadow under the trunk
  castShadow(ctx, baseX, baseY + 3, tree.trunkW * 1.05, tree.trunkW * 0.2, 0.26);

  // Bough breathes a hair, as if a light breeze moves the room
  const sway = Math.sin(time * 0.55) * 1.6;
  ctx.save();
  blit(ctx, imgs.trunk, trunkRect);
  ctx.translate(boughRect.x + boughRect.w * 0.5, boughRect.y);
  ctx.rotate(Math.sin(time * 0.5) * 0.0018);
  blit(ctx, imgs.bough, {
    x: -boughRect.w * 0.5 + sway,
    y: 0,
    w: boughRect.w,
    h: boughRect.h,
  });
  ctx.restore();
}

/**
 * The hidden swing: rotates the painted vine-and-twig prop around its knot so the
 * pendulum physics, bird landing point and artwork all stay in lockstep.
 */
export function drawAerialSwing(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['swing'],
  img: HTMLImageElement | null | undefined,
  highlight = false,
  time = 0
): void {
  const { anchorX, anchorY, angle, rect, barHalfW } = layout;

  ctx.save();
  ctx.translate(anchorX, anchorY);
  ctx.rotate(-angle);

  // tiny breeze shiver on top of the real swing angle
  const shiver = Math.sin(time * 1.6) * 0.006;
  ctx.rotate(shiver);

  if (highlight) {
    ctx.save();
    ctx.strokeStyle = 'rgba(233, 186, 99, 0.72)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.ellipse(0, layout.ropeLen, barHalfW * 1.15, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  blit(ctx, img, { x: -rect.w / 2, y: 0, w: rect.w, h: rect.h });
  ctx.restore();
}

/** Painted branch perch stand with its plinth resting on the floor. */
export function drawPerchStand(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['stand'],
  img: HTMLImageElement | null | undefined,
  highlight = false
): void {
  castShadow(ctx, layout.baseX, layout.baseY + 2, layout.rect.w * 0.36, layout.rect.w * 0.1, 0.26);

  if (highlight) {
    ctx.save();
    ctx.strokeStyle = 'rgba(233, 186, 99, 0.75)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.ellipse(layout.perchX, layout.perchY, layout.barHalfW * 1.1, 13, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  blit(ctx, img, layout.rect);
}

/** Porcelain bowl interior with live contents painted over the artwork. */
function drawBowlFill(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  level: number,
  kind: 'food' | 'water',
  time: number
): void {
  const ratio = Math.max(0, Math.min(1, level / 100));

  // repaint the bowl mouth so contents always match the supply
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FDF6E7';
  ctx.fill();
  ctx.strokeStyle = 'rgba(150, 116, 74, 0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();

  if (ratio > 0.03) {
    const scale = 0.4 + ratio * 0.52;
    if (kind === 'food') {
      const g = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
      g.addColorStop(0, '#F6D68C');
      g.addColorStop(1, '#D5A44C');
      ctx.beginPath();
      ctx.ellipse(cx, cy - ry * 0.12, rx * scale, ry * scale * 1.05, 0, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      const specks = Math.max(2, Math.round(ratio * 7));
      const colors = ['#F9E3A6', '#EE965B', '#7FA97B'];
      for (let i = 0; i < specks; i++) {
        const a = (i / specks) * Math.PI * 2 + 0.6;
        ctx.beginPath();
        ctx.arc(
          cx + Math.cos(a) * rx * scale * 0.5,
          cy - ry * 0.12 + Math.sin(a) * ry * scale * 0.4,
          Math.max(0.9, rx * 0.09),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
      }
    } else {
      ctx.beginPath();
      ctx.ellipse(cx, cy - ry * 0.1, rx * scale, ry * scale * 1.02, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(126, 200, 224, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        cx - rx * 0.18 + Math.sin(time * 3.1) * 1.1,
        cy - ry * 0.15,
        rx * scale * 0.34,
        ry * 0.3,
        -0.1,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Hanging paper tags under the cage: live food & water supply. */
function drawSupplyTags(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['cage'],
  foodLevel: number,
  waterLevel: number,
  time: number
): void {
  const { rect } = layout;
  const tagW = Math.max(44, rect.w * 0.4);
  const tagH = 15;
  const tagY = rect.y + rect.h * 0.9;
  const drawTag = (x: number, ratio: number, color: string, kind: 'food' | 'water') => {
    const low = ratio <= 0.25;
    ctx.save();
    ctx.globalAlpha = low ? 0.86 + Math.sin(time * 5.2) * 0.14 : 1;
    ctx.strokeStyle = 'rgba(120, 96, 68, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, rect.y + rect.h * 0.855);
    ctx.lineTo(x, tagY);
    ctx.stroke();

    ctx.fillStyle = low ? '#FFF1E8' : 'rgba(252, 246, 234, 0.95)';
    ctx.strokeStyle = low ? '#E59472' : 'rgba(90, 70, 55, 0.85)';
    ctx.lineWidth = 1.4;
    const r = 7;
    ctx.beginPath();
    ctx.moveTo(x - tagW / 2 + r, tagY);
    ctx.arcTo(x + tagW / 2, tagY, x + tagW / 2, tagY + tagH, r);
    ctx.arcTo(x + tagW / 2, tagY + tagH, x - tagW / 2, tagY + tagH, r);
    ctx.arcTo(x - tagW / 2, tagY + tagH, x - tagW / 2, tagY, r);
    ctx.arcTo(x - tagW / 2, tagY, x + tagW / 2, tagY, r);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    if (kind === 'food') {
      ctx.beginPath();
      ctx.ellipse(x - tagW / 2 + 8, tagY + tagH / 2, 2.8, 3.6, 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(x - tagW / 2 + 8, tagY + 3.4);
      ctx.bezierCurveTo(x - tagW / 2 + 11.2, tagY + 7, x - tagW / 2 + 10.8, tagY + 11.4, x - tagW / 2 + 8, tagY + 11.4);
      ctx.bezierCurveTo(x - tagW / 2 + 5.2, tagY + 11.4, x - tagW / 2 + 4.8, tagY + 7, x - tagW / 2 + 8, tagY + 3.4);
      ctx.fill();
    }

    const barX = x - tagW / 2 + 14;
    const barW = tagW - 18;
    const barY = tagY + 5;
    ctx.fillStyle = '#E7DCC8';
    ctx.fillRect(barX, barY, barW, 5);
    if (ratio > 0.01) {
      ctx.fillStyle = low ? '#E59472' : color;
      ctx.fillRect(barX, barY, Math.max(3, barW * ratio), 5);
    }
    ctx.restore();
  };

  drawTag(layout.foodBowlX, Math.max(0, Math.min(1, foodLevel / 100)), '#DFAF52', 'food');
  drawTag(layout.waterBowlX, Math.max(0, Math.min(1, waterLevel / 100)), '#63B2D2', 'water');
}

/**
 * Cage back layer (whole painted cage, drawn before the bird) + live bowl contents.
 */
export function drawBirdcageBack(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['cage'],
  foodLevel: number,
  waterLevel: number,
  time: number,
  img: HTMLImageElement | null | undefined
): void {
  blit(ctx, img, layout.rect);

  const { rect } = layout;
  const rx = CAGE_FOOD_BOWL.rx * rect.w;
  const ry = CAGE_FOOD_BOWL.ry * rect.h;
  drawBowlFill(ctx, layout.foodBowlX, layout.foodBowlY, rx, ry * 1.5, foodLevel, 'food', time);
  drawBowlFill(ctx, layout.waterBowlX, layout.waterBowlY, rx, ry * 1.5, waterLevel, 'water', time);
}

/**
 * Cage front layer: re-draws only the painted bar band above the tray so Grey Baby sits
 * genuinely inside the cage, plus the live supply tags under the skirt.
 */
export function drawBirdcageFront(
  ctx: CanvasRenderingContext2D,
  layout: SanctuaryFixtureLayout['cage'],
  foodLevel: number,
  waterLevel: number,
  time: number,
  highlight = false,
  img?: HTMLImageElement | null
): void {
  const { rect, barsBand } = layout;

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(rect.x, barsBand.y0, rect.w, barsBand.y1 - barsBand.y0);
    ctx.clip();
    blit(ctx, img, rect);
    ctx.restore();
  }

  if (highlight) {
    ctx.save();
    ctx.strokeStyle = 'rgba(233, 186, 99, 0.7)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.roundRect?.(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4, 20);
    ctx.stroke();
    ctx.restore();
  }

  drawSupplyTags(ctx, layout, foodLevel, waterLevel, time);
}

/** Very soft light haze the bough casts onto the room, painted after the bird. */
export function drawTreeForegroundAccents(
  ctx: CanvasRenderingContext2D,
  tree: SanctuaryFixtureLayout['tree'],
  time: number
): void {
  const { boughRect, swingAnchorX, swingAnchorY } = tree;
  // a warm glow around the hanging point so the swing melts into the canopy
  const g = ctx.createRadialGradient(
    swingAnchorX,
    swingAnchorY,
    2,
    swingAnchorX,
    swingAnchorY,
    boughRect.w * 0.1
  );
  g.addColorStop(0, 'rgba(255, 246, 214, 0.16)');
  g.addColorStop(1, 'rgba(255, 246, 214, 0)');
  ctx.save();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(swingAnchorX, swingAnchorY, boughRect.w * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  void time;
}
