import { useState } from 'react';
import {
  Checkmark,
  ChevronDown,
  ChevronUp,
  Close,
  Copy,
  Flash,
  Time,
  Laptop,
  RainDrop,
  Trophy,
  Play,
  PlayFilledAlt,
} from '@carbon/icons-react';
import {
  MONDAY_SCENARIO_B,
  SUNDAY_RAIN_VARIANT,
  WEEKLY_ROUTINE,
} from '../data/routine';
import type { SundayScenario } from '../data/routine';
import {
  getDayIdFromDate,
  getPrecedingSundayKey,
  toDateKey,
} from '../hooks/useWorkoutStorage';
import { VideoModal } from './VideoModal';
import { WorkoutFocusModal } from './WorkoutFocusModal';

interface SessionViewProps {
  selectedDate: Date;
  getSundayScenario: (sundayKey: string) => SundayScenario;
  onSetSundayScenario: (sundayKey: string, scenario: SundayScenario) => void;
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
  getSundayScenario,
  onSetSundayScenario,
  onStartTimer,
  onOpenDeskView,
  onGoToday,
}: SessionViewProps) {
  const [showObjective, setShowObjective] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; title: string } | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    youtubeId?: string;
    youtubeStart?: number;
  } | null>(null);
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  const [copiedRoutine, setCopiedRoutine] = useState(false);

  const dayId = getDayIdFromDate(selectedDate);
  const baseRoutine = WEEKLY_ROUTINE.find((r) => r.id === dayId)!;
  const dateKey = toDateKey(selectedDate);
  const isToday = dateKey === toDateKey(new Date());

  const precedingSundayKey = getPrecedingSundayKey(selectedDate);
  const sundayScenario = getSundayScenario(precedingSundayKey);
  const isRainMode = sundayScenario === 'rain';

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
    if (dayId === 'martes' && !isRainMode) {
      return {
        ...baseRoutine,
        exercises: baseRoutine.exercises.map((ex, idx) => {
          if (idx === 0) {
            return {
              ...ex,
              setsCount: 3,
              setsReps: ex.setsReps.replace(/^4\s*×/, '3 ×'),
            };
          }
          if (idx === 1) {
            return {
              ...ex,
              setsCount: 3,
            };
          }
          return ex;
        }),
      };
    }
    return baseRoutine;
  })();

  const isWeekday = routine.dayIndex >= 0 && routine.dayIndex <= 4;

  const formattedDate = `${routine.name} ${selectedDate.getDate()} ${
    MONTH_SHORT[selectedDate.getMonth()]
  }`;

  const handleCopyRoutine = async () => {
    const footballStatus = !isRainMode
      ? 'Sí fui a jugar fútbol el domingo (modo recuperación / fatiga controlada)'
      : 'No fui a jugar fútbol (piernas frescas)';

    const lines: string[] = [
      `# Rutina: ${formattedDate} — ${routine.focus}`,
      `- **Duración:** ${routine.duration} | **Esfuerzo:** ${routine.rpe} | **Horario:** ${routine.scheduleTime}`,
      `- **Estado fútbol:** ${footballStatus}`,
      `- **Objetivo:** ${routine.objective}`,
      '',
    ];

    if (routine.exercises.length > 0) {
      lines.push(`## Ejercicios (${routine.exercises.length})`);
      routine.exercises.forEach((ex, idx) => {
        lines.push(`### ${String(idx + 1).padStart(2, '0')}. ${ex.name}`);
        lines.push(
          `- **Series y reps:** ${ex.setsReps} | **Descanso:** ${ex.restLabel}${
            ex.tempoTag ? ` | **Tempo:** ${ex.tempoTag}` : ''
          }`
        );
        if (ex.muscles && ex.muscles.length > 0) {
          lines.push(`- **Músculos:** ${ex.muscles.join(', ')}`);
        }
        if (ex.benefit) {
          lines.push(`- **Para qué sirve:** ${ex.benefit}`);
        }
        lines.push(`- **Ejecución:** ${ex.execution}`);
        if (ex.steps && ex.steps.length > 0) {
          lines.push('- **Paso a paso:**');
          ex.steps.forEach((step, sIdx) => {
            lines.push(`  ${sIdx + 1}. ${step}`);
          });
        }
        if (ex.avoid && ex.avoid.length > 0) {
          lines.push(`- **Evitar:** ${ex.avoid.join(' · ')}`);
        }
        lines.push('');
      });
    }

    if (routine.specialChecklist) {
      lines.push(`## ${routine.specialChecklist.title}`);
      routine.specialChecklist.items.forEach((item, idx) => {
        lines.push(`${idx + 1}. **${item.label}:** ${item.detail}`);
      });
      lines.push('');
    }

    const text = lines.join('\n').trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedRoutine(true);
    window.setTimeout(() => setCopiedRoutine(false), 2000);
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

          <h1 className="ds-h1">{routine.focus}</h1>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={handleCopyRoutine}
            className="ds-btn ds-btn-outline"
            style={{
              height: '32px',
              fontSize: '12px',
              color: copiedRoutine ? 'hsl(var(--primary-400))' : undefined,
            }}
            title="Copiar rutina en formato Markdown para Gemini"
          >
            {copiedRoutine ? <Checkmark size={14} /> : <Copy size={14} />}
            <span>{copiedRoutine ? 'Copiada' : 'Copiar rutina'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowObjective((v) => !v)}
            className="ds-btn ds-btn-outline"
            style={{ height: '32px', fontSize: '12px' }}
          >
            <span>Objetivo</span>
            {showObjective ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {routine.exercises.length > 0 && (
            <button
              type="button"
              onClick={() => setFocusIndex(0)}
              className="ds-btn ds-btn-primary"
              style={{ padding: '0 14px' }}
            >
              <PlayFilledAlt size={13} />
              <span>Iniciar</span>
            </button>
          )}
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

      {/* Football / Scenario Pill Toggle (Domingo, Lunes, Martes) */}
      {(dayId === 'domingo' || dayId === 'lunes' || dayId === 'martes') && (
        <div
          className="ds-surface"
          style={{
            padding: '10px 14px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
              {dayId === 'domingo' ? '¿Fútbol hoy?' : '¿Fuiste a jugar fútbol?'}
            </span>
            <span style={{ fontSize: '12px', color: !isRainMode ? 'hsl(var(--primary-300))' : 'hsl(var(--neutral-300))' }}>
              {dayId === 'domingo'
                ? !isRainMode
                  ? 'Modo Partido · Lunes será descarga corta (15–18 min).'
                  : 'Sin partido · Lunes pasa a Modo Potencia (45 min).'
                : dayId === 'lunes'
                ? !isRainMode
                  ? 'Modo Recuperación · 3 ejercicios cortos (15–18 min).'
                  : 'Modo Potencia · 5 ejercicios completos (45 min).'
                : !isRainMode
                ? 'Fatiga 48 h · Ejercicios 01 y 02 limitados a 3 series.'
                : 'Piernas frescas · Volumen completo (4 series en Ej. 01).'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Estado de partido de fútbol"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px',
              borderRadius: '999px',
              background: 'hsl(var(--background))',
              border: '0.5px solid hsl(var(--border))',
              gap: '2px',
            }}
          >
            <button
              type="button"
              aria-pressed={!isRainMode}
              onClick={() => onSetSundayScenario(precedingSundayKey, 'match')}
              className="ds-btn"
              style={{
                height: '28px',
                fontSize: '12px',
                padding: '0 12px',
                borderRadius: '999px',
                background: !isRainMode ? 'var(--primary-cta)' : 'transparent',
                color: !isRainMode ? '#ffffff' : 'hsl(var(--neutral-400))',
                border: 'none',
              }}
            >
              <Trophy size={13} />
              <span>Sí fui</span>
            </button>

            <button
              type="button"
              aria-pressed={isRainMode}
              onClick={() => onSetSundayScenario(precedingSundayKey, 'rain')}
              className="ds-btn"
              style={{
                height: '28px',
                fontSize: '12px',
                padding: '0 12px',
                borderRadius: '999px',
                background: isRainMode ? 'hsl(var(--accent))' : 'transparent',
                color: isRainMode ? 'hsl(var(--foreground))' : 'hsl(var(--neutral-400))',
                border: 'none',
              }}
            >
              <RainDrop size={13} />
              <span>No fui</span>
            </button>
          </div>
        </div>
      )}

      {/* Friday Accumulated Fatigue Tip when played football */}
      {dayId === 'viernes' && !isRainMode && (
        <div
          className="ds-surface-tonal"
          style={{
            padding: '10px 14px',
            borderRadius: 'var(--radius)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '12.5px',
            color: 'hsl(var(--neutral-200))',
          }}
        >
          <span className="ds-icon-tile">
            <Trophy size={14} style={{ color: 'hsl(var(--primary-400))' }} />
          </span>
          <span>
            Semana con fútbol: si sientes fatiga en psoas o lumbar, haz el <strong>L-sit con rodillas flexionadas</strong> y prioriza técnica limpia.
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
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <span className="ds-icon-tile">
              <Laptop size={14} />
            </span>
            <span style={{ fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Pausa escritorio · 5–7 min (L–V)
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

      {/* Minimal General Exercise List — tap any card or Iniciar to enter Focus Mode */}
      {routine.exercises.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
              Ejercicios ({routine.exercises.length})
            </span>
            <span style={{ fontSize: '11.5px', color: 'hsl(var(--neutral-500))' }}>
              Toca uno para enfocar
            </span>
          </div>

          {routine.exercises.map((ex, idx) => (
            <article
              key={ex.id}
              className="ds-surface"
              style={{
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              {/* Left: Thumbnail + Minimal Info (click opens Focus Mode at this exercise) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  minWidth: 0,
                  flex: 1,
                }}
              >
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
                      position: 'relative',
                      width: '76px',
                      height: '57px',
                      borderRadius: '6px',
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
                    {ex.images && ex.images.length > 1 && (
                      <span
                        className="font-mono-code"
                        style={{
                          position: 'absolute',
                          bottom: '3px',
                          right: '3px',
                          padding: '0 4px',
                          borderRadius: '3px',
                          background: 'rgba(23, 23, 23, 0.85)',
                          color: 'hsl(var(--foreground))',
                          fontSize: '9px',
                          lineHeight: '14px',
                        }}
                      >
                        1/{ex.images.length}
                      </span>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setFocusIndex(idx)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    cursor: 'pointer',
                    minWidth: 0,
                    flex: 1,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                    <span
                      className="font-mono-code"
                      style={{
                        color: 'hsl(var(--primary-400))',
                        fontSize: '11px',
                      }}
                    >
                      {String(ex.order).padStart(2, '0')}
                    </span>
                    <span className="ds-badge ds-badge-muted tabular-nums" style={{ height: '19px', fontSize: '10px' }}>
                      {ex.setsReps}
                    </span>
                    {ex.tempoTag && (
                      <span className="ds-badge ds-badge-primary" style={{ height: '19px', fontSize: '10px' }}>
                        {ex.tempoTag}
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontSize: '14.5px',
                      fontWeight: 500,
                      lineHeight: 1.3,
                      color: 'hsl(var(--foreground))',
                    }}
                  >
                    {ex.name}
                  </h3>
                </button>
              </div>

              {/* Right: Subtle Play Button for YouTube Tutorial */}
              <button
                type="button"
                onClick={() =>
                  setActiveVideo({
                    title: ex.name,
                    youtubeId: ex.youtubeId,
                    youtubeStart: ex.youtubeStart,
                  })
                }
                className="ds-btn ds-btn-ghost"
                style={{
                  width: '32px',
                  height: '32px',
                  padding: 0,
                  flexShrink: 0,
                  borderRadius: '999px',
                  color: 'hsl(var(--neutral-400))',
                }}
                title="Ver video tutorial"
                aria-label={`Ver video de ${ex.name}`}
              >
                <Play size={15} />
              </button>
            </article>
          ))}
        </section>
      )}

      {/* Special Guide Cards (Jueves / Domingo) */}
      {routine.specialChecklist && (
        <section className="ds-surface" style={{ padding: '14px' }}>
          <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))', marginBottom: '10px' }}>
            {routine.specialChecklist.title}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {routine.specialChecklist.items.map((item, idx) => (
              <div
                key={item.id}
                className="ds-surface-nested"
                style={{
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                }}
              >
                <span
                  className="font-mono-code"
                  style={{
                    color: 'hsl(var(--primary-400))',
                    fontSize: '11px',
                    marginTop: '2px',
                  }}
                >
                  0{idx + 1}
                </span>
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 500, color: 'hsl(var(--foreground))' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '12px', color: 'hsl(var(--neutral-400))' }}>
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Guided Single-Exercise Focus Modal */}
      {focusIndex !== null && routine.exercises.length > 0 && (
        <WorkoutFocusModal
          exercises={routine.exercises}
          currentIndex={focusIndex}
          onChangeIndex={setFocusIndex}
          onStartTimer={onStartTimer}
          onOpenVideo={(title, youtubeId, youtubeStart) =>
            setActiveVideo({ title, youtubeId, youtubeStart })
          }
          onClose={() => setFocusIndex(null)}
        />
      )}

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
              background: 'hsl(var(--card))',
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

      {/* Video Tutorial Modal (zIndex 90 — renders above Focus Modal) */}
      {activeVideo && (
        <VideoModal
          title={activeVideo.title}
          youtubeId={activeVideo.youtubeId}
          youtubeStart={activeVideo.youtubeStart}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
}
