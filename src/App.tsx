import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Activity,
  Laptop,
  Document,
  Menu,
  Close,
  Timer,
} from '@carbon/icons-react';
import './App.css';
import { WEEKLY_ROUTINE } from './data/routine';
import type { DayId } from './data/routine';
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

const DAY_IDS: DayId[] = [
  'lunes',
  'martes',
  'miercoles',
  'jueves',
  'viernes',
  'sabado',
  'domingo',
];

function parseHashRoute(hash: string): { tab: NavTab; date?: Date } {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!clean) return { tab: 'session' };

  const [section, param] = clean.split('/');
  if (section === 'calendario') return { tab: 'calendar' };
  if (section === 'escritorio') return { tab: 'desk' };
  if (section === 'protocolo') return { tab: 'protocol' };

  if (section === 'sesion') {
    if (!param) return { tab: 'session', date: new Date() };

    // Match YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(param)) {
      const [y, m, d] = param.split('-').map(Number);
      const parsed = new Date(y, m - 1, d);
      if (!Number.isNaN(parsed.getTime())) {
        return { tab: 'session', date: parsed };
      }
    }

    // Match day name (lunes..domingo) in current week
    const dayIdx = DAY_IDS.indexOf(param as DayId);
    if (dayIdx !== -1) {
      const week = getWeekDates(new Date());
      return { tab: 'session', date: week[dayIdx] };
    }

    return { tab: 'session', date: new Date() };
  }

  return { tab: 'session' };
}

function buildHashUrl(tab: NavTab, date: Date): string {
  if (tab === 'calendar') return '#/calendario';
  if (tab === 'desk') return '#/escritorio';
  if (tab === 'protocol') return '#/protocolo';

  const todayKey = toDateKey(new Date());
  const dateKey = toDateKey(date);
  const currentWeek = getWeekDates(new Date());
  const inCurrentWeek = currentWeek.some((d) => toDateKey(d) === dateKey);

  if (dateKey === todayKey) {
    return `#/sesion/${getDayIdFromDate(date)}`;
  }
  if (inCurrentWeek) {
    return `#/sesion/${getDayIdFromDate(date)}`;
  }
  return `#/sesion/${dateKey}`;
}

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
  const initialRoute = useMemo(() => parseHashRoute(window.location.hash), []);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [selectedDate, setSelectedDate] = useState<Date>(() => initialRoute.date ?? new Date());
  const [todayKey, setTodayKey] = useState<string>(() => toDateKey(new Date()));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync URL hash whenever tab or selectedDate changes
  useEffect(() => {
    const targetHash = buildHashUrl(activeTab, selectedDate);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [activeTab, selectedDate]);

  // Listen for browser back/forward or manual hash edits
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setActiveTab(parsed.tab);
      if (parsed.date) {
        setSelectedDate(parsed.date);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Auto-detect day change when tab regains focus on a new day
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
    getSundayScenario,
    setSundayScenario,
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

      {/* Borderless Des Sidebar */}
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
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                >
                  <rect width="32" height="32" rx="7" fill="#171717" />
                  <rect x="0.5" y="0.5" width="31" height="31" rx="6.5" stroke="#262626" strokeWidth="1" />
                  <path
                    d="M8.5 23.5V8.5H15.5C18.5376 8.5 21 10.9624 21 14C21 15.86 20.077 17.504 18.664 18.5"
                    stroke="#FAFAFA"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                  <path
                    d="M14.5 16.5L21.5 23.5"
                    stroke="#FAFAFA"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                  <circle cx="22.5" cy="9.5" r="2.2" fill="#FF540A" />
                </svg>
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
                    background: isActive ? 'hsl(var(--accent))' : 'transparent',
                    color: isActive ? 'hsl(var(--foreground))' : 'hsl(var(--neutral-400))',
                    border: 'none',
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
              className="label-upper"
              style={{ color: 'hsl(var(--neutral-500))', padding: '0 8px', marginBottom: '4px' }}
            >
              Semana actual
            </div>

            {WEEKLY_ROUTINE.map((r, idx) => {
              const d = weekDates[idx];
              const dKey = toDateKey(d);
              const isSelected = dKey === selectedKey && activeTab === 'session';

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
                    background: isSelected ? 'hsl(var(--accent))' : 'transparent',
                    color: isSelected ? 'hsl(var(--foreground))' : 'hsl(var(--neutral-300))',
                    border: 'none',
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

                  <span
                    style={{
                      fontSize: '10px',
                      color: 'hsl(var(--neutral-500))',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {r.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            paddingTop: '12px',
            borderTop: '0.5px solid hsl(var(--border))',
          }}
        >
          <div
            className="label-upper"
            style={{
              color: 'hsl(var(--neutral-500))',
              fontSize: '10px',
              marginBottom: '2px',
            }}
          >
            Última actualización
          </div>
          <div
            className="font-mono-code"
            style={{
              color: 'hsl(var(--neutral-300))',
              fontSize: '11px',
            }}
          >
            {new Intl.DateTimeFormat('es-MX', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            }).format(new Date(__BUILD_TIME__))}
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
                    background: isSelected ? 'hsl(var(--accent))' : 'hsl(var(--card))',
                    color: isSelected ? 'hsl(var(--foreground))' : 'hsl(var(--neutral-400))',
                    border: 'none',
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
              getSundayScenario={getSundayScenario}
            />
          )}

          {activeTab === 'session' && (
            <SessionView
              selectedDate={selectedDate}
              getSundayScenario={getSundayScenario}
              onSetSundayScenario={setSundayScenario}
              onStartTimer={handleStartTimer}
              onOpenDeskView={() => setActiveTab('desk')}
              onGoToday={() => setSelectedDate(new Date())}
            />
          )}

          {activeTab === 'desk' && (
            <DeskBlockView onStartTimer={handleStartTimer} />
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
