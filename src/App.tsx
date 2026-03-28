import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { ConfigView } from './components/ConfigView';
import { TimerView } from './components/TimerView';
import { useTimer } from './hooks/useTimer';
import { useAudio } from './hooks/useAudio';
import { useNotification } from './hooks/useNotification';
import { backgrounds } from './data/backgrounds';
import { fonts } from './data/fonts';
import type { ViewMode, TimerPhase, AppConfig } from './types';

const LS_CONFIG_KEY = 'pomodoro_config';

function loadConfig(): AppConfig {
  try {
    const raw = localStorage.getItem(LS_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        studyTime: parsed.studyTime ?? 25,
        breakTime: parsed.breakTime ?? 5,
        selectedBg: parsed.selectedBg ?? backgrounds[0],
        selectedFont: parsed.selectedFont ?? fonts[0].value,
        dailyGoal: parsed.dailyGoal ?? 8,
        sessionsCompleted: parsed.sessionsCompleted ?? 0,
        quote: parsed.quote ?? 'Arre arre arre, caballo que más le trote sí, caballo más le trone no!!',
        lastSessionDate: parsed.lastSessionDate ?? '',
        streak: parsed.streak ?? 0,
      };
    }
  } catch { /* ignore */ }
  return {
    studyTime: 25,
    breakTime: 5,
    selectedBg: backgrounds[0],
    selectedFont: fonts[0].value,
    dailyGoal: 8,
    sessionsCompleted: 0,
    quote: 'Arre arre arre, caballo que más le trote sí, caballo más le trone no!!',
    lastSessionDate: '',
    streak: 0,
  };
}

function saveConfig(config: AppConfig) {
  localStorage.setItem(LS_CONFIG_KEY, JSON.stringify(config));
}

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function App() {
  const [config, setConfig] = useState<AppConfig>(loadConfig);
  const [view, setView] = useState<ViewMode>(() => {
    const savedStatus = localStorage.getItem('pomodoro_status');
    return savedStatus === 'running' || savedStatus === 'paused' ? 'timer' : 'config';
  });

  const { initialize: initAudio, playChime } = useAudio();
  const { requestPermission, notify } = useNotification();

  const updateConfig = useCallback((partial: Partial<AppConfig>) => {
    setConfig(prev => {
      const next = { ...prev, ...partial };
      saveConfig(next);
      return next;
    });
  }, []);

  const handlePhaseComplete = useCallback((completedPhase: TimerPhase) => {
    playChime();

    if (completedPhase === 'study') {
      const today = getToday();
      setConfig(prev => {
        const newCompleted = prev.sessionsCompleted + 1;
        let newStreak = prev.streak;
        const lastDate = prev.lastSessionDate;

        if (lastDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().slice(0, 10);
          newStreak = lastDate === yesterdayStr ? prev.streak + 1 : 1;
        }

        const next = {
          ...prev,
          sessionsCompleted: newCompleted,
          lastSessionDate: today,
          streak: newStreak,
        };
        saveConfig(next);
        return next;
      });

      notify('Pomodoro Complete!', 'Great work! Time for a break.');
    } else {
      notify('Break Over!', 'Ready to focus again?');
    }
  }, [playChime, notify]);

  const timer = useTimer({
    studyTimeMin: config.studyTime,
    breakTimeMin: config.breakTime,
    onPhaseComplete: handlePhaseComplete,
  });

  const handleFirstClick = useCallback(() => {
    initAudio();
    requestPermission();
  }, [initAudio, requestPermission]);

  const handleStartSession = useCallback(() => {
    handleFirstClick();
    timer.start();
    setView('timer');
  }, [handleFirstClick, timer]);

  const handleStartPause = useCallback(() => {
    handleFirstClick();
    if (timer.status === 'running') {
      timer.pause();
    } else {
      timer.start();
    }
  }, [handleFirstClick, timer]);

  const handleReturn = useCallback(() => {
    timer.fullReset();
    setView('config');
  }, [timer]);

  // Apply selected font globally
  const currentFont = fonts.find(f => f.value === config.selectedFont) || fonts[0];
  useEffect(() => {
    document.body.style.fontFamily = currentFont.cssFamily;
  }, [currentFont]);

  // Reset sessions if day changed
  useEffect(() => {
    const today = getToday();
    if (config.lastSessionDate && config.lastSessionDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().slice(0, 10);
      if (config.lastSessionDate !== yesterdayStr) {
        updateConfig({ sessionsCompleted: 0, streak: 0 });
      } else {
        updateConfig({ sessionsCompleted: 0 });
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: currentFont.cssFamily }}>
      <Header />

      <AnimatePresence mode="wait">
        {view === 'config' ? (
          <motion.div
            key="config"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1"
          >
            <ConfigView
              studyTime={config.studyTime}
              breakTime={config.breakTime}
              selectedBg={config.selectedBg}
              selectedFont={config.selectedFont}
              dailyGoal={config.dailyGoal}
              sessionsCompleted={config.sessionsCompleted}
              quote={config.quote}
              streak={config.streak}
              minutes={timer.minutes}
              seconds={timer.seconds}
              onStudyTimeChange={(v) => updateConfig({ studyTime: v })}
              onBreakTimeChange={(v) => updateConfig({ breakTime: v })}
              onBgChange={(bg) => updateConfig({ selectedBg: bg })}
              onFontChange={(font) => updateConfig({ selectedFont: font })}
              onGoalChange={(v) => updateConfig({ dailyGoal: v })}
              onQuoteChange={(v) => updateConfig({ quote: v })}
              onStart={handleStartSession}
            />
          </motion.div>
        ) : (
          <motion.div
            key="timer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1"
          >
            <TimerView
              phase={timer.phase}
              status={timer.status}
              minutes={timer.minutes}
              seconds={timer.seconds}
              selectedBg={config.selectedBg}
              sessionsCompleted={config.sessionsCompleted}
              dailyGoal={config.dailyGoal}
              quote={config.quote}
              streak={config.streak}
              onGoalChange={(v) => updateConfig({ dailyGoal: v })}
              onQuoteChange={(v) => updateConfig({ quote: v })}
              onStartPause={handleStartPause}
              onReset={timer.reset}
              onReturn={handleReturn}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
