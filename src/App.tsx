import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Activity,
  Laptop,
  Document,
  Menu,
  Close,
  Download,
  TrashCan,
  Timer,
  CheckmarkFilled,
} from '@carbon/icons-react';
import './App.css';
import { WEEKLY_ROUTINE } from './data/routine';
import {
  getDayIdFromDate,
  getWeekDates,
  toDateKey,
  useWorkoutStorage,
} from './hooks/useWorkoutStorage';
import { CalendarView } from './components/CalendarView';
import { SessionView } from './components/SessionView';
import { DeskBlockView } from './components/DeskBlockView';
import { ProtocolView } from './components/ProtocolView';
import { RestTimerBar } from './components/RestTimerBar';

type NavTab = 'calendar' | 'session' | 'desk' | 'protocol';

function playTimerBeep() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const beep = (startTime: number, freq: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.12, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.18);
    };
    beep(ctx.currentTime, 880);
    beep(ctx.currentTime + 0.22, 1174);
  } catch {
    // Ignore audio errors if blocked
  }
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate?.([150, 80, 150]);
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('session');
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [todayKey, setTodayKey] = useState<string>(() => toDateKey(new Date()));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const syncToday = () => {
      const now = new Date();
      const currentKey = toDateKey(now);
      if (currentKey !== todayKey) {
        setTodayKey(currentKey);
        setSelectedDate(now);
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncToday();
      }
    };
    window.addEventListener('focus', syncToday);
    document.addEventListener('visibilitychange', handleVisibility);
    const interval = window.setInterval(syncToday, 60_000);
    return () => {
      window.removeEventListener('focus', syncToday);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(interval);
    };
  }, [todayKey]);

  // Rest Timer state
  const [timerOpen, setTimerOpen] = useState(false);
  const [timerTotal, setTimerTotal] = useState(90);
  const [timerLeft, setTimerLeft] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerLabel, setTimerLabel] = useState('Descanso');
  const beepedRef = useRef(false);

  const {
    state,
    getLog,
    getSundayScenario,
    setSundayScenario,
    toggleSet,
    toggleAllSets,
    setWeight,
    toggleChecklistItem,
    toggleDeskDone,
    setNotes,
    toggleDayCompleted,
    clearAllData,
    exportBackup,
  } = useWorkoutStorage();

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (!beepedRef.current) {
            beepedRef.current = true;
            playTimerBeep();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const handleStartTimer = useCallback((seconds: number, label: string) => {
    beepedRef.current = false;
    setTimerTotal(seconds);
    setTimerLeft(seconds);
    setTimerLabel(label);
    setTimerRunning(true);
    setTimerOpen(true);
  }, []);

  const handleSelectDate = useCallback((date: Date, openSession = false) => {
    setSelectedDate(date);
    if (openSession) {
      setActiveTab('session');
    }
    setSidebarOpen(false);
  }, []);

  const weekDates = useMemo(() => getWeekDates(selectedDate), [selectedDate]);
  const selectedKey = toDateKey(selectedDate);
  const selectedDayId = getDayIdFromDate(selectedDate);

  // Count completed days in current selected week
  const weekCompletedCount = useMemo(() => {
    return weekDates.filter((d, idx) => {
      const key = toDateKey(d);
      const log = getLog(key);
      if (log.dayCompleted) return true;
      const routine = WEEKLY_ROUTINE[idx];
      if (routine.exercises.length > 0) {
        return routine.exercises.every((ex) => {
          const arr = log.completedSets[ex.id] ?? [];
          return arr.length === ex.setsCount && arr.every(Boolean);
        });
      }
      if (routine.specialChecklist) {
        return routine.specialChecklist.items.every((it) => log.checklist[it.id]);
      }
      return false;
    }).length;
  }, [weekDates, getLog]);

  const navItems: { id: NavTab; label: string; icon: typeof Calendar }[] = [
    { id: 'calendar', label: 'Calendario', icon: Calendar },
    { id: 'session', label: 'Sesión', icon: Activity },
    { id: 'desk', label: 'Escritorio', icon: Laptop },
    { id: 'protocol', label: 'Protocolo', icon: Document },
  ];

  return (
    <div className="app-shell">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Brand */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 6px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '2px',
                    background: 'hsl(var(--primary-500))',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                  }}
                >
                  RUTINA // 21:10
                </span>
              </div>
              <div className="label-upper" style={{ color: 'hsl(var(--neutral-500))', marginTop: '2px' }}>
                Potencia · Postura · Fútbol
              </div>
            </div>

            {sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="ds-btn ds-btn-ghost"
                style={{ width: '30px', padding: 0 }}
                aria-label="Cerrar menú"
              >
                <Close size={16} />
              </button>
            )}
          </div>

          {/* Primary Navigation */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div
              className="label-upper"
              style={{ color: 'hsl(var(--neutral-500))', padding: '0 8px', marginBottom: '4px' }}
            >
              Vistas
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className="ds-btn"
                  style={{
                    justifyContent: 'flex-start',
                    width: '100%',
                    padding: '0 10px',
                    background: isActive ? 'hsl(var(--neutral-800))' : 'transparent',
                    color: isActive ? 'hsl(var(--foreground))' : 'hsl(var(--neutral-400))',
                    border: isActive
                      ? '0.5px solid hsl(var(--neutral-700))'
                      : '0.5px solid transparent',
                  }}
                >
                  <Icon
                    size={15}
                    style={{ color: isActive ? 'hsl(var(--primary-400))' : 'currentColor' }}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* 7-Day Quick Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 8px',
                marginBottom: '4px',
              }}
            >
              <span className="label-upper" style={{ color: 'hsl(var(--neutral-500))' }}>
                Semana actual
              </span>
              <span className="font-mono-code" style={{ color: 'hsl(var(--primary-400))' }}>
                {weekCompletedCount}/7
              </span>
            </div>

            {WEEKLY_ROUTINE.map((r, idx) => {
              const d = weekDates[idx];
              const dKey = toDateKey(d);
              const log = getLog(dKey);
              const isSelected = dKey === selectedKey && activeTab === 'session';
              const isDone =
                log.dayCompleted ||
                (r.exercises.length > 0 &&
                  r.exercises.every((ex) => {
                    const arr = log.completedSets[ex.id] ?? [];
                    return arr.length === ex.setsCount && arr.every(Boolean);
                  })) ||
                (r.specialChecklist
                  ? r.specialChecklist.items.every((it) => log.checklist[it.id])
                  : false);

              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectDate(d, true)}
                  className="ds-btn"
                  style={{
                    justifyContent: 'space-between',
                    width: '100%',
                    height: '30px',
                    padding: '0 10px',
                    background: isSelected ? 'hsl(var(--primary-950))' : 'transparent',
                    color: isSelected ? 'hsl(var(--primary-200))' : 'hsl(var(--neutral-300))',
                    border: isSelected
                      ? '0.5px solid hsl(var(--primary-800))'
                      : '0.5px solid transparent',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      className="font-mono-code"
                      style={{
                        color: isSelected ? 'hsl(var(--primary-400))' : 'hsl(var(--neutral-500))',
                        width: '18px',
                        textAlign: 'left',
                      }}
                    >
                      {String(d.getDate()).padStart(2, '0')}
                    </span>
                    <span style={{ fontSize: '12.5px' }}>{r.name}</span>
                  </span>

                  {isDone ? (
                    <CheckmarkFilled size={13} style={{ color: '#4ade80' }} />
                  ) : (
                    <span
                      style={{
                        fontSize: '10px',
                        color: 'hsl(var(--neutral-500))',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {r.shortName}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer: Progress + Storage Controls */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            paddingTop: '14px',
            borderTop: '0.5px solid hsl(var(--border))',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '6px',
              }}
            >
              <span className="label-upper" style={{ color: 'hsl(var(--neutral-500))' }}>
                Adherencia semanal
              </span>
              <span className="font-mono-code" style={{ color: 'hsl(var(--neutral-300))' }}>
                {Math.round((weekCompletedCount / 7) * 100)}%
              </span>
            </div>
            <div
              style={{
                height: '4px',
                background: 'hsl(var(--neutral-800))',
                borderRadius: '999px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${(weekCompletedCount / 7) * 100}%`,
                  background: 'hsl(var(--primary-500))',
                  transition: 'width 200ms ease',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              onClick={exportBackup}
              className="ds-btn ds-btn-outline"
              style={{ flex: 1, height: '30px', fontSize: '11.5px' }}
              title="Descargar respaldo JSON de tus registros"
            >
              <Download size={13} />
              <span>Respaldo</span>
            </button>

            {confirmReset ? (
              <button
                type="button"
                onClick={() => {
                  clearAllData();
                  setConfirmReset(false);
                }}
                className="ds-btn ds-btn-primary"
                style={{ height: '30px', fontSize: '11.5px' }}
              >
                Confirmar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                onMouseLeave={() => setConfirmReset(false)}
                className="ds-btn ds-btn-ghost"
                style={{ width: '30px', height: '30px', padding: 0 }}
                title="Reiniciar datos guardados"
                aria-label="Reiniciar datos guardados"
              >
                <TrashCan size={14} />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="app-main">
        {/* Mobile Topbar */}
        <header className="mobile-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="ds-btn ds-btn-ghost"
              style={{ width: '34px', height: '34px', padding: 0 }}
              aria-label="Abrir menú"
            >
              <Menu size={18} />
            </button>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              RUTINA // 21:10
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleStartTimer(90, 'Descanso rápido')}
            className="ds-btn ds-btn-outline"
            style={{ height: '30px', fontSize: '12px' }}
          >
            <Timer size={14} style={{ color: 'hsl(var(--primary-400))' }} />
            <span>90s</span>
          </button>
        </header>

        {/* Mobile Quick 7-Day Strip (visible in Session view) */}
        {activeTab === 'session' && (
          <div className="mobile-day-strip">
            {WEEKLY_ROUTINE.map((r, idx) => {
              const d = weekDates[idx];
              const isSelected = r.id === selectedDayId;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectDate(d, true)}
                  className="ds-btn"
                  style={{
                    height: '30px',
                    padding: '0 10px',
                    fontSize: '11.5px',
                    fontFamily: 'var(--font-mono)',
                    flexShrink: 0,
                    background: isSelected ? 'var(--primary-cta)' : 'hsl(var(--card))',
                    color: isSelected ? '#fff' : 'hsl(var(--neutral-300))',
                    border: isSelected ? 'none' : '0.5px solid hsl(var(--border))',
                  }}
                >
                  {r.shortName} {d.getDate()}
                </button>
              );
            })}
          </div>
        )}

        {/* Active View */}
        <main className="app-content">
          {activeTab === 'calendar' && (
            <CalendarView
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
              getLog={getLog}
              getSundayScenario={getSundayScenario}
            />
          )}

          {activeTab === 'session' && (
            <SessionView
              selectedDate={selectedDate}
              getLog={getLog}
              getSundayScenario={getSundayScenario}
              onSetSundayScenario={setSundayScenario}
              lastWeights={state.lastWeights}
              onToggleSet={toggleSet}
              onToggleAllSets={toggleAllSets}
              onSetWeight={setWeight}
              onToggleChecklistItem={toggleChecklistItem}
              onToggleDeskDone={toggleDeskDone}
              onSetNotes={setNotes}
              onToggleDayCompleted={toggleDayCompleted}
              onStartTimer={handleStartTimer}
              onOpenDeskView={() => setActiveTab('desk')}
              onGoToday={() => setSelectedDate(new Date())}
            />
          )}

          {activeTab === 'desk' && (
            <DeskBlockView
              selectedDate={selectedDate}
              getLog={getLog}
              onToggleDeskDone={toggleDeskDone}
              onStartTimer={handleStartTimer}
            />
          )}

          {activeTab === 'protocol' && <ProtocolView />}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav" aria-label="Navegación principal móvil">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                background: 'transparent',
                border: 'none',
                color: isActive ? 'hsl(var(--primary-400))' : 'hsl(var(--neutral-400))',
                fontSize: '10.5px',
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Rest Timer Floating Bar */}
      {timerOpen && (
        <RestTimerBar
          secondsLeft={timerLeft}
          totalSeconds={timerTotal}
          isRunning={timerRunning}
          label={timerLabel}
          onToggle={() => setTimerRunning((r) => !r)}
          onReset={() => {
            beepedRef.current = false;
            setTimerLeft(timerTotal);
            setTimerRunning(true);
          }}
          onClose={() => {
            setTimerRunning(false);
            setTimerOpen(false);
          }}
        />
      )}
    </div>
  );
}

export default App;
