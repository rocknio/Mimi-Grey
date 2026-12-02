import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Feather,
  Heart,
  Home,
  Leaf,
  Pill,
  Shield,
  Sparkles,
  Sun,
  AlertCircle,
} from 'lucide-react';
import { CareOption, LevelData } from '../types/game';
import { seededShuffle } from '../data/levels';
import { MimiPortrait } from './StorybookArt';

interface LevelCareOverlayProps {
  level: LevelData;
  shuffleSeed: number;
  outcome: 'choosing' | 'correct' | 'wrong';
  selectedOptionId: string | null;
  retryCountdown: number;
  isLastLevel: boolean;
  onSelectOption: (option: CareOption) => void;
  onRetry: () => void;
  onNextLevel: () => void;
  onBackToHabitat: () => void;
}

const OptionIcon: React.FC<{ icon: CareOption['icon'] }> = ({ icon }) => {
  switch (icon) {
    case 'heart':
      return <Heart size={18} />;
    case 'shield':
      return <Shield size={18} />;
    case 'leaf':
      return <Leaf size={18} />;
    case 'droplet':
      return <Droplets size={18} />;
    case 'sparkle':
      return <Sparkles size={18} />;
    case 'pill':
      return <Pill size={18} />;
    case 'sun':
      return <Sun size={18} />;
    case 'feather':
      return <Feather size={18} />;
    default:
      return <AlertCircle size={18} />;
  }
};

export const LevelCareOverlay: React.FC<LevelCareOverlayProps> = ({
  level,
  shuffleSeed,
  outcome,
  selectedOptionId,
  retryCountdown,
  isLastLevel,
  onSelectOption,
  onRetry,
  onNextLevel,
  onBackToHabitat,
}) => {
  const [keyboardHint] = useState(['1', '2', '3']);

  const shuffledOptions = useMemo(
    () => seededShuffle(level.options, shuffleSeed + level.id * 97),
    [level, shuffleSeed]
  );

  // Keyboard shortcuts 1/2/3 for choosing, Enter/Space for continue/retry
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (outcome === 'choosing') {
        if (e.key === '1' && shuffledOptions[0]) onSelectOption(shuffledOptions[0]);
        if (e.key === '2' && shuffledOptions[1]) onSelectOption(shuffledOptions[1]);
        if (e.key === '3' && shuffledOptions[2]) onSelectOption(shuffledOptions[2]);
      } else if (outcome === 'wrong' && retryCountdown <= 0 && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onRetry();
      } else if (outcome === 'correct' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onNextLevel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [outcome, shuffledOptions, retryCountdown, onSelectOption, onRetry, onNextLevel]);

  return (
    <div className="level-overlay-shell" data-testid="level-overlay">
      {/* Top compact header leaving the upper-center Grey Baby completely visible */}
      <div className="level-top-bar">
        <button type="button" className="pill-btn" onClick={onBackToHabitat} data-testid="level-back-btn">
          <Home size={16} />
          <span>回到小窝</span>
        </button>
        <div className="level-badge-pill" data-testid="level-title-pill">
          <span className="level-num">第 {level.id} / 10 关</span>
          <span className="level-sep">·</span>
          <span>{level.title}</span>
        </div>
        <div className="symptom-chip">{level.symptomBadge}</div>
      </div>

      {/* Bottom floating storybook journal card so Grey Baby remains unobstructed above */}
      <div className="level-bottom-dock">
        {outcome === 'choosing' && (
          <div className="paper-card care-journal-card">
            <div className="care-story-row">
              <MimiPortrait mood="gentle" size={64} />
              <div className="care-story-copy">
                <div className="care-story-label">病症观察 · {level.disease}</div>
                <p className="care-story-text" data-testid="level-story-text">
                  {level.story}
                </p>
              </div>
            </div>

            <div className="care-options-grid" role="list">
              {shuffledOptions.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  className="care-option-card"
                  onClick={() => onSelectOption(opt)}
                  data-testid={`care-option-${idx}`}
                  data-correct={opt.isCorrect ? 'true' : 'false'}
                >
                  <span className="care-option-badge">
                    <OptionIcon icon={opt.icon} />
                    <span className="care-key-hint">{keyboardHint[idx]}</span>
                  </span>
                  <span className="care-option-text">{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {outcome === 'correct' && (
          <div className="paper-card feedback-card feedback-correct" data-testid="feedback-correct">
            <div className="feedback-header-row">
              <div className="feedback-pill-success">
                <CheckCircle2 size={17} />
                <span>救治成功 · {level.passFeedback}</span>
              </div>
              <div className="reward-pill">
                <Sparkles size={14} />
                <span>解锁小窝摆件：{level.rewardDecorName}</span>
              </div>
            </div>

            <div className="mimi-bubble-row">
              <MimiPortrait mood="cheer" size={76} />
              <div className="mimi-speech-bubble success-bubble">
                <div className="mimi-name-tag">蜜蜜的感谢</div>
                <p data-testid="mimi-thanks-text">“{level.mimiThanks}”</p>
                <div className="growth-mini-note">
                  灰宝宝成长升级：{level.growthTitle} — {level.growthDesc}
                </div>
              </div>
            </div>

            <div className="feedback-actions">
              <button type="button" className="btn-soft" onClick={onBackToHabitat} data-testid="correct-back-habitat-btn">
                <Home size={16} />
                <span>回小窝看看灰宝宝</span>
              </button>
              <button type="button" className="btn-primary" onClick={onNextLevel} data-testid="correct-next-btn">
                <span>{isLastLevel ? '开启终极治愈彩蛋！' : `继续第 ${level.id + 1} 关守护`}</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}

        {outcome === 'wrong' && (
          <div className="paper-card feedback-card feedback-wrong" data-testid="feedback-wrong">
            <div className="mimi-bubble-row">
              <MimiPortrait mood="gentle" size={74} />
              <div className="mimi-speech-bubble gentle-bubble">
                <div className="mimi-name-tag">蜜蜜温柔鼓励</div>
                <p data-testid="mimi-encourage-text">“{level.mimiEncourage}”</p>
              </div>
            </div>

            <div className="science-tip-note" data-testid="science-tip-text">
              <div className="science-tip-title">养宠科普小贴士</div>
              <p>{level.scienceTip}</p>
            </div>

            <div className="feedback-actions">
              <span className="zero-penalty-note">
                {selectedOptionId ? '不扣分、可无限重试，记住小贴士再来照顾灰宝宝吧' : ''}
              </span>
              <button
                type="button"
                className="btn-primary"
                disabled={retryCountdown > 0}
                onClick={onRetry}
                data-testid="wrong-retry-btn"
              >
                {retryCountdown > 0 ? `阅读科普中 (${retryCountdown}s)...` : '明白了，重新选择'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
