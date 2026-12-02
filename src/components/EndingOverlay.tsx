import React, { useEffect, useState } from 'react';
import { Camera, Home, RotateCcw, Volume2 } from 'lucide-react';
import { audioEngine } from '../audio/soundscape';
import { EndingIllustration } from './StorybookArt';

interface EndingOverlayProps {
  onBackToHabitat: () => void;
  onReplayJourney: () => void;
}

export const EndingOverlay: React.FC<EndingOverlayProps> = ({ onBackToHabitat, onReplayJourney }) => {
  const [speaking, setSpeaking] = useState(false);
  const [revealChars, setRevealChars] = useState(0);
  const [savedNotice, setSavedNotice] = useState(false);
  const line = '“蜜蜜是世界上最漂亮的妈妈！”';

  const playVoiceAndReveal = () => {
    setSpeaking(true);
    setRevealChars(0);
    audioEngine.speakEndingLine();
    window.setTimeout(() => setSpeaking(false), 3200);
  };

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      playVoiceAndReveal();
    }, 350);
    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (revealChars >= line.length) return;
    const t = window.setTimeout(() => setRevealChars((c) => c + 1), 95);
    return () => window.clearTimeout(t);
  }, [revealChars, line.length]);

  const handleSavePostcard = () => {
    audioEngine.playClick();
    // Render a downloadable storybook postcard canvas combining the illustrated ending artwork
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 720;
    const ctx = c.getContext('2d');
    if (ctx) {
      const finishPostcard = (artImg?: HTMLImageElement) => {
        ctx.fillStyle = '#FAF4E8';
        ctx.fillRect(0, 0, 1080, 720);
        ctx.strokeStyle = '#E9BA63';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, 1040, 680);

        if (artImg && artImg.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect?.(70, 56, 940, 380, 20);
          ctx.clip();
          const scale = Math.max(940 / artImg.naturalWidth, 380 / artImg.naturalHeight);
          const dw = artImg.naturalWidth * scale;
          const dh = artImg.naturalHeight * scale;
          ctx.drawImage(artImg, 70 + (940 - dw) / 2, 56 + (380 - dh) * 0.22, dw, dh);
          ctx.restore();
          ctx.strokeStyle = '#5A4637';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.roundRect?.(70, 56, 940, 380, 20);
          ctx.stroke();
        }

        ctx.fillStyle = '#5A4637';
        ctx.font = 'bold 28px "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('《蜜蜜与灰宝宝》圆满守护纪念明信片', 540, 488);
        ctx.fillStyle = '#D96859';
        ctx.font = 'bold 42px "Microsoft YaHei", sans-serif';
        ctx.fillText('“蜜蜜是世界上最漂亮的妈妈！”', 540, 552);
        ctx.fillStyle = '#5D875A';
        ctx.font = '24px "Microsoft YaHei", sans-serif';
        ctx.fillText('恭喜你！成功守护灰宝宝成长，游戏圆满通关！', 540, 610);
        ctx.fillStyle = '#8B7563';
        ctx.font = '18px "Microsoft YaHei", sans-serif';
        ctx.fillText('十道鹦鹉健康守护关卡全部达成 · 愿每一只小鸟都被温柔善待', 540, 660);
        try {
          const url = c.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = url;
          a.download = '蜜蜜与灰宝宝-通关纪念明信片.png';
          a.click();
        } catch {
          // ignore download block inside sandboxed iframes
        }
      };

      const img = new Image();
      img.onload = () => finishPostcard(img);
      img.onerror = () => finishPostcard();
      img.src = './assets/ending-mimi-greybaby.png';
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <div className="ending-backdrop" data-testid="ending-overlay">
      <div className="paper-card ending-card">
        <div className="ending-badge">终极治愈彩蛋 · 圆满通关</div>

        <div className="ending-art-frame">
          <EndingIllustration speaking={speaking} />
        </div>

        <div className="ending-quote-box" data-testid="ending-quote">
          <div className="ending-speaker-tag">灰宝宝清脆开口说话</div>
          <div className="ending-quote-text">{line.slice(0, Math.max(1, revealChars))}</div>
        </div>

        <h2 className="ending-congrats">恭喜你！成功守护灰宝宝成长，游戏圆满通关！</h2>
        <p className="ending-sub">
          阳光洒满温馨的小窝，灰宝宝已经羽毛油亮、元气满满。你可以随时留在小窝里陪伴它，或翻阅科普手账重温每一份用心。
        </p>

        <div className="ending-actions">
          <button type="button" className="btn-soft" onClick={playVoiceAndReveal} data-testid="ending-replay-voice-btn">
            <Volume2 size={17} />
            <span>再听一次灰宝宝说话</span>
          </button>
          <button type="button" className="btn-soft" onClick={handleSavePostcard}>
            <Camera size={17} />
            <span>{savedNotice ? '明信片已生成！' : '珍藏纪念明信片'}</span>
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              audioEngine.playClick();
              onBackToHabitat();
            }}
            data-testid="ending-back-habitat-btn"
          >
            <Home size={17} />
            <span>回到小窝自由陪伴</span>
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              audioEngine.playClick();
              onReplayJourney();
            }}
          >
            <RotateCcw size={15} />
            <span>重温闯关</span>
          </button>
        </div>
      </div>
    </div>
  );
};
