import { useMemo, useState } from 'react';
import {
  CheckmarkFilled,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Time,
  Flash,
} from '@carbon/icons-react';
import {
  MONDAY_SCENARIO_B,
  SUNDAY_RAIN_VARIANT,
  WEEKLY_ROUTINE,
} from '../data/routine';
import type { DayRoutine, SundayScenario } from '../data/routine';
import {
  getDayIdFromDate,
  getPrecedingSundayKey,
  getWeekDates,
  toDateKey,
  type DateLog,
} from '../hooks/useWorkoutStorage';

interface CalendarViewProps {
  selectedDate: Date;
  onSelectDate: (date: Date, openSession?: boolean) => void;
  getLog: (dateKey: string) => DateLog;
  getSundayScenario: (sundayKey: string) => SundayScenario;
}

const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const WEEKDAY_HEADERS = ['LUN', 'MAR', 'MIE', 'JUE', 'VIE', 'SAB', 'DOM'];

function getRoutineProgress(routine: DayRoutine, log: DateLog): { done: number; total: number } {
  if (routine.exercises.length > 0) {
    let done = 0;
    for (const ex of routine.exercises) {
      const arr = log.completedSets[ex.id] ?? [];
      if (arr.length === ex.setsCount && arr.every(Boolean)) {
        done += 1;
      }
    }
    return { done, total: routine.exercises.length };
  }
  if (routine.specialChecklist) {
    const total = routine.specialChecklist.items.length;
    const done = routine.specialChecklist.items.filter((it) => log.checklist[it.id]).length;
    return { done, total };
  }
  return { done: 0, total: 0 };
}

export function CalendarView({
  selectedDate,
  onSelectDate,
  getLog,
  getSundayScenario,
}: CalendarViewProps) {
  const today = useMemo(() => new Date(), []);
  const todayKey = toDateKey(today);
  const selectedKey = toDateKey(selectedDate);

  const [viewMonth, setViewMonth] = useState(
    () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
  );

  const weekDates = useMemo(() => getWeekDates(selectedDate), [selectedDate]);

  const monthDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const jsDay = firstDayOfMonth.getDay(); // 0=Sun..6=Sat
    const startOffset = jsDay === 0 ? 6 : jsDay - 1; // Monday-first

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(year, month, d));
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [viewMonth]);

  const handlePrevMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleGoToday = () => {
    const now = new Date();
    setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    onSelectDate(now, false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div>
          <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '4px' }}>
            Planificación Integrada
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: '28px',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Calendario Semanal
          </h1>
        </div>

        <button type="button" onClick={handleGoToday} className="ds-btn ds-btn-outline">
          <CalendarIcon size={15} />
          <span>Ir a hoy</span>
        </button>
      </div>

      {/* Integrated Weekly Overview */}
      <section className="ds-surface" style={{ padding: '16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
            gap: '8px',
          }}
        >
          <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
            Semana del {weekDates[0].getDate()} al {weekDates[6].getDate()} de{' '}
            {MONTH_NAMES[weekDates[6].getMonth()]}
          </span>
          <span className="font-mono-code" style={{ color: 'hsl(var(--neutral-400))' }}>
            21:10 HRS · 4 SESIONES + PARTIDO
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '8px',
          }}
        >
          {WEEKLY_ROUTINE.map((baseRoutine, idx) => {
            const date = weekDates[idx];
            const dateKey = toDateKey(date);
            const isRain = getSundayScenario(getPrecedingSundayKey(date)) === 'rain';
            const routine: DayRoutine =
              baseRoutine.id === 'lunes' && isRain
                ? { ...baseRoutine, ...MONDAY_SCENARIO_B }
                : baseRoutine.id === 'domingo' && isRain
                ? {
                    ...baseRoutine,
                    focus: SUNDAY_RAIN_VARIANT.focus,
                    duration: SUNDAY_RAIN_VARIANT.duration,
                    rpe: SUNDAY_RAIN_VARIANT.rpe,
                    intensityLevel: 'rest',
                    specialChecklist: SUNDAY_RAIN_VARIANT.specialChecklist,
                  }
                : baseRoutine;
            const log = getLog(dateKey);
            const { done, total } = getRoutineProgress(routine, log);
            const isComplete = log.dayCompleted || (total > 0 && done === total);
            const isSelected = dateKey === selectedKey;
            const isToday = dateKey === todayKey;

            return (
              <button
                key={routine.id}
                type="button"
                onClick={() => onSelectDate(date, true)}
                className="ds-surface-nested"
                style={{
                  textAlign: 'left',
                  padding: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                  borderColor: isSelected
                    ? 'hsl(var(--primary-500))'
                    : isComplete
                    ? 'rgba(34, 197, 94, 0.35)'
                    : 'hsl(var(--border))',
                  background: isSelected ? 'hsl(var(--neutral-900))' : 'hsl(var(--background))',
                  transition: 'border-color 140ms ease, background-color 140ms ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span
                      className="label-upper tabular-nums"
                      style={{
                        color: isToday ? 'hsl(var(--primary-400))' : 'hsl(var(--neutral-300))',
                        fontWeight: 600,
                      }}
                    >
                      {routine.name} {date.getDate()}
                    </span>
                    {isToday && (
                      <span className="ds-badge ds-badge-primary" style={{ height: '18px', fontSize: '9px' }}>
                        Hoy
                      </span>
                    )}
                  </div>

                  {isComplete ? (
                    <CheckmarkFilled size={15} style={{ color: '#4ade80', flexShrink: 0 }} />
                  ) : (
                    <span className="font-mono-code" style={{ color: 'hsl(var(--neutral-500))' }}>
                      {total > 0 ? `${done}/${total}` : '—'}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '13px', fontWeight: 500, color: 'hsl(var(--foreground))', lineHeight: 1.35 }}>
                  {routine.focus}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '6px',
                    paddingTop: '6px',
                    borderTop: '0.5px solid hsl(var(--border))',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11px',
                      color: 'hsl(var(--neutral-400))',
                    }}
                    className="tabular-nums"
                  >
                    <Time size={12} />
                    {routine.duration}
                  </span>
                  <span
                    className={
                      routine.intensityLevel === 'high' || routine.intensityLevel === 'match'
                        ? 'ds-badge ds-badge-primary'
                        : 'ds-badge ds-badge-muted'
                    }
                    style={{ height: '20px', fontSize: '10px' }}
                  >
                    <Flash size={11} />
                    {routine.rpe}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Monthly Calendar Grid */}
      <section className="ds-surface" style={{ padding: '16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '14px',
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: '18px',
                fontWeight: 500,
                letterSpacing: '-0.02em',
              }}
            >
              {MONTH_NAMES[viewMonth.getMonth()]} {viewMonth.getFullYear()}
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'hsl(var(--neutral-400))' }}>
              Toca cualquier fecha para abrir y registrar esa sesión en el navegador.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              onClick={handlePrevMonth}
              className="ds-btn ds-btn-outline"
              style={{ width: '32px', padding: 0 }}
              aria-label="Mes anterior"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              className="ds-btn ds-btn-outline"
              style={{ width: '32px', padding: 0 }}
              aria-label="Mes siguiente"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
            gap: '4px',
            marginBottom: '6px',
          }}
        >
          {WEEKDAY_HEADERS.map((wd) => (
            <div
              key={wd}
              className="label-upper"
              style={{
                textAlign: 'center',
                color: 'hsl(var(--neutral-500))',
                padding: '4px 0',
              }}
            >
              {wd}
            </div>
          ))}
        </div>

        {/* Calendar Cells */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
            gap: '4px',
          }}
        >
          {monthDays.map((cellDate, i) => {
            if (!cellDate) {
              return <div key={`empty-${i}`} style={{ height: '54px' }} />;
            }

            const key = toDateKey(cellDate);
            const dayId = getDayIdFromDate(cellDate);
            const routine = WEEKLY_ROUTINE.find((r) => r.id === dayId)!;
            const log = getLog(key);
            const { done, total } = getRoutineProgress(routine, log);
            const isComplete = log.dayCompleted || (total > 0 && done === total);
            const hasActivity =
              isComplete ||
              done > 0 ||
              log.deskDone ||
              Boolean(log.notes.trim()) ||
              Object.values(log.checklist).some(Boolean);
            const isSelected = key === selectedKey;
            const isToday = key === todayKey;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDate(cellDate, true)}
                className="ds-surface-nested"
                style={{
                  height: '54px',
                  padding: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  borderColor: isSelected
                    ? 'hsl(var(--primary-500))'
                    : isToday
                    ? 'hsl(var(--neutral-500))'
                    : 'hsl(var(--border))',
                  background: isSelected ? 'hsl(var(--neutral-800))' : 'hsl(var(--background))',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    className="tabular-nums"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      fontWeight: isToday ? 700 : 500,
                      color: isToday ? 'hsl(var(--primary-400))' : 'hsl(var(--foreground))',
                    }}
                  >
                    {cellDate.getDate()}
                  </span>

                  {isComplete ? (
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '999px',
                        background: '#4ade80',
                      }}
                      title="Sesión completada"
                    />
                  ) : hasActivity ? (
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '999px',
                        background: 'hsl(var(--primary-500))',
                      }}
                      title="Progreso guardado"
                    />
                  ) : null}
                </div>

                <span
                  style={{
                    fontSize: '10px',
                    color: 'hsl(var(--neutral-400))',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '100%',
                  }}
                >
                  {routine.id === 'domingo'
                    ? 'Partido'
                    : routine.id === 'jueves'
                    ? 'Descanso'
                    : routine.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
