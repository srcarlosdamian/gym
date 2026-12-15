import {
  Checkmark,
  CheckmarkFilled,
  Flash,
  Time,
  Timer,
  Laptop,
  ArrowRight,
} from '@carbon/icons-react';
import { DESK_MICRO_BLOCK, WEEKLY_ROUTINE } from '../data/routine';
import type { DateLog } from '../hooks/useWorkoutStorage';
import { getDayIdFromDate, toDateKey } from '../hooks/useWorkoutStorage';

interface SessionViewProps {
  selectedDate: Date;
  getLog: (dateKey: string) => DateLog;
  lastWeights: Record<string, { weight: string; date: string }>;
  onToggleSet: (dateKey: string, exerciseId: string, setIdx: number, totalSets: number) => void;
  onToggleAllSets: (dateKey: string, exerciseId: string, totalSets: number) => void;
  onSetWeight: (dateKey: string, exerciseId: string, weight: string) => void;
  onToggleChecklistItem: (dateKey: string, itemId: string) => void;
  onToggleDeskDone: (dateKey: string) => void;
  onSetNotes: (dateKey: string, notes: string) => void;
  onToggleDayCompleted: (dateKey: string) => void;
  onStartTimer: (seconds: number, label: string) => void;
  onOpenDeskView: () => void;
}

const MONTH_SHORT = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

export function SessionView({
  selectedDate,
  getLog,
  lastWeights,
  onToggleSet,
  onToggleAllSets,
  onSetWeight,
  onToggleChecklistItem,
  onToggleDeskDone,
  onSetNotes,
  onToggleDayCompleted,
  onStartTimer,
  onOpenDeskView,
}: SessionViewProps) {
  const dayId = getDayIdFromDate(selectedDate);
  const routine = WEEKLY_ROUTINE.find((r) => r.id === dayId)!;
  const dateKey = toDateKey(selectedDate);
  const log = getLog(dateKey);

  const isWeekday = routine.dayIndex >= 0 && routine.dayIndex <= 4;

  const completedExercisesCount = routine.exercises.filter((ex) => {
    const arr = log.completedSets[ex.id] ?? [];
    return arr.length === ex.setsCount && arr.every(Boolean);
  }).length;

  const isSessionComplete =
    log.dayCompleted ||
    (routine.exercises.length > 0 && completedExercisesCount === routine.exercises.length);

  const formattedDate = `${routine.name}, ${selectedDate.getDate()} ${
    MONTH_SHORT[selectedDate.getMonth()]
  } ${selectedDate.getFullYear()}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Session Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        <div style={{ maxWidth: '680px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '6px',
            }}
          >
            <span className="label-upper tabular-nums" style={{ color: 'hsl(var(--primary-400))' }}>
              {formattedDate}
            </span>
            <span className="ds-badge ds-badge-muted">
              <Time size={12} />
              {routine.duration}
            </span>
            <span
              className={
                routine.intensityLevel === 'high' || routine.intensityLevel === 'match'
                  ? 'ds-badge ds-badge-primary'
                  : 'ds-badge ds-badge-muted'
              }
            >
              <Flash size={12} />
              {routine.rpe}
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: '26px',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
            }}
          >
            {routine.focus}
          </h1>

          <p
            style={{
              margin: '8px 0 0',
              fontSize: '13.5px',
              color: 'hsl(var(--neutral-300))',
              lineHeight: 1.5,
            }}
          >
            {routine.objective}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleDayCompleted(dateKey)}
          className={isSessionComplete ? 'ds-btn ds-btn-tonal' : 'ds-btn ds-btn-primary'}
          style={{ flexShrink: 0 }}
        >
          {isSessionComplete ? <CheckmarkFilled size={15} /> : <Checkmark size={15} />}
          <span>{isSessionComplete ? 'Sesión completada' : 'Marcar completada'}</span>
        </button>
      </div>

      {/* Weekday Desk Micro-Block Quick Bar */}
      {isWeekday && (
        <div
          className="ds-surface"
          style={{
            padding: '12px 14px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            borderColor: log.deskDone ? 'rgba(34, 197, 94, 0.35)' : 'hsl(var(--border))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <button
              type="button"
              onClick={() => onToggleDeskDone(dateKey)}
              className="ds-btn ds-btn-outline"
              style={{
                width: '32px',
                padding: 0,
                borderColor: log.deskDone ? '#4ade80' : 'hsl(var(--neutral-700))',
                background: log.deskDone ? 'rgba(22, 101, 52, 0.25)' : 'transparent',
                color: log.deskDone ? '#86efac' : 'hsl(var(--neutral-400))',
              }}
              aria-label="Completar micro-bloque de escritorio"
            >
              <Checkmark size={15} />
            </button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Laptop size={14} style={{ color: 'hsl(var(--primary-400))' }} />
                <span style={{ fontSize: '13px', fontWeight: 500 }}>
                  {DESK_MICRO_BLOCK.title}
                </span>
                <span className="font-mono-code" style={{ color: 'hsl(var(--neutral-400))' }}>
                  5–7 min
                </span>
              </div>
              <div style={{ fontSize: '12px', color: 'hsl(var(--neutral-400))' }}>
                Y/W boca abajo (2×10) + Estiramiento de psoas (2×30s/lado)
              </div>
            </div>
          </div>

          <button type="button" onClick={onOpenDeskView} className="ds-btn ds-btn-ghost">
            <span>Ver guía</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Minimalist Biomechanical Diagram */}
      {routine.diagram && (
        <section className="ds-surface" style={{ overflow: 'hidden' }}>
          <div
            style={{
              aspectRatio: '16 / 9',
              maxHeight: '320px',
              width: '100%',
              background: '#171717',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderBottom: '0.5px solid hsl(var(--border))',
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL}${routine.diagram.src}`}
              alt={routine.diagram.caption}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
          <div
            style={{
              padding: '10px 14px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
              {routine.diagram.caption}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {routine.diagram.poses.map((pose, idx) => (
                <span key={pose} className="ds-badge ds-badge-muted" style={{ textTransform: 'none' }}>
                  <span className="font-mono-code" style={{ color: 'hsl(var(--primary-400))' }}>
                    0{idx + 1}
                  </span>
                  {pose}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Exercises List */}
      {routine.exercises.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
              Bloque Principal · {routine.scheduleTime}
            </span>
            <span className="font-mono-code" style={{ color: 'hsl(var(--neutral-300))' }}>
              {completedExercisesCount}/{routine.exercises.length} EJERCICIOS
            </span>
          </div>

          {routine.exercises.map((ex) => {
            const setsArr = log.completedSets[ex.id] ?? Array(ex.setsCount).fill(false);
            const completedSets = setsArr.filter(Boolean).length;
            const allDone = completedSets === ex.setsCount;
            const currentWeight = log.weights[ex.id] ?? '';
            const prevWeight = lastWeights[ex.id];

            return (
              <article
                key={ex.id}
                className="ds-surface"
                style={{
                  padding: '14px 16px',
                  borderColor: allDone ? 'rgba(34, 197, 94, 0.35)' : 'hsl(var(--border))',
                }}
              >
                {/* Top Row: Order + Name + Sets/Reps + Rest Timer */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: '1 1 260px' }}>
                    <span
                      className="font-mono-code"
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '6px',
                        background: allDone ? 'rgba(22, 101, 52, 0.3)' : 'hsl(var(--neutral-800))',
                        color: allDone ? '#86efac' : 'hsl(var(--primary-400))',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '1px',
                      }}
                    >
                      {String(ex.order).padStart(2, '0')}
                    </span>

                    <div>
                      <h3
                        style={{
                          margin: 0,
                          fontSize: '15px',
                          fontWeight: 600,
                          lineHeight: 1.35,
                          color: 'hsl(var(--foreground))',
                        }}
                      >
                        {ex.name}
                      </h3>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '6px',
                          marginTop: '6px',
                        }}
                      >
                        <span className="ds-badge ds-badge-muted tabular-nums">
                          {ex.setsReps}
                        </span>
                        {ex.tempoTag && (
                          <span className="ds-badge ds-badge-primary">
                            {ex.tempoTag}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Rest Timer Trigger */}
                  <button
                    type="button"
                    onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                    className="ds-btn ds-btn-outline"
                    style={{ height: '30px', fontSize: '12px' }}
                    title="Iniciar temporizador de descanso"
                  >
                    <Timer size={14} style={{ color: 'hsl(var(--primary-400))' }} />
                    <span className="tabular-nums">Descanso {ex.restLabel}</span>
                  </button>
                </div>

                {/* Key Execution Cue */}
                <p
                  style={{
                    margin: '10px 0 12px',
                    paddingLeft: '36px',
                    fontSize: '13px',
                    color: 'hsl(var(--neutral-300))',
                    lineHeight: 1.5,
                  }}
                >
                  <span className="label-upper" style={{ color: 'hsl(var(--neutral-500))', marginRight: '6px' }}>
                    Ejecución:
                  </span>
                  {ex.execution}
                </p>

                {/* Bottom Controls: Set Checkboxes + Weight Input */}
                <div
                  style={{
                    paddingLeft: '36px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    paddingTop: '10px',
                    borderTop: '0.5px solid hsl(var(--border))',
                  }}
                >
                  {/* Sets */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                    <span className="label-upper" style={{ color: 'hsl(var(--neutral-500))', marginRight: '2px' }}>
                      Series:
                    </span>
                    {Array.from({ length: ex.setsCount }, (_, idx) => {
                      const checked = Boolean(setsArr[idx]);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onToggleSet(dateKey, ex.id, idx, ex.setsCount)}
                          className="ds-btn"
                          style={{
                            height: '30px',
                            minWidth: '38px',
                            padding: '0 8px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12px',
                            background: checked ? 'var(--primary-cta)' : 'hsl(var(--background))',
                            color: checked ? '#fff' : 'hsl(var(--neutral-300))',
                            border: checked
                              ? 'none'
                              : '0.5px solid hsl(var(--neutral-700))',
                          }}
                        >
                          S{idx + 1}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => onToggleAllSets(dateKey, ex.id, ex.setsCount)}
                      className="ds-btn ds-btn-ghost"
                      style={{ height: '30px', fontSize: '11px', padding: '0 8px' }}
                    >
                      {allDone ? 'Desmarcar' : 'Todo'}
                    </button>
                  </div>

                  {/* Weight / Load Logger */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {prevWeight && prevWeight.date !== dateKey && (
                      <span
                        className="font-mono-code"
                        style={{ color: 'hsl(var(--neutral-500))', fontSize: '11px' }}
                        title={`Último registro el ${prevWeight.date}`}
                      >
                        Últ: {prevWeight.weight}
                      </span>
                    )}
                    <input
                      type="text"
                      value={currentWeight}
                      onChange={(e) => onSetWeight(dateKey, ex.id, e.target.value)}
                      placeholder="Carga (ej. 16 kg)"
                      className="ds-input"
                      style={{ width: '132px', height: '30px' }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Special Checklist (Jueves / Domingo) */}
      {routine.specialChecklist && (
        <section className="ds-surface" style={{ padding: '16px' }}>
          <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))', marginBottom: '12px' }}>
            {routine.specialChecklist.title}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {routine.specialChecklist.items.map((item) => {
              const checked = Boolean(log.checklist[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleChecklistItem(dateKey, item.id)}
                  className="ds-surface-nested"
                  style={{
                    padding: '12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    borderColor: checked ? 'rgba(34, 197, 94, 0.35)' : 'hsl(var(--border))',
                  }}
                >
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '4px',
                      marginTop: '1px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      background: checked ? 'var(--primary-cta)' : 'transparent',
                      border: checked ? 'none' : '0.5px solid hsl(var(--neutral-600))',
                      color: '#fff',
                    }}
                  >
                    {checked && <Checkmark size={13} />}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '13.5px',
                        fontWeight: 500,
                        color: checked ? 'hsl(var(--neutral-400))' : 'hsl(var(--foreground))',
                        textDecoration: checked ? 'line-through' : 'none',
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ fontSize: '12px', color: 'hsl(var(--neutral-400))', marginTop: '2px' }}>
                      {item.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Session Notes */}
      <section className="ds-surface" style={{ padding: '16px' }}>
        <label
          htmlFor="session-notes"
          className="label-upper"
          style={{ display: 'block', color: 'hsl(var(--neutral-400))', marginBottom: '8px' }}
        >
          Notas de la sesión (RIR, sensaciones, progresión)
        </label>
        <textarea
          id="session-notes"
          rows={3}
          value={log.notes}
          onChange={(e) => onSetNotes(dateKey, e.target.value)}
          placeholder="Ej. Sentadilla Goblet 16 kg con RIR 2 sólida; subir a 18 kg la próxima semana..."
          className="ds-textarea"
        />
      </section>
    </div>
  );
}
