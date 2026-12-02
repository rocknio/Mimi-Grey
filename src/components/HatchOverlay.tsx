import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { audioEngine } from '../audio/soundscape';
import { MimiPortrait } from './StorybookArt';

interface HatchOverlayProps {
  onComplete: () => void;
}

export const HatchOverlay: React.FC<HatchOverlayProps> = ({ onComplete }) => {
  const [taps, setTaps] = useState(0);
  const [hatched, setHatched] = useState(false);

  const handleTapEgg = () => {
    if (hatched) return;
    const next = taps + 1;
    setTaps(next);
    if (next < 3) {
      audioEngine.playEggTap(next);
    } else {
      audioEngine.playHatchCelebrate();
      setHatched(true);
    }
  };

  return (
    <div className="hatch-backdrop" data-testid="hatch-overlay">
      <div className="paper-card hatch-card">
        <div className="hatch-stage-pill">
          <Sparkles size={15} />
          <span>破壳初遇 · 守护之旅开启</span>
        </div>

        <div className="hatch-visual-area">
          {!hatched ? (
            <button
              type="button"
              className={`egg-button tap-stage-${taps}`}
              onClick={handleTapEgg}
              data-testid="hatch-egg-btn"
              aria-label="轻点鹦鹉蛋孵化灰宝宝"
            >
              <svg width="168" height="176" viewBox="0 0 168 176" fill="none">
                {/* Warm lamp halo */}
                <circle cx="84" cy="84" r="70" fill="#FFE6A8" fillOpacity="0.45" />
                {/* Straw nest */}
                <ellipse cx="84" cy="142" rx="64" ry="22" fill="#D9B477" stroke="#5A4637" strokeWidth="2.8" />
                <ellipse cx="84" cy="136" rx="48" ry="14" fill="#F3DFB7" />
                {/* Creamy parrot egg */}
                <path
                  d="M84 30 C112 30, 124 72, 122 106 C120 132, 105 144, 84 144 C63 144, 48 132, 46 106 C44 72, 56 30, 84 30 Z"
                  fill="#FFF9EC"
                  stroke="#5A4637"
                  strokeWidth="3"
                />
                {/* Soft egg highlight & tiny speckles */}
                <ellipse cx="69" cy="68" rx="8" ry="18" transform="rotate(-14 69 68)" fill="#FFFFFF" fillOpacity="0.85" />
                <circle cx="98" cy="76" r="3" fill="#E3D2B6" />
                <circle cx="105" cy="96" r="2.2" fill="#E3D2B6" />
                <circle cx="67" cy="108" r="2.5" fill="#E3D2B6" />
                {/* Cracks based on taps */}
                {taps >= 1 && (
                  <path
                    d="M66 78 L78 88 L88 78 L98 86"
                    stroke="#5A4637"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
                {taps >= 2 && (
                  <path
                    d="M54 90 L66 78 M98 86 L112 80 M78 88 L82 104"
                    stroke="#5A4637"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
            </button>
          ) : (
            <div className="hatched-chick-celebrate">
              <div className="hatched-chick-stage">
                <img
                  src="./assets/greybaby-chick.png"
                  alt="刚刚破壳的小灰宝宝"
                  className="hatched-chick-img"
                />
                <svg className="hatched-shell-svg" width="168" height="72" viewBox="0 0 168 72" fill="none" aria-hidden="true">
                  <path
                    d="M36 22 L50 8 L66 22 L84 6 L102 22 L118 8 L132 22 C129 52, 108 64, 84 64 C60 64, 39 52, 36 22 Z"
                    fill="#FFF9EC"
                    stroke="#5A4637"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          )}
        </div>

        {!hatched ? (
          <>
            <h2 className="hatch-title">温暖的草窝里，有一颗轻轻晃动的鹦鹉蛋</h2>
            <p className="hatch-desc">
              轻轻点一点蛋壳，唤醒刚刚来到世界的小灰宝宝吧（还需轻点 <strong>{3 - taps}</strong> 次）
            </p>
            <div className="hatch-dots" aria-hidden="true">
              {[1, 2, 3].map((step) => (
                <span key={step} className={`hatch-dot ${taps >= step ? 'active' : ''}`} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mimi-bubble-row">
              <MimiPortrait mood="cheer" size={76} />
              <div className="mimi-speech-bubble">
                <div className="mimi-name-tag">蜜蜜</div>
                <p>
                  “哇——小灰宝宝破壳啦！软乎乎的好可爱！以后就由我和你一起，细心守护它平安长大吧！”
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn-primary hatch-start-btn"
              onClick={() => {
                audioEngine.playClick();
                onComplete();
              }}
              data-testid="hatch-enter-habitat-btn"
            >
              接住灰宝宝，走进温馨小窝
            </button>
          </>
        )}
      </div>
    </div>
  );
};
