import { useState } from 'react';
import {
  Checkmark,
  CheckmarkFilled,
  ChevronDown,
  ChevronUp,
  Close,
  Flash,
  Time,
  Timer,
  Laptop,
  RainDrop,
  Trophy,
  Play,
} from '@carbon/icons-react';
import {
  MONDAY_SCENARIO_B,
  SUNDAY_RAIN_VARIANT,
  WEEKLY_ROUTINE,
} from '../data/routine';
import type { SundayScenario } from '../data/routine';
import type { DateLog } from '../hooks/useWorkoutStorage';
import {
  getDayIdFromDate,
  getPrecedingSundayKey,
  toDateKey,
} from '../hooks/useWorkoutStorage';
import { VideoModal } from './VideoModal';

interface SessionViewProps {
  selectedDate: Date;
  getLog: (dateKey: string) => DateLog;
  getSundayScenario: (sundayKey: string) => SundayScenario;
  onSetSundayScenario: (sundayKey: string, scenario: SundayScenario) => void;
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
  onGoToday: () => void;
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
  getSundayScenario,
  onSetSundayScenario,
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
  onGoToday,
}: SessionViewProps) {
  const [expandedCues, setExpandedCues] = useState<Record<string, boolean>>({});
  const [showObjective, setShowObjective] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; title: string } | null>(null);
  const [activeVideo, setActiveVideo] = useState<{ title: string; youtubeId?: string } | null>(null);

  const dayId = getDayIdFromDate(selectedDate);
  const baseRoutine = WEEKLY_ROUTINE.find((r) => r.id === dayId)!;
  const dateKey = toDateKey(selectedDate);
  const isToday = dateKey === toDateKey(new Date());
  const log = getLog(dateKey);

  const precedingSundayKey = getPrecedingSundayKey(selectedDate);
  const sundayScenario = getSundayScenario(precedingSundayKey);
  const isRainMode = sundayScenario === 'rain';

  // Resolve effective routine based on Sunday match vs rain scenario
  const routine = (() => {
    if (dayId === 'lunes' && isRainMode) {
      return {
        ...baseRoutine,
        ...MONDAY_SCENARIO_B,
      };
    }
    if (dayId === 'domingo' && isRainMode) {
      return {
        ...baseRoutine,
        focus: SUNDAY_RAIN_VARIANT.focus,
        duration: SUNDAY_RAIN_VARIANT.duration,
        rpe: SUNDAY_RAIN_VARIANT.rpe,
        objective: SUNDAY_RAIN_VARIANT.objective,
        intensityLevel: 'rest' as const,
        specialChecklist: SUNDAY_RAIN_VARIANT.specialChecklist,
      };
    }
    if (dayId === 'martes' && isRainMode) {
      return {
        ...baseRoutine,
        exercises: baseRoutine.exercises.map((ex, idx) =>
          idx < 2
            ? {
                ...ex,
                setsCount: 3,
                setsReps: ex.setsReps.replace(/^4\s*×/, '3 ×'),
              }
            : ex
        ),
      };
    }
    return baseRoutine;
  })();

  const isWeekday = routine.dayIndex >= 0 && routine.dayIndex <= 4;

  const completedExercisesCount = routine.exercises.filter((ex) => {
    const arr = log.completedSets[ex.id] ?? [];
    return arr.length === ex.setsCount && arr.every(Boolean);
  }).length;

  const isSessionComplete =
    log.dayCompleted ||
    (routine.exercises.length > 0 && completedExercisesCount === routine.exercises.length);

  const formattedDate = `${routine.name} ${selectedDate.getDate()} ${
    MONTH_SHORT[selectedDate.getMonth()]
  }`;

  const toggleCue = (id: string) => {
    setExpandedCues((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Clean Session Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span className="label-upper tabular-nums" style={{ color: 'hsl(var(--primary-400))' }}>
              {formattedDate}
            </span>
            {isToday ? (
              <span className="ds-badge ds-badge-primary" style={{ height: '18px', fontSize: '9.5px' }}>
                Hoy
              </span>
            ) : (
              <button
                type="button"
                onClick={onGoToday}
                className="ds-btn ds-btn-ghost"
                style={{ height: '20px', padding: '0 6px', fontSize: '10.5px', color: 'hsl(var(--primary-400))' }}
              >
                Ir a hoy
              </button>
            )}
            <span className="ds-badge ds-badge-muted">
              <Time size={11} />
              {routine.duration}
            </span>
            <span
              className={
                routine.intensityLevel === 'high' || routine.intensityLevel === 'match'
                  ? 'ds-badge ds-badge-primary'
                  : 'ds-badge ds-badge-muted'
              }
            >
              <Flash size={11} />
              {routine.rpe}
            </span>
          </div>

          <h1 className="ds-h1">
            {routine.focus}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setShowObjective((v) => !v)}
            className="ds-btn ds-btn-outline"
            style={{ height: '32px', fontSize: '12px' }}
          >
            <span>Objetivo</span>
            {showObjective ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          <button
            type="button"
            onClick={() => onToggleDayCompleted(dateKey)}
            className={isSessionComplete ? 'ds-btn ds-btn-tonal' : 'ds-btn ds-btn-primary'}
          >
            {isSessionComplete ? <CheckmarkFilled size={15} /> : <Checkmark size={15} />}
            <span>{isSessionComplete ? 'Completada' : 'Completar'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Objective */}
      {showObjective && (
        <div
          className="ds-surface-nested"
          style={{
            padding: '10px 14px',
            fontSize: '13px',
            color: 'hsl(var(--neutral-300))',
            lineHeight: 1.5,
          }}
        >
          {routine.objective}
        </div>
      )}

      {/* Sunday / Monday Scenario Switcher */}
      {(dayId === 'domingo' || dayId === 'lunes') && (
        <div
          className="ds-surface"
          style={{
            padding: '10px 12px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
            {dayId === 'domingo' ? '¿Hubo fútbol hoy?' : '¿Fuiste al partido el domingo?'}
          </span>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              onClick={() => onSetSundayScenario(precedingSundayKey, 'match')}
              className="ds-btn"
              style={{
                height: '30px',
                fontSize: '12px',
                padding: '0 10px',
                background: !isRainMode ? 'var(--primary-cta)' : 'hsl(var(--background))',
                color: !isRainMode ? '#fff' : 'hsl(var(--neutral-300))',
                border: !isRainMode ? 'none' : '0.5px solid hsl(var(--neutral-700))',
              }}
            >
              <Trophy size={13} />
              <span>{dayId === 'domingo' ? 'Sí hubo fútbol' : 'Escenario A · Sí fui'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSetSundayScenario(precedingSundayKey, 'rain')}
              className="ds-btn"
              style={{
                height: '30px',
                fontSize: '12px',
                padding: '0 10px',
                background: isRainMode ? 'var(--primary-cta)' : 'hsl(var(--background))',
                color: isRainMode ? '#fff' : 'hsl(var(--neutral-300))',
                border: isRainMode ? 'none' : '0.5px solid hsl(var(--neutral-700))',
              }}
            >
              <RainDrop size={13} />
              <span>{dayId === 'domingo' ? 'No fui (Lluvia)' : 'Escenario B · Lluvia'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Tuesday Auto-Adjustment Notice when Monday was Scenario B */}
      {dayId === 'martes' && isRainMode && (
        <div
          className="ds-surface-nested"
          style={{
            padding: '10px 12px',
            borderColor: 'hsl(var(--primary-800))',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12.5px',
            color: 'hsl(var(--primary-200))',
          }}
        >
          <RainDrop size={14} style={{ color: 'hsl(var(--primary-400))', flexShrink: 0 }} />
          <span>
            Lunes en Escenario B: los 2 primeros ejercicios se ajustaron a <strong>3 series</strong> para evitar fatiga acumulada.
          </span>
        </div>
      )}

      {/* Compact Weekday Desk Micro-Block Bar */}
      {isWeekday && (
        <div
          className="ds-surface"
          style={{
            padding: '10px 14px',
            display: 'flex',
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
                width: '28px',
                height: '28px',
                padding: 0,
                borderColor: log.deskDone ? '#4ade80' : 'hsl(var(--neutral-700))',
                background: log.deskDone ? 'rgba(22, 101, 52, 0.25)' : 'transparent',
                color: log.deskDone ? '#86efac' : 'hsl(var(--neutral-400))',
              }}
              aria-label="Completar pausa de escritorio"
            >
              <Checkmark size={14} />
            </button>
            <Laptop size={14} style={{ color: 'hsl(var(--primary-400))', flexShrink: 0 }} />
            <span style={{ fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Pausa escritorio · 5–7 min
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenDeskView}
            className="ds-btn ds-btn-ghost"
            style={{ height: '28px', fontSize: '12px', padding: '0 8px' }}
          >
            Ver
          </button>
        </div>
      )}

      {/* Minimalist Biomechanical Diagram */}
      {routine.diagram && (
        <section className="ds-surface" style={{ overflow: 'hidden' }}>
          <div
            style={{
              aspectRatio: '16 / 9',
              maxHeight: '280px',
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
              padding: '8px 12px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
            }}
          >
            {routine.diagram.poses.map((pose, idx) => (
              <span key={pose} className="ds-badge ds-badge-muted" style={{ textTransform: 'none' }}>
                <span className="font-mono-code" style={{ color: 'hsl(var(--primary-400))' }}>
                  0{idx + 1}
                </span>
                {pose}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Scannable Exercise Cards */}
      {routine.exercises.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
              Ejercicios
            </span>
            <span className="font-mono-code" style={{ color: 'hsl(var(--neutral-300))' }}>
              {completedExercisesCount}/{routine.exercises.length}
            </span>
          </div>

          {routine.exercises.map((ex) => {
            const setsArr = log.completedSets[ex.id] ?? Array(ex.setsCount).fill(false);
            const completedSets = setsArr.filter(Boolean).length;
            const allDone = completedSets === ex.setsCount;
            const currentWeight = log.weights[ex.id] ?? '';
            const prevWeight = lastWeights[ex.id];
            const isExpanded = Boolean(expandedCues[ex.id]);

            return (
              <article
                key={ex.id}
                className="ds-surface"
                style={{
                  padding: '14px',
                  borderColor: allDone ? 'rgba(34, 197, 94, 0.35)' : 'hsl(var(--border))',
                }}
              >
                {/* Header: Thumbnail + Number + Title + Rest */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', minWidth: 0, flex: 1 }}>
                    {ex.image && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: `${import.meta.env.BASE_URL}${ex.image}`,
                            title: ex.name,
                          })
                        }
                        style={{
                          width: '96px',
                          height: '72px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '0.5px solid hsl(var(--border))',
                          background: '#171717',
                          padding: 0,
                          cursor: 'zoom-in',
                          flexShrink: 0,
                        }}
                        title="Ampliar ilustración"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}${ex.image}`}
                          alt={ex.name}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </button>
                    )}

                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span
                          className="font-mono-code"
                          style={{
                            padding: '1px 6px',
                            borderRadius: '4px',
                            background: allDone ? 'rgba(22, 101, 52, 0.3)' : 'hsl(var(--neutral-800))',
                            color: allDone ? '#86efac' : 'hsl(var(--primary-400))',
                            fontSize: '11px',
                          }}
                        >
                          {String(ex.order).padStart(2, '0')}
                        </span>
                        <span className="ds-badge ds-badge-muted tabular-nums">
                          {ex.setsReps}
                        </span>
                        {ex.tempoTag && (
                          <span className="ds-badge ds-badge-primary">{ex.tempoTag}</span>
                        )}
                      </div>

                      <h3
                        style={{
                          margin: 0,
                          fontSize: '15px',
                          fontWeight: 600,
                          lineHeight: 1.3,
                          color: allDone ? 'hsl(var(--neutral-400))' : 'hsl(var(--foreground))',
                        }}
                      >
                        {ex.name}
                      </h3>
                    </div>
                  </div>

                  {/* Rest Timer */}
                  <button
                    type="button"
                    onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                    className="ds-btn ds-btn-outline"
                    style={{ height: '28px', padding: '0 8px', fontSize: '11.5px', flexShrink: 0 }}
                    title="Iniciar descanso"
                  >
                    <Timer size={13} style={{ color: 'hsl(var(--primary-400))' }} />
                    <span className="tabular-nums">{ex.restLabel}</span>
                  </button>
                </div>

                {/* Sets + Weight + Collapsible Cue Toggle */}
                <div
                  style={{
                    marginTop: '12px',
                    paddingTop: '10px',
                    borderTop: '0.5px solid hsl(var(--border))',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '5px' }}>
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
                            minWidth: '36px',
                            padding: '0 8px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12px',
                            background: checked ? 'var(--primary-cta)' : 'hsl(var(--background))',
                            color: checked ? '#fff' : 'hsl(var(--neutral-300))',
                            border: checked ? 'none' : '0.5px solid hsl(var(--neutral-700))',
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
                      style={{ height: '30px', fontSize: '11px', padding: '0 6px' }}
                    >
                      {allDone ? 'Limpiar' : 'Todo'}
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {prevWeight && prevWeight.date !== dateKey && (
                      <span
                        className="font-mono-code"
                        style={{ color: 'hsl(var(--neutral-500))', fontSize: '11px' }}
                      >
                        {prevWeight.weight}
                      </span>
                    )}
                    <input
                      type="text"
                      value={currentWeight}
                      onChange={(e) => onSetWeight(dateKey, ex.id, e.target.value)}
                      placeholder="Peso / nota"
                      className="ds-input"
                      style={{ width: '110px', height: '30px' }}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveVideo({ title: ex.name, youtubeId: ex.youtubeId })}
                      className="ds-btn ds-btn-outline"
                      style={{ height: '30px', padding: '0 8px', fontSize: '11.5px' }}
                    >
                      <Play size={12} style={{ color: 'hsl(var(--primary-400))' }} />
                      <span>Video</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCue(ex.id)}
                      className="ds-btn ds-btn-ghost"
                      style={{ height: '30px', padding: '0 8px', fontSize: '11.5px' }}
                      aria-expanded={isExpanded}
                    >
                      <span>Técnica</span>
                      {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </button>
                  </div>
                </div>

                {/* Collapsible Technique Cue */}
                {isExpanded && (
                  <div
                    className="ds-surface-nested"
                    style={{
                      marginTop: '10px',
                      padding: '10px 12px',
                      fontSize: '12.5px',
                      color: 'hsl(var(--neutral-300))',
                      lineHeight: 1.5,
                    }}
                  >
                    {ex.execution}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Special Checklist (Jueves / Domingo) */}
      {routine.specialChecklist && (
        <section className="ds-surface" style={{ padding: '14px' }}>
          <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))', marginBottom: '10px' }}>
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
                    padding: '10px 12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderColor: checked ? 'rgba(34, 197, 94, 0.35)' : 'hsl(var(--border))',
                  }}
                >
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      background: checked ? 'var(--primary-cta)' : 'transparent',
                      border: checked ? 'none' : '0.5px solid hsl(var(--neutral-600))',
                      color: '#fff',
                    }}
                  >
                    {checked && <Checkmark size={12} />}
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
                    <div style={{ fontSize: '11.5px', color: 'hsl(var(--neutral-400))' }}>
                      {item.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Compact Session Notes */}
      <section className="ds-surface" style={{ padding: '14px' }}>
        <textarea
          id="session-notes"
          rows={2}
          value={log.notes}
          onChange={(e) => onSetNotes(dateKey, e.target.value)}
          placeholder="Notas rápidas (RIR, sensaciones, peso próximo)..."
          className="ds-textarea"
        />
      </section>

      {/* Lightbox Modal for Exercise Illustration */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 10, 10, 0.88)',
            zIndex: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            className="ds-surface"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '540px',
              width: '100%',
              overflow: 'hidden',
              background: '#171717',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderBottom: '0.5px solid hsl(var(--border))',
              }}
            >
              <span style={{ fontSize: '13.5px', fontWeight: 600 }}>{zoomedImage.title}</span>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="ds-btn ds-btn-ghost"
                style={{ width: '28px', height: '28px', padding: 0 }}
                aria-label="Cerrar imagen"
              >
                <Close size={16} />
              </button>
            </div>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.title}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      )}

      {/* Video Tutorial Modal */}
      {activeVideo && (
        <VideoModal
          title={activeVideo.title}
          youtubeId={activeVideo.youtubeId}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
}
