import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ClipboardList,
  CloudRain,
  Compass,
  Droplets,
  Eye,
  EyeOff,
  Feather,
  Flame,
  Hand,
  Heart,
  Home,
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
  SceneThemeMode,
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
import { HABITAT_FIXTURES_VISIBLE } from './canvas/sanctuaryArt';
import { SanctuaryCanvas, SanctuaryCanvasHandle } from './components/SanctuaryCanvas';
import { HatchOverlay } from './components/HatchOverlay';
import { LevelCareOverlay } from './components/LevelCareOverlay';
import { EndingOverlay } from './components/EndingOverlay';
import { MimiPortrait } from './components/StorybookArt';

type PopoverKind = 'none' | 'weather' | 'audio' | 'journal' | 'decor' | 'levels' | 'tasks';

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
  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Math.floor(Math.random() * 2147483647));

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
    setShuffleSeed(Math.floor(Math.random() * 2147483647));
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
    setShuffleSeed(Math.floor(Math.random() * 2147483647));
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

  const handleSceneThemeChange = (theme: SceneThemeMode) => {
    audioEngine.unlock();
    audioEngine.playClick();
    setSave((prev) => ({
      ...prev,
      sceneTheme: theme,
    }));
    showToast(theme === 'forest' ? '已切换至《鸟语森林》原野大树自然栖息地~' : '已切换至《鸟语森林》阳光木屋阳光房~');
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

  const handleBirdFly = useCallback(() => {
    audioEngine.playWingFlap();
  }, []);

  const handleBirdPerchStand = useCallback(() => {
    audioEngine.playBirdHappyChirp();
    setSave((prev) => ({
      ...prev,
      affection: prev.affection + 1,
      careTasks: {
        ...prev.careTasks,
        perchRestCount: prev.careTasks.perchRestCount + 1,
      },
    }));
  }, []);

  const handleBirdSwing = useCallback(() => {
    audioEngine.playSwingSwoosh();
    setSave((prev) => ({
      ...prev,
      affection: prev.affection + 2,
      careTasks: {
        ...prev.careTasks,
        swingPlayCount: prev.careTasks.swingPlayCount + 1,
      },
    }));
  }, []);

  const handleCageEat = useCallback(() => {
    audioEngine.playPeck();
    setSave((prev) => ({
      ...prev,
      cageFood: Math.max(0, prev.cageFood - 15),
      feedCount: prev.feedCount + 1,
      affection: prev.affection + 1,
      careTasks: {
        ...prev.careTasks,
        cageEatCount: prev.careTasks.cageEatCount + 1,
      },
    }));
  }, []);

  const handleCageDrink = useCallback(() => {
    audioEngine.playSipWater();
    setSave((prev) => ({
      ...prev,
      cageWater: Math.max(0, prev.cageWater - 15),
      affection: prev.affection + 1,
      careTasks: {
        ...prev.careTasks,
        cageDrinkCount: prev.careTasks.cageDrinkCount + 1,
      },
    }));
  }, []);

  const handleRefillCageFood = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playPourFood();
    canvasRef.current?.spawnRefillEffect('food');
    setSave((prev) => ({
      ...prev,
      cageFood: 100,
      affection: prev.affection + 2,
      careTasks: {
        ...prev.careTasks,
        refillFoodCount: prev.careTasks.refillFoodCount + 1,
      },
    }));
    showToast('已给鸟笼食盆加满营养谷物与蔬果，快喊灰宝宝进去吃吧~');
  }, [showToast]);

  const handleRefillCageWater = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playPourWater();
    canvasRef.current?.spawnRefillEffect('water');
    setSave((prev) => ({
      ...prev,
      cageWater: 100,
      affection: prev.affection + 2,
      careTasks: {
        ...prev.careTasks,
        refillWaterCount: prev.careTasks.refillWaterCount + 1,
      },
    }));
    showToast('已给鸟笼水碗换上清凉山泉水，灰宝宝随时可以进去喝水啦~');
  }, [showToast]);

  const handleTriggerFlight = () => {
    audioEngine.unlock();
    setToolMode('pet');
    setActivePopover('none');
    canvasRef.current?.triggerFlightTour();
    showToast('灰宝宝展翅飞起来啦！轻点空中、树枝暗秋千或树上的吊笼都能互动哦~');
  };

  const handleSendToSwing = () => {
    audioEngine.unlock();
    setToolMode('pet');
    setActivePopover('none');
    canvasRef.current?.sendToSwing();
    showToast('灰宝宝飞进藤蔓间，原来藏着一个小小的暗秋千~');
  };

  const handleSendToStand = () => {
    audioEngine.unlock();
    setToolMode('pet');
    setActivePopover('none');
    canvasRef.current?.sendToStand();
    showToast('灰宝宝飞到树枝站架上歇脚看风景啦~');
  };

  const handleSendToCage = (action?: 'eat' | 'drink') => {
    audioEngine.unlock();
    setToolMode('pet');
    setActivePopover('none');
    canvasRef.current?.sendToCage(action);
  };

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
        cageFood: save.cageFood,
        cageWater: save.cageWater,
        careTasks: save.careTasks,
        endingWatched: save.endingWatched,
        bird: canvasRef.current?.getBirdState() ?? null,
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

  const visibleDecorList = DECOR_LIST.filter((d) => d.id !== 'lamp');
  const unlockedDecorList = visibleDecorList.filter((d) => save.clearedLevels.includes(d.unlockLevel));

  const dailyTasks = useMemo(
    () => [
      {
        id: 'refill-food',
        title: '给鸟笼食盆加食',
        desc: `当前食盆余粮 ${Math.round(save.cageFood)}% · 倒满新鲜谷物与蔬果粒`,
        done: save.careTasks.refillFoodCount >= 1,
        count: save.careTasks.refillFoodCount,
        actionLabel: save.cageFood < 100 ? '立即加食' : '再加满',
        onAction: handleRefillCageFood,
        badge: save.cageFood <= 25 ? '快空啦' : undefined,
        tone: 'honey' as const,
      },
      {
        id: 'refill-water',
        title: '给鸟笼水碗加水',
        desc: `当前水碗水量 ${Math.round(save.cageWater)}% · 换上清凉干净山泉水`,
        done: save.careTasks.refillWaterCount >= 1,
        count: save.careTasks.refillWaterCount,
        actionLabel: save.cageWater < 100 ? '立即加水' : '换新水',
        onAction: handleRefillCageWater,
        badge: save.cageWater <= 25 ? '快空啦' : undefined,
        tone: 'sky' as const,
      },
      {
        id: 'cage-eat-drink',
        title: '进鸟笼吃食喝水',
        desc: `笼内进食 ${save.careTasks.cageEatCount} 次 · 饮水 ${save.careTasks.cageDrinkCount} 次`,
        done: save.careTasks.cageEatCount >= 1 || save.careTasks.cageDrinkCount >= 1,
        count: save.careTasks.cageEatCount + save.careTasks.cageDrinkCount,
        actionLabel: save.cageFood >= save.cageWater ? '回笼吃食' : '回笼喝水',
        onAction: () => handleSendToCage(),
        tone: 'sage' as const,
      },
      {
        id: 'aerial-swing',
        title: '飞进藤蔓间的暗秋千',
        desc: `点击树枝藤蔓里的暗秋千或按钮，让灰宝宝随枝摇曳（已玩 ${save.careTasks.swingPlayCount} 次）`,
        done: save.careTasks.swingPlayCount >= 1,
        count: save.careTasks.swingPlayCount,
        actionLabel: '去荡秋千',
        onAction: handleSendToSwing,
        tone: 'peach' as const,
      },
      {
        id: 'perch-stand',
        title: '停上树枝站架歇脚',
        desc: `点击左侧树枝站架，让灰宝宝站高看风景（已停靠 ${save.careTasks.perchRestCount} 次）`,
        done: save.careTasks.perchRestCount >= 1,
        count: save.careTasks.perchRestCount,
        actionLabel: '飞上站架',
        onAction: handleSendToStand,
        tone: 'wood' as const,
      },
    ],
    [save.cageFood, save.cageWater, save.careTasks, handleRefillCageFood, handleRefillCageWater]
  );

  const activeDailyTasks = HABITAT_FIXTURES_VISIBLE
    ? dailyTasks
    : dailyTasks.filter((t) => t.id === 'cage-refill-food' || t.id === 'refill-food' || t.id === 'refill-water');

  const completedDailyTaskCount = activeDailyTasks.filter((t) => t.done).length;
  const needsCageRefill = save.cageFood <= 25 || save.cageWater <= 25;

  return (
    <div className="game-viewport">
      {/* Always-live Feather Land inspired hand-drawn sanctuary stage */}
      <SanctuaryCanvas
        ref={canvasRef}
        weather={save.weather}
        sceneTheme={save.sceneTheme ?? 'forest'}
        growthStage={growthStage}
        toolMode={toolMode}
        enabledDecor={save.enabledDecor}
        decorPositions={save.decorPositions}
        activeLevel={activeLevel}
        levelOutcome={levelOutcome}
        cageFood={save.cageFood}
        cageWater={save.cageWater}
        hideBird={screen === 'hatch'}
        onPetBird={handlePetBird}
        onFeedBird={handleFeedBird}
        onBirdFly={handleBirdFly}
        onBirdPerchStand={handleBirdPerchStand}
        onBirdSwing={handleBirdSwing}
        onCageEat={handleCageEat}
        onCageDrink={handleCageDrink}
        onRefillCageFood={handleRefillCageFood}
        onRefillCageWater={handleRefillCageWater}
        onNotify={showToast}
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
            {HABITAT_FIXTURES_VISIBLE && (
              <button
                type="button"
                className={`icon-circle-btn tasks-pill-btn ${activePopover === 'tasks' ? 'active' : ''} ${needsCageRefill ? 'needs-care' : ''}`}
                onClick={() => {
                  audioEngine.playClick();
                  setActivePopover((p) => (p === 'tasks' ? 'none' : 'tasks'));
                }}
                data-testid="tasks-btn"
                title="日常照护任务（加食、加水、秋千、站架）"
                aria-label="日常照护任务"
              >
                <ClipboardList size={16} />
                <span className="tasks-pill-label">
                  任务 {completedDailyTaskCount}/{activeDailyTasks.length}
                </span>
                {needsCageRefill && <span className="tasks-alert-dot" />}
              </button>
            )}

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
              {HABITAT_FIXTURES_VISIBLE
                ? '点击地面可撒粮，或直接点击右侧鸟笼食盆/水碗快速加食加水哦'
                : (save.sceneTheme ?? 'forest') === 'forest'
                  ? '轻点草地虚线投食区，撒下新鲜谷物与蔬果喂灰宝宝吧~'
                  : '轻点地毯虚线投食区，撒下新鲜谷物与蔬果喂灰宝宝吧~'}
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
              className="dock-tool-btn"
              onClick={handleTriggerFlight}
              data-testid="tool-fly-btn"
            >
              <Feather size={17} />
              <span>飞翔</span>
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

      {/* Daily Care Tasks Modal (加食、加水、鸟笼饮食、荡秋千、站架) */}
      {screen === 'habitat' && activePopover === 'tasks' && (
        <div className="modal-scrim" onClick={() => setActivePopover('none')}>
          <div
            className="paper-card modal-panel tasks-panel"
            onClick={(e) => e.stopPropagation()}
            data-testid="tasks-panel"
          >
            <div className="popover-header">
              <span>
                <ClipboardList size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                日常照护任务 ({completedDailyTaskCount}/{activeDailyTasks.length})
              </span>
              <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
                <X size={16} />
              </button>
            </div>

            {/* Cage Food & Water Live Meters + Quick Refill Controls */}
            <div className="cage-supply-box">
              <div className="supply-meter-card">
                <div className="supply-meter-head">
                  <span className="supply-name">
                    <Wheat size={15} /> 鸟笼食盆
                  </span>
                  <span className={`supply-pct ${save.cageFood <= 25 ? 'low' : ''}`}>
                    {Math.round(save.cageFood)}%
                  </span>
                </div>
                <div className="supply-bar-track">
                  <div
                    className="supply-bar-fill food"
                    style={{ width: `${Math.max(0, Math.min(100, save.cageFood))}%` }}
                  />
                </div>
                <div className="supply-btn-row">
                  <button
                    type="button"
                    className="btn-primary supply-action-btn"
                    onClick={handleRefillCageFood}
                    data-testid="task-refill-food-btn"
                  >
                    <Wheat size={14} />
                    <span>加食</span>
                  </button>
                  <button
                    type="button"
                    className="btn-soft supply-action-btn"
                    onClick={() => handleSendToCage('eat')}
                    data-testid="task-cage-eat-btn"
                  >
                    <Home size={14} />
                    <span>喊它进笼吃</span>
                  </button>
                </div>
              </div>

              <div className="supply-meter-card">
                <div className="supply-meter-head">
                  <span className="supply-name">
                    <Droplets size={15} /> 鸟笼水碗
                  </span>
                  <span className={`supply-pct ${save.cageWater <= 25 ? 'low' : ''}`}>
                    {Math.round(save.cageWater)}%
                  </span>
                </div>
                <div className="supply-bar-track">
                  <div
                    className="supply-bar-fill water"
                    style={{ width: `${Math.max(0, Math.min(100, save.cageWater))}%` }}
                  />
                </div>
                <div className="supply-btn-row">
                  <button
                    type="button"
                    className="btn-sky supply-action-btn"
                    onClick={handleRefillCageWater}
                    data-testid="task-refill-water-btn"
                  >
                    <Droplets size={14} />
                    <span>加水</span>
                  </button>
                  <button
                    type="button"
                    className="btn-soft supply-action-btn"
                    onClick={() => handleSendToCage('drink')}
                    data-testid="task-cage-drink-btn"
                  >
                    <Home size={14} />
                    <span>喊它进笼喝</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="daily-tasks-list">
              {activeDailyTasks.map((task) => (
                <div
                  key={task.id}
                  className={`daily-task-row ${task.done ? 'done' : ''}`}
                  data-testid={`daily-task-${task.id}`}
                >
                  <div className={`daily-task-check ${task.done ? 'done' : ''}`}>
                    {task.done ? <Check size={14} /> : <span className="task-dot" />}
                  </div>
                  <div className="daily-task-info">
                    <div className="daily-task-title">
                      <span>{task.title}</span>
                      {task.badge && <span className="task-urgent-pill">{task.badge}</span>}
                    </div>
                    <div className="daily-task-desc">{task.desc}</div>
                  </div>
                  <button
                    type="button"
                    className="btn-soft daily-task-go"
                    onClick={task.onAction}
                    data-testid={`daily-task-action-${task.id}`}
                  >
                    {task.actionLabel}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Weather Popover (Compact, centered-top safe, never clipped) */}
      {screen === 'habitat' && activePopover === 'weather' && (
        <div className="floating-popover popover-top-right" data-testid="weather-popover">
          <div className="popover-header">
            <span>栖息地场景与天气氛围</span>
            <button type="button" className="close-mini" onClick={() => setActivePopover('none')} aria-label="关闭">
              <X size={16} />
            </button>
          </div>

          <div className="theme-toggle-row">
            <span className="theme-toggle-label">生态场景：</span>
            <div className="theme-chip-group">
              <button
                type="button"
                className={`theme-chip ${(save.sceneTheme ?? 'forest') === 'forest' ? 'active' : ''}`}
                onClick={() => handleSceneThemeChange('forest')}
              >
                🌲 原野大树（Feather Land原版）
              </button>
              <button
                type="button"
                className={`theme-chip ${(save.sceneTheme ?? 'forest') === 'cottage' ? 'active' : ''}`}
                onClick={() => handleSceneThemeChange('cottage')}
              >
                🏡 阳光木屋（室内小窝）
              </button>
            </div>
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
              {visibleDecorList.map((item) => {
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
