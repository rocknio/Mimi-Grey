import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CloudRain,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Hand,
  Heart,
  Lock,
  Moon,
  Music,
  RotateCcw,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Trees,
  Volume2,
  VolumeX,
  Wheat,
  Wind,
  X,
} from 'lucide-react';
import {
  AmbienceState,
  CareOption,
  DecorId,
  GameScreen,
  SaveData,
  ToolMode,
  WeatherMode,
} from './types/game';
import {
  DECOR_LIST,
  getLevelById,
  getNextPendingLevelId,
  GROWTH_STAGES,
  LEVELS,
  WEATHER_OPTIONS,
} from './data/levels';
import { clearSaveData, createDefaultSave, loadSaveData, persistSaveData } from './storage/save';
import { audioEngine } from './audio/soundscape';
import { SanctuaryCanvas, SanctuaryCanvasHandle } from './components/SanctuaryCanvas';
import { HatchOverlay } from './components/HatchOverlay';
import { LevelCareOverlay } from './components/LevelCareOverlay';
import { EndingOverlay } from './components/EndingOverlay';
import { MimiPortrait } from './components/StorybookArt';

type PopoverKind = 'none' | 'weather' | 'audio' | 'journal' | 'decor' | 'levels';

declare global {
  interface Window {
    __OHMYGAME_PLAYTEST__?: {
      snapshot: () => Record<string, unknown>;
      reset: () => void;
      setSeed: (seed: number) => void;
      step: (ms: number) => void;
    };
  }
}

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSaveData());
  const [screen, setScreen] = useState<GameScreen>('title');
  const [toolMode, setToolMode] = useState<ToolMode>('pet');
  const [activePopover, setActivePopover] = useState<PopoverKind>('none');
  const [uiHidden, setUiHidden] = useState(false);

  // Active level state
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [levelOutcome, setLevelOutcome] = useState<'choosing' | 'correct' | 'wrong'>('choosing');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [retryCountdown, setRetryCountdown] = useState<number>(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(101);

  // Gentle toast feedback in habitat
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const canvasRef = useRef<SanctuaryCanvasHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const growthStage = save.clearedLevels.length; // 0..10
  const growthInfo = GROWTH_STAGES[Math.min(10, growthStage)];
  const nextPendingLevelId = useMemo(() => getNextPendingLevelId(save.clearedLevels), [save.clearedLevels]);
  const activeLevel = screen === 'level' ? getLevelById(activeLevelId) : null;

  // Auto-save whenever save state changes
  useEffect(() => {
    persistSaveData(save);
    audioEngine.updateAmbience(save.ambience);
  }, [save]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => audioEngine.dispose();
  }, []);

  // 3-second gentle countdown on wrong option (matches original design spec)
  useEffect(() => {
    if (levelOutcome !== 'wrong' || retryCountdown <= 0) return;
    const t = window.setTimeout(() => {
      setRetryCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [levelOutcome, retryCountdown]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Keyboard shortcuts H (hide UI) and M (mute)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.toLowerCase() === 'h' && screen === 'habitat') {
        setUiHidden((v) => !v);
        setActivePopover('none');
      } else if (e.key.toLowerCase() === 'm') {
        setSave((prev) => ({
          ...prev,
          ambience: { ...prev.ambience, muted: !prev.ambience.muted },
        }));
      } else if (e.key === 'Escape') {
        setActivePopover('none');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen]);

  const startOrContinueGame = () => {
    audioEngine.unlock();
    audioEngine.playClick();
    if (!save.hasHatched) {
      setScreen('hatch');
    } else {
      setScreen('habitat');
      showToast('欢迎回到温馨小窝，灰宝宝正在等你呢');
    }
  };

  const handleHatchComplete = () => {
    setSave((prev) => ({ ...prev, hasHatched: true }));
    setScreen('habitat');
    showToast('点击灰宝宝可轻抚，或点击下方开始第 1 关守护！');
  };

  const openLevel = useCallback((levelId: number) => {
    audioEngine.unlock();
    audioEngine.playClick();
    setActivePopover('none');
    setUiHidden(false);
    setToolMode('pet');
    setActiveLevelId(levelId);
    setLevelOutcome('choosing');
    setSelectedOptionId(null);
    setRetryCountdown(0);
    setShuffleSeed((s) => s + 17);
    setScreen('level');
  }, []);

  const handleSelectOption = useCallback(
    (option: CareOption) => {
      if (levelOutcome !== 'choosing') return;
      const lvl = getLevelById(activeLevelId);
      setSelectedOptionId(option.id);
      if (option.isCorrect) {
        audioEngine.playCorrectChime();
        setLevelOutcome('correct');
        canvasRef.current?.triggerHealBurst(lvl.healEffect);
        setSave((prev) => {
          const cleared = prev.clearedLevels.includes(lvl.id)
            ? prev.clearedLevels
            : [...prev.clearedLevels, lvl.id].sort((a, b) => a - b);
          const enabledDecor = prev.enabledDecor.includes(lvl.rewardDecorId)
            ? prev.enabledDecor
            : [...prev.enabledDecor, lvl.rewardDecorId];
          return {
            ...prev,
            clearedLevels: cleared,
            enabledDecor,
            affection: prev.affection + 10,
          };
        });
      } else {
        audioEngine.playGentleEncourage();
        setLevelOutcome('wrong');
        setRetryCountdown(3);
        canvasRef.current?.triggerWrongShiver();
      }
    },
    [activeLevelId, levelOutcome]
  );

  const handleRetryLevel = useCallback(() => {
    audioEngine.playClick();
    setLevelOutcome('choosing');
    setSelectedOptionId(null);
    setRetryCountdown(0);
  }, []);

  const handleNextAfterCorrect = useCallback(() => {
    audioEngine.playClick();
    if (activeLevelId >= 10) {
      setSave((prev) => ({ ...prev, endingWatched: true }));
      setScreen('ending');
      return;
    }
    const nextId = activeLevelId + 1;
    openLevel(nextId);
  }, [activeLevelId, openLevel]);

  const handleWeatherChange = (mode: WeatherMode) => {
    audioEngine.unlock();
    audioEngine.playClick();
    setSave((prev) => ({
      ...prev,
      weather: mode,
      ambience: {
        ...prev.ambience,
        rain: mode === 'rain' ? Math.max(0.48, prev.ambience.rain) : mode === 'morning' || mode === 'afternoon' ? 0 : prev.ambience.rain,
        fire: mode === 'night' ? Math.max(0.32, prev.ambience.fire) : prev.ambience.fire,
      },
    }));
  };

  const updateAmbienceField = (key: keyof AmbienceState, value: number | boolean) => {
    audioEngine.unlock();
    setSave((prev) => ({
      ...prev,
      ambience: { ...prev.ambience, [key]: value },
    }));
  };

  const toggleDecor = (id: DecorId) => {
    audioEngine.playClick();
    setSave((prev) => {
      const has = prev.enabledDecor.includes(id);
      return {
        ...prev,
        enabledDecor: has ? prev.enabledDecor.filter((d) => d !== id) : [...prev.enabledDecor, id],
      };
    });
  };

  const handleMoveDecor = useCallback((id: DecorId, pos: { x: number; y: number }) => {
    setSave((prev) => ({
      ...prev,
      decorPositions: { ...prev.decorPositions, [id]: pos },
    }));
  }, []);

  const handlePetBird = useCallback(() => {
    audioEngine.playBirdHappyChirp();
    setSave((prev) => ({
      ...prev,
      petCount: prev.petCount + 1,
      affection: prev.affection + 1,
    }));
    if (screen === 'habitat') {
      const phrases = [
        '灰宝宝舒服地眯起了眼睛，轻轻蹭着你的手心~',
        '“啾啾~” 灰宝宝开心地歪了歪小脑袋！',
        '灰宝宝蓬松起银灰小绒毛，很喜欢你的抚摸呢',
      ];
      showToast(phrases[Math.floor(Math.random() * phrases.length)]);
    }
  }, [screen, showToast]);

  const handleFeedBird = useCallback(() => {
    audioEngine.playPeck();
    setSave((prev) => ({
      ...prev,
      feedCount: prev.feedCount + 1,
      affection: prev.affection + 1,
    }));
  }, []);

  const handleFullReset = () => {
    audioEngine.playClick();
    clearSaveData();
    const fresh = createDefaultSave();
    setSave(fresh);
    setConfirmReset(false);
    setActivePopover('none');
    setScreen('title');
  };

  // Expose minimal deterministic playtest bridge for automated QA
  useEffect(() => {
    window.__OHMYGAME_PLAYTEST__ = {
      snapshot: () => ({
        screen,
        hasHatched: save.hasHatched,
        clearedLevels: save.clearedLevels,
        growthStage: save.clearedLevels.length,
        activeLevelId,
        levelOutcome,
        retryCountdown,
        weather: save.weather,
        toolMode,
        uiHidden,
        enabledDecor: save.enabledDecor,
        petCount: save.petCount,
        feedCount: save.feedCount,
        endingWatched: save.endingWatched,
      }),
      reset: () => {
        clearSaveData();
        setSave(createDefaultSave());
        setScreen('title');
        setActivePopover('none');
        setUiHidden(false);
      },
      setSeed: (seed: number) => {
        setShuffleSeed(seed);
      },
      step: (ms: number) => {
        if (ms >= 1000 && levelOutcome === 'wrong') {
          setRetryCountdown((prev) => Math.max(0, prev - Math.floor(ms / 1000)));
        }
      },
    };
    return () => {
      delete window.__OHMYGAME_PLAYTEST__;
    };
  }, [screen, save, activeLevelId, levelOutcome, retryCountdown, toolMode, uiHidden]);

  const weatherIcon = (mode: WeatherMode) => {
    switch (mode) {
      case 'morning':
        return <Sunrise size={16} />;
      case 'afternoon':
        return <Sun size={16} />;
      case 'rain':
        return <CloudRain size={16} />;
      case 'sunset':
        return <Sunset size={16} />;
      case 'night':
        return <Moon size={16} />;
    }
  };

  const unlockedDecorList = DECOR_LIST.filter((d) => save.clearedLevels.includes(d.unlockLevel));

  return (
    <div className="game-viewport">
      {/* Always-live Feather Land inspired hand-drawn sanctuary stage */}
      <SanctuaryCanvas
        ref={canvasRef}
        weather={save.weather}
        growthStage={growthStage}
        toolMode={toolMode}
        enabledDecor={save.enabledDecor}
        decorPositions={save.decorPositions}
        activeLevel={activeLevel}
        levelOutcome={levelOutcome}
        hideBird={screen === 'hatch'}
        onPetBird={handlePetBird}
        onFeedBird={handleFeedBird}
        onMoveDecor={handleMoveDecor}
      />

      {/* Title Screen floating gently over the sunlit sanctuary */}
      {screen === 'title' && (
        <div className="title-overlay" data-testid="title-screen">
          <div className="paper-card title-card">
            <div className="title-eyebrow">治愈系小鸟养成 · 鹦鹉科学养护物语</div>
            <h1 className="game-main-title">蜜蜜与灰宝宝</h1>
            <p className="title-subtitle">
              从温暖草窝里的破壳初遇开始，陪伴非洲灰鹦鹉“灰宝宝”度过十道成长守护关，在鸟语花香与晨昏微光里，一起见证它羽毛丰盈、开口说话的那一刻。
            </p>

            <div className="title-mimi-preview">
              <MimiPortrait mood="smile" size={72} />
              <div className="title-quote">
                {save.hasHatched
                  ? `“欢迎回来！灰宝宝已经成长到【${growthInfo.label}】啦，已守护 ${save.clearedLevels.length}/10 关。”`
                  : '“你好呀！我是蜜蜜，快来和我一起孵化并守护小灰宝宝吧~”'}
              </div>
            </div>

            <div className="title-actions">
              <button
                type="button"
                className="btn-primary title-start-btn"
                onClick={startOrContinueGame}
                data-testid="start-game-btn"
              >
                <Heart size={18} />
                <span>{save.hasHatched ? '继续陪伴灰宝宝' : '开始守护之旅'}</span>
              </button>
              {save.hasHatched && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    audioEngine.playClick();
                    setConfirmReset(true);
                  }}
                >
                  <RotateCcw size={15} />
                  <span>重新从孵蛋开始</span>
                </button>
              )}
            </div>

            {confirmReset && (
              <div className="reset-confirm-strip">
                <span>确定清空当前存档，重新体验孵蛋与十关旅程吗？</span>
                <div className="reset-confirm-btns">
                  <button type="button" className="btn-soft" onClick={() => setConfirmReset(false)}>
                    保留存档
                  </button>
                  <button type="button" className="btn-peach" onClick={handleFullReset} data-testid="confirm-reset-btn">
                    确认重来
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Opening Egg Hatch Ceremony */}
      {screen === 'hatch' && <HatchOverlay onComplete={handleHatchComplete} />}

      {/* Main Cozy Habitat HUD (Feather Land minimalist floating corner capsules) */}
      {screen === 'habitat' && !uiHidden && (
        <>
          {/* Top-Left: Compact Growth & Journey Capsule */}
          <div className="hud-top-left">
            <button
              type="button"
              className="growth-capsule"
              onClick={() => {
                audioEngine.playClick();
                setActivePopover((p) => (p === 'levels' ? 'none' : 'levels'));
              }}
              data-testid="open-levels-btn"
              title="查看十关成长旅程"
            >
              <div className="growth-capsule-top">
                <span className="growth-stage-name">{growthInfo.label}</span>
                <span className="growth-progress-num">{save.clearedLevels.length} / 10</span>
              </div>
              <div className="growth-bar-track">
                <div className="growth-bar-fill" style={{ width: `${(save.clearedLevels.length / 10) * 100}%` }} />
              </div>
            </button>

            <div className="affection-chip" title="与灰宝宝的亲密时光">
              <Heart size={14} className="heart-fill" />
              <span>{save.affection}</span>
            </div>
          </div>

          {/* Top-Right: Minimalist Feather Land circular icon tools */}
          <div className="hud-top-right">
            <button
              type="button"
              className={`icon-circle-btn ${activePopover === 'weather' ? 'active' : ''}`}
              onClick={() => {
                audioEngine.playClick();
                setActivePopover((p) => (p === 'weather' ? 'none' : 'weather'));
              }}
              data-testid="weather-btn"
              title="切换晨昏与天气"
              aria-label="切换晨昏与天气"
            >
              {weatherIcon(save.weather)}
            </button>

            <button
              type="button"
              className={`icon-circle-btn ${activePopover === 'audio' ? 'active' : ''}`}
              onClick={() => {
                audioEngine.unlock();
                audioEngine.playClick();
                setActivePopover((p) => (p === 'audio' ? 'none' : 'audio'));
              }}
              data-testid="audio-btn"
              title="音乐与自然白噪音"
              aria-label="音乐与自然白噪音"
            >
              {save.ambience.muted ? <VolumeX size={17} /> : <Music size={17} />}
            </button>

            <button
              type="button"
              className={`icon-circle-btn ${activePopover === 'journal' ? 'active' : ''}`}
              onClick={() => {
                audioEngine.playClick();
                setActivePopover((p) => (p === 'journal' ? 'none' : 'journal'));
              }}
              data-testid="journal-btn"
              title="鹦鹉科普手账与回忆"
              aria-label="鹦鹉科普手账与回忆"
            >
              <BookOpen size={17} />
            </button>

            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => {
                audioEngine.playClick();
                setActivePopover('none');
                setUiHidden(true);
              }}
              data-testid="hide-ui-btn"
              title="隐藏界面（纯净陪伴模式，按 H 恢复）"
              aria-label="隐藏界面"
            >
              <EyeOff size={17} />
            </button>
          </div>

          {/* Subtle tool hint banner when feeding or decorating */}
          {toolMode === 'feed' && (
            <div className="subtle-mode-banner" data-testid="feed-mode-hint">
              点击小窝下方宽阔地面即可撒下健康蔬果谷物，灰宝宝会跑来啄食哦
            </div>
          )}
          {toolMode === 'decor' && (
            <div className="subtle-mode-banner">
              按住已摆放的小窝摆件可自由拖拽位置，或点击下方小窝布置开关摆件
            </div>
          )}

          {/* Gentle transient toast */}
          {toast && (
            <div className="cozy-toast" role="status">
              {toast}
            </div>
          )}

          {/* Bottom-Center: Compact Feather Land Floating Action Dock */}
          <div className="hud-bottom-dock">
            <button
              type="button"
              className={`dock-tool-btn ${toolMode === 'pet' ? 'active' : ''}`}
              onClick={() => {
                audioEngine.playClick();
                setToolMode('pet');
                setActivePopover('none');
              }}
              data-testid="tool-pet-btn"
            >
              <Hand size={17} />
              <span>轻抚</span>
            </button>

            <button
              type="button"
              className={`dock-tool-btn ${toolMode === 'feed' ? 'active' : ''}`}
              onClick={() => {
                audioEngine.playClick();
                setToolMode('feed');
                setActivePopover('none');
              }}
              data-testid="tool-feed-btn"
            >
              <Wheat size={17} />
              <span>喂食</span>
            </button>

            <button
              type="button"
              className={`dock-tool-btn ${toolMode === 'decor' || activePopover === 'decor' ? 'active' : ''}`}
              onClick={() => {
                audioEngine.playClick();
                setToolMode('decor');
                setActivePopover((p) => (p === 'decor' ? 'none' : 'decor'));
              }}
              data-testid="tool-decor-btn"
            >
              <Trees size={17} />
              <span>小窝 ({unlockedDecorList.length}/10)</span>
            </button>

            <div className="dock-divider" />

            {nextPendingLevelId !== null ? (
              <button
                type="button"
                className="btn-primary dock-quest-btn"
                onClick={() => openLevel(nextPendingLevelId)}
                data-testid="next-level-btn"
              >
                <Sparkles size={17} />
                <span>
                  第{nextPendingLevelId}关 · {getLevelById(nextPendingLevelId).shortName}
                </span>
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary dock-quest-btn"
                onClick={() => {
                  audioEngine.playClick();
                  setScreen('ending');
                }}
                data-testid="replay-ending-btn"
              >
                <Sparkles size={17} />
                <span>重温灰宝宝开口彩蛋</span>
              </button>
            )}
          </div>
        </>
      )}

      {/* Minimal restore icon when in pure Wallpaper / Hidden UI mode */}
      {screen === 'habitat' && uiHidden && (
        <button
          type="button"
          className="restore-ui-fab"
          onClick={() => setUiHidden(false)}
          data-testid="show-ui-btn"
          title="恢复界面显示"
          aria-label="恢复界面显示"
        >
          <Eye size={18} />
        </button>
      )}

      {/* Weather Popover (Compact, centered-top safe, never clipped) */}
      {screen === 'habitat' && activePopover === 'weather' && (
        <div className="floating-popover popover-top-right" data-testid="weather-popover">
          <div className="popover-header">
            <span>晨昏与天气氛围</span>
            <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
              <X size={16} />
            </button>
          </div>
          <div className="weather-grid">
            {WEATHER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`weather-chip ${save.weather === opt.id ? 'active' : ''}`}
                onClick={() => handleWeatherChange(opt.id)}
                data-testid={`weather-opt-${opt.id}`}
              >
                {weatherIcon(opt.id)}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Audio & Nature White Noise Mixer (Safely centered so it's NEVER cut off at bottom!) */}
      {screen === 'habitat' && activePopover === 'audio' && (
        <div className="modal-scrim" onClick={() => setActivePopover('none')}>
          <div className="paper-card modal-panel audio-panel" onClick={(e) => e.stopPropagation()} data-testid="audio-panel">
            <div className="popover-header">
              <span>舒缓音乐与自然白噪音</span>
              <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
                <X size={16} />
              </button>
            </div>

            <div className="audio-mute-row">
              <span>总音频开关</span>
              <button
                type="button"
                className={`btn-soft ${save.ambience.muted ? '' : 'active-sage'}`}
                onClick={() => updateAmbienceField('muted', !save.ambience.muted)}
              >
                {save.ambience.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span>{save.ambience.muted ? '已静音' : '播放中'}</span>
              </button>
            </div>

            <div className="mixer-list">
              <label className="mixer-row">
                <span className="mixer-label">
                  <Music size={15} /> 治愈轻音乐
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={save.ambience.music}
                  onChange={(e) => updateAmbienceField('music', Number(e.target.value))}
                />
              </label>

              <label className="mixer-row">
                <span className="mixer-label">
                  <Sparkles size={15} /> 远林鸟鸣
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={save.ambience.birds}
                  onChange={(e) => updateAmbienceField('birds', Number(e.target.value))}
                />
              </label>

              <label className="mixer-row">
                <span className="mixer-label">
                  <CloudRain size={15} /> 窗外细雨
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={save.ambience.rain}
                  onChange={(e) => updateAmbienceField('rain', Number(e.target.value))}
                />
              </label>

              <label className="mixer-row">
                <span className="mixer-label">
                  <Wind size={15} /> 林间微风
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={save.ambience.wind}
                  onChange={(e) => updateAmbienceField('wind', Number(e.target.value))}
                />
              </label>

              <label className="mixer-row">
                <span className="mixer-label">
                  <Flame size={15} /> 室内暖炉
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={save.ambience.fire}
                  onChange={(e) => updateAmbienceField('fire', Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Decor Manager Popover (Clearly shows 10 slots & toggleable items) */}
      {screen === 'habitat' && activePopover === 'decor' && (
        <div className="modal-scrim" onClick={() => setActivePopover('none')}>
          <div className="paper-card modal-panel decor-panel" onClick={(e) => e.stopPropagation()} data-testid="decor-panel">
            <div className="popover-header">
              <span>小窝布置 ({unlockedDecorList.length} / 10 已解锁)</span>
              <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
                <X size={16} />
              </button>
            </div>
            <p className="panel-sub-note">每通关 1 道疾病守护关即可获得 1 件专属手绘摆件。启用后可直接在本界面外拖拽调整位置。</p>
            <div className="decor-grid">
              {DECOR_LIST.map((item) => {
                const unlocked = save.clearedLevels.includes(item.unlockLevel);
                const enabled = save.enabledDecor.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!unlocked}
                    className={`decor-slot-card ${unlocked ? (enabled ? 'enabled' : 'unlocked') : 'locked'}`}
                    onClick={() => toggleDecor(item.id)}
                  >
                    <div className="decor-slot-top">
                      <span className="decor-slot-name">{item.name}</span>
                      {unlocked ? (
                        <span className="decor-status-tag">{enabled ? '已摆放' : '未摆放'}</span>
                      ) : (
                        <span className="decor-lock-tag">
                          <Lock size={12} /> 第{item.unlockLevel}关
                        </span>
                      )}
                    </div>
                    <div className="decor-slot-desc">{item.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 10-Level Journey Selector Modal */}
      {screen === 'habitat' && activePopover === 'levels' && (
        <div className="modal-scrim" onClick={() => setActivePopover('none')}>
          <div className="paper-card modal-panel levels-panel" onClick={(e) => e.stopPropagation()} data-testid="levels-panel">
            <div className="popover-header">
              <span>
                <Compass size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                灰宝宝十关成长守护旅程
              </span>
              <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
                <X size={16} />
              </button>
            </div>

            <div className="levels-list">
              {LEVELS.map((lvl) => {
                const cleared = save.clearedLevels.includes(lvl.id);
                const unlocked = lvl.id === 1 || save.clearedLevels.includes(lvl.id - 1) || cleared;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={!unlocked}
                    className={`level-row-card ${cleared ? 'cleared' : unlocked ? 'current' : 'locked'}`}
                    onClick={() => openLevel(lvl.id)}
                    data-testid={`level-select-${lvl.id}`}
                  >
                    <div className="level-row-num">{cleared ? <Check size={16} /> : lvl.id}</div>
                    <div className="level-row-body">
                      <div className="level-row-title">{lvl.title}</div>
                      <div className="level-row-sub">
                        {cleared
                          ? `已守护 · 礼物：${lvl.rewardDecorName}`
                          : unlocked
                            ? '当前待守护 · 点击进入诊疗'
                            : '通关上一关后解锁'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Parrot Care Encyclopedia / Science Journal */}
      {screen === 'habitat' && activePopover === 'journal' && (
        <div className="modal-scrim" onClick={() => setActivePopover('none')}>
          <div className="paper-card modal-panel journal-panel" onClick={(e) => e.stopPropagation()} data-testid="journal-panel">
            <div className="popover-header">
              <span>蜜蜜的鹦鹉科普手账</span>
              <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
                <X size={16} />
              </button>
            </div>
            <p className="panel-sub-note">
              这里记录着每一次科学守护灰宝宝的养护知识与蜜蜜的暖心话语（已记录 {save.clearedLevels.length} / 10 篇）。
            </p>

            {save.clearedLevels.length === 0 ? (
              <div className="journal-empty">
                <MimiPortrait mood="smile" size={66} />
                <p>还没有记录哦，快去完成第 1 关守护，记下第一篇鹦鹉养护笔记吧！</p>
              </div>
            ) : (
              <div className="journal-entries">
                {LEVELS.filter((l) => save.clearedLevels.includes(l.id)).map((lvl) => {
                  const correct = lvl.options.find((o) => o.isCorrect);
                  return (
                    <div key={lvl.id} className="journal-entry-card">
                      <div className="journal-entry-head">
                        <strong>
                          第{lvl.id}关 · {lvl.disease}
                        </strong>
                        <span>{lvl.growthTitle}</span>
                      </div>
                      <div className="journal-line">
                        <strong>科学做法：</strong>
                        {correct?.text}
                      </div>
                      <div className="journal-line tip">
                        <strong>避坑要点：</strong>
                        {lvl.scienceTip}
                      </div>
                      <div className="journal-mimi-quote">蜜蜜：“{lvl.mimiThanks}”</div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="journal-footer">
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  audioEngine.playClick();
                  setActivePopover('none');
                  setScreen('title');
                }}
              >
                返回标题页
              </button>
              {save.clearedLevels.length >= 10 && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    audioEngine.playClick();
                    setActivePopover('none');
                    setScreen('ending');
                  }}
                >
                  重播终极彩蛋动画
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Level Diagnosis & Zero-Frustration Care Overlay */}
      {screen === 'level' && activeLevel && (
        <LevelCareOverlay
          level={activeLevel}
          shuffleSeed={shuffleSeed}
          outcome={levelOutcome}
          selectedOptionId={selectedOptionId}
          retryCountdown={retryCountdown}
          isLastLevel={activeLevel.id === 10}
          onSelectOption={handleSelectOption}
          onRetry={handleRetryLevel}
          onNextLevel={handleNextAfterCorrect}
          onBackToHabitat={() => {
            audioEngine.playClick();
            setScreen('habitat');
          }}
        />
      )}

      {/* Ultimate Custom Egg Ending */}
      {screen === 'ending' && (
        <EndingOverlay
          onBackToHabitat={() => setScreen('habitat')}
          onReplayJourney={() => openLevel(1)}
        />
      )}
    </div>
  );
}
