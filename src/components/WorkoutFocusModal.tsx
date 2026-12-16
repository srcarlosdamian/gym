import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Close,
  Play,
  Timer,
} from '@carbon/icons-react';
import type { Exercise } from '../data/routine';

interface WorkoutFocusModalProps {
  exercises: Exercise[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onStartTimer: (seconds: number, label: string) => void;
  onOpenVideo: (title: string, youtubeId?: string, youtubeStart?: number) => void;
  onClose: () => void;
}

function formatRange(min: number, max?: number): string {
  if (max === undefined || max === min) return String(min);
  return `${min}–${max}`;
}

function calculateTotalReps(setsReps: string, setsCount: number): string | null {
  const text = setsReps.trim();

  // Case: "3 × 12 Y/W + 3 × 12 jalones"
  const doubleMultMatch = text.match(
    /^(\d+)\s*[×x]\s*(\d+)\s+([^+]+?)\s*\+\s*(\d+)\s*[×x]\s*(\d+)\s+(.+)$/i
  );
  if (doubleMultMatch) {
    const [, s1, r1, l1, s2, r2, l2] = doubleMultMatch;
    const t1 = Number(s1) * Number(r1);
    const t2 = Number(s2) * Number(r2);
    return `${t1 + t2} reps (${t1} ${l1.trim()} + ${t2} ${l2.trim()})`;
  }

  // Case: "4 rondas × 20 s / 40 s"
  const roundsMatch = text.match(/^(\d+)\s*rondas?\s*[×x]\s*(\d+)\s*s\s*\/\s*(\d+)\s*s/i);
  if (roundsMatch) {
    const [, rounds, work] = roundsMatch;
    return `${Number(rounds) * Number(work)} s de trabajo`;
  }

  // Case: "3 × (20 s + 4/lado)"
  const parenMatch = text.match(/^(\d+)\s*[×x]\s*\((\d+)\s*s\s*\+\s*(\d+)\s*\/\s*lado\)/i);
  if (parenMatch) {
    const [, s, sec, reps] = parenMatch;
    const sets = Number(s);
    const totalSec = sets * Number(sec);
    const perSide = sets * Number(reps);
    return `${totalSec} s + ${perSide * 2} reps (${perSide}/lado)`;
  }

  // Case: "3 × 8 halos + 10 curls"
  const comboRepsMatch = text.match(/^(\d+)\s*[×x]\s*(\d+)\s+([a-záéíóúñ]+)\s*\+\s*(\d+)\s+([a-záéíóúñ]+)$/i);
  if (comboRepsMatch) {
    const [, s, r1, l1, r2, l2] = comboRepsMatch;
    const sets = Number(s);
    const t1 = sets * Number(r1);
    const t2 = sets * Number(r2);
    return `${t1 + t2} reps (${t1} ${l1} + ${t2} ${l2})`;
  }

  // Case: "3 × 10 nadadores + 25 s/lado"
  const comboRepTimeMatch = text.match(/^(\d+)\s*[×x]\s*(\d+)\s+([a-záéíóúñ]+)\s*\+\s*(\d+)\s*s\/lado$/i);
  if (comboRepTimeMatch) {
    const [, s, r1, l1, sec] = comboRepTimeMatch;
    const sets = Number(s);
    return `${sets * Number(r1)} ${l1} + ${sets * Number(sec)} s/lado`;
  }

  // Case: "3 × 15–20 s (o 8 reps)"
  const altTimeRepsMatch = text.match(/^(\d+)\s*[×x]\s*(\d+)[–-](\d+)\s*s\s*\(o\s*(\d+)\s*reps\)/i);
  if (altTimeRepsMatch) {
    const [, s, minS, maxS, reps] = altTimeRepsMatch;
    const sets = Number(s);
    return `${sets * Number(minS)}–${sets * Number(maxS)} s (o ${sets * Number(reps)} reps)`;
  }

  // Standard: "4 × 6–8 por pierna (...)", "2 × 30 s por lado", "3 × 10 pasos", "3 × 12"
  const stdMatch = text.match(/^(\d+)(?:[–-]\d+)?\s*[×x]\s*(\d+)(?:[–-](\d+))?\s*(.*)$/i);
  if (stdMatch) {
    const [, sStr, minStr, maxStr, restRaw] = stdMatch;
    const sets = Number(sStr) || setsCount;
    const min = Number(minStr);
    const max = maxStr ? Number(maxStr) : undefined;
    const rest = restRaw.trim().toLowerCase();

    const isTime = /^s\b/.test(rest);
    const isUnilateral = /por\s+(lado|pierna|brazo)/.test(rest);
    const unitMatch = rest.match(/por\s+(lado|pierna|brazo)/);
    const sideLabel = unitMatch ? unitMatch[1] : 'lado';

    const perSideMin = sets * min;
    const perSideMax = max !== undefined ? sets * max : undefined;
    const perSideStr = formatRange(perSideMin, perSideMax);

    if (isTime) {
      if (isUnilateral) {
        const totalStr = formatRange(perSideMin * 2, perSideMax !== undefined ? perSideMax * 2 : undefined);
        return `${perSideStr} s/${sideLabel} (${totalStr} s total)`;
      }
      return `${perSideStr} s`;
    }

    const customUnit = /\bpasos\b/.test(rest) ? 'pasos' : 'reps';
    if (isUnilateral) {
      const totalStr = formatRange(perSideMin * 2, perSideMax !== undefined ? perSideMax * 2 : undefined);
      return `${totalStr} ${customUnit} (${perSideStr}/${sideLabel})`;
    }

    return `${perSideStr} ${customUnit}`;
  }

  return null;
}

export function WorkoutFocusModal({
  exercises,
  currentIndex,
  onChangeIndex,
  onStartTimer,
  onOpenVideo,
  onClose,
}: WorkoutFocusModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const ex = exercises[currentIndex];

  useEffect(() => {
    setSlideIndex(0);
  }, [currentIndex]);

  if (!ex) return null;

  const mediaList =
    ex.images && ex.images.length > 0
      ? ex.images
      : ex.image
      ? [ex.image]
      : [];
  const activeImage = mediaList[slideIndex] ?? mediaList[0];
  const hasSlider = mediaList.length > 1;
  const totalRepsLabel = calculateTotalReps(ex.setsReps, ex.setsCount);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === exercises.length - 1;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10, 10, 10, 0.9)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        zIndex: 85,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
      }}
    >
      <div
        className="ds-surface focus-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '0.5px solid hsl(var(--border))',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              className="font-mono-code"
              style={{
                padding: '2px 7px',
                borderRadius: '4px',
                background: 'hsl(var(--muted))',
                color: 'hsl(var(--foreground))',
                border: '0.5px solid hsl(var(--border))',
                fontSize: '11px',
              }}
            >
              {String(currentIndex + 1).padStart(2, '0')} / {String(exercises.length).padStart(2, '0')}
            </span>
            <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
              Modo Enfoque
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              onClick={() => onOpenVideo(ex.name, ex.youtubeId, ex.youtubeStart)}
              className="ds-btn ds-btn-ghost"
              style={{ width: '30px', height: '30px', padding: 0, borderRadius: '999px' }}
              title="Ver video tutorial"
              aria-label="Ver video tutorial"
            >
              <Play size={15} style={{ color: 'hsl(var(--neutral-300))' }} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ds-btn ds-btn-ghost"
              style={{ width: '30px', height: '30px', padding: 0 }}
              aria-label="Cerrar modo enfoque"
            >
              <Close size={16} />
            </button>
          </div>
        </div>

        {/* Responsive Body (2-col desktop, 1-col mobile) */}
        <div className="focus-modal-body">
          {activeImage && (
            <div className="focus-modal-media" style={{ position: 'relative', flexDirection: 'column', gap: '10px' }}>
              <img
                src={`${import.meta.env.BASE_URL}${activeImage}`}
                alt={`${ex.name} (${slideIndex + 1})`}
              />

              {hasSlider && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    width: '100%',
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length)
                    }
                    className="ds-btn ds-btn-outline"
                    style={{ width: '28px', height: '28px', padding: 0 }}
                    aria-label="Movimiento anterior"
                  >
                    <ChevronLeft size={14} />
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {mediaList.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className="ds-btn"
                        style={{
                          height: '24px',
                          padding: '0 8px',
                          fontSize: '10.5px',
                          fontFamily: 'var(--font-mono)',
                          background:
                            idx === slideIndex ? 'hsl(var(--accent))' : 'transparent',
                          color:
                            idx === slideIndex
                              ? 'hsl(var(--foreground))'
                              : 'hsl(var(--neutral-400))',
                          border: '0.5px solid hsl(var(--border))',
                        }}
                      >
                        Mov {idx + 1}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % mediaList.length)}
                    className="ds-btn ds-btn-outline"
                    style={{ width: '28px', height: '28px', padding: 0 }}
                    aria-label="Siguiente movimiento"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="focus-modal-info">
            <h2
              style={{
                margin: 0,
                fontSize: '22px',
                fontWeight: 400,
                letterSpacing: '-0.03em',
                lineHeight: 1.25,
                color: 'hsl(var(--foreground))',
              }}
            >
              {ex.name}
            </h2>

            <div
              className="ds-surface-nested"
              style={{
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
                Resumen
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '10px 14px',
                }}
              >
                <div>
                  <div
                    className="label-upper"
                    style={{ fontSize: '10px', color: 'hsl(var(--neutral-500))', marginBottom: '2px' }}
                  >
                    Series y reps
                  </div>
                  <div
                    className="tabular-nums"
                    style={{ fontSize: '13px', fontWeight: 500, color: 'hsl(var(--foreground))', lineHeight: 1.4 }}
                  >
                    {ex.setsReps}
                  </div>
                </div>

                {totalRepsLabel && (
                  <div>
                    <div
                      className="label-upper"
                      style={{ fontSize: '10px', color: 'hsl(var(--neutral-500))', marginBottom: '2px' }}
                    >
                      Suma total
                    </div>
                    <div
                      className="tabular-nums"
                      style={{ fontSize: '13px', fontWeight: 600, color: 'hsl(var(--primary-400))', lineHeight: 1.4 }}
                    >
                      {totalRepsLabel}
                    </div>
                  </div>
                )}

                <div>
                  <div
                    className="label-upper"
                    style={{ fontSize: '10px', color: 'hsl(var(--neutral-500))', marginBottom: '2px' }}
                  >
                    Descanso
                  </div>
                  <div
                    className="tabular-nums"
                    style={{ fontSize: '13px', color: 'hsl(var(--neutral-200))', lineHeight: 1.4 }}
                  >
                    {ex.restLabel}
                  </div>
                </div>

                {ex.tempoTag && (
                  <div>
                    <div
                      className="label-upper"
                      style={{ fontSize: '10px', color: 'hsl(var(--neutral-500))', marginBottom: '2px' }}
                    >
                      Tempo / Ritmo
                    </div>
                    <div style={{ fontSize: '13px', color: 'hsl(var(--neutral-200))', lineHeight: 1.4 }}>
                      {ex.tempoTag}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {(ex.muscles?.length || ex.benefit) && (
              <div
                className="ds-surface-nested"
                style={{
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                {ex.muscles && ex.muscles.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
                      Qué trabaja
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '13px',
                        color: 'hsl(var(--neutral-200))',
                        lineHeight: 1.5,
                      }}
                    >
                      {ex.muscles.join(' · ')}
                    </p>
                  </div>
                )}

                {ex.benefit && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
                      Para qué sirve
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '13px',
                        color: 'hsl(var(--neutral-200))',
                        lineHeight: 1.5,
                      }}
                    >
                      {ex.benefit}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div
              className="ds-surface-nested"
              style={{
                padding: '12px 14px',
                fontSize: '13.5px',
                color: 'hsl(var(--neutral-200))',
                lineHeight: 1.5,
              }}
            >
              <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))', marginBottom: '8px' }}>
                Paso a paso
              </div>
              {ex.steps && ex.steps.length > 0 ? (
                <ol
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {ex.steps.map((step, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}
                    >
                      <span
                        className="font-mono-code"
                        style={{
                          color: 'hsl(var(--neutral-400))',
                          fontSize: '11px',
                          marginTop: '2px',
                          flexShrink: 0,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <span>{ex.execution}</span>
              )}
            </div>

            {ex.avoid && ex.avoid.length > 0 && (
              <div
                className="ds-surface-nested"
                style={{
                  padding: '12px 14px',
                  fontSize: '13px',
                  color: 'hsl(var(--neutral-300))',
                  lineHeight: 1.5,
                }}
              >
                <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))', marginBottom: '8px' }}>
                  Evitar
                </div>
                <ul
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  {ex.avoid.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}
                    >
                      <span
                        className="font-mono-code"
                        style={{
                          color: 'hsl(var(--neutral-400))',
                          fontSize: '11px',
                          marginTop: '1px',
                          flexShrink: 0,
                        }}
                      >
                        ×
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto', paddingTop: '4px' }}>
              <button
                type="button"
                onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                className="ds-btn ds-btn-outline"
                style={{ height: '34px', padding: '0 12px', fontSize: '12.5px' }}
              >
                <Timer size={14} style={{ color: 'hsl(var(--neutral-300))' }} />
                <span className="tabular-nums">Descanso {ex.restLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenVideo(ex.name, ex.youtubeId, ex.youtubeStart)}
                className="ds-btn ds-btn-outline"
                style={{ height: '34px', padding: '0 12px', fontSize: '12.5px' }}
              >
                <Play size={13} style={{ color: 'hsl(var(--neutral-300))' }} />
                <span>Ver video</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Navigation (Anterior / Siguiente) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '12px 16px',
            borderTop: '0.5px solid hsl(var(--border))',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            disabled={isFirst}
            onClick={() => onChangeIndex(currentIndex - 1)}
            className="ds-btn ds-btn-outline"
            style={{
              opacity: isFirst ? 0.4 : 1,
              cursor: isFirst ? 'not-allowed' : 'pointer',
            }}
          >
            <ChevronLeft size={15} />
            <span>Anterior</span>
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={onClose}
              className="ds-btn ds-btn-primary"
              style={{ padding: '0 16px' }}
            >
              <span>Terminar sesión</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onChangeIndex(currentIndex + 1)}
              className="ds-btn ds-btn-primary"
              style={{ padding: '0 16px' }}
            >
              <span>Siguiente</span>
              <ChevronRight size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
