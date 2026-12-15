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
  onOpenVideo: (title: string, youtubeId?: string) => void;
  onClose: () => void;
}

export function WorkoutFocusModal({
  exercises,
  currentIndex,
  onChangeIndex,
  onStartTimer,
  onOpenVideo,
  onClose,
}: WorkoutFocusModalProps) {
  const ex = exercises[currentIndex];
  if (!ex) return null;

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
        padding: '16px',
      }}
    >
      <div
        className="ds-surface"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '560px',
          width: '100%',
          maxHeight: '92dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: '#171717',
        }}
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
                background: 'hsl(var(--primary-950))',
                color: 'hsl(var(--primary-300))',
                border: '0.5px solid hsl(var(--primary-800))',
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
              onClick={() => onOpenVideo(ex.name, ex.youtubeId)}
              className="ds-btn ds-btn-ghost"
              style={{ width: '30px', height: '30px', padding: 0, borderRadius: '999px' }}
              title="Ver video tutorial"
              aria-label="Ver video tutorial"
            >
              <Play size={15} style={{ color: 'hsl(var(--primary-400))' }} />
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

        {/* Scrollable Body */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {/* Large Exercise Illustration */}
          {ex.image && (
            <div
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                maxHeight: '280px',
                background: '#171717',
                borderBottom: '0.5px solid hsl(var(--border))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}${ex.image}`}
                alt={ex.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
          )}

          {/* Exercise Info + Instructions */}
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
              <span className="ds-badge ds-badge-muted tabular-nums">{ex.setsReps}</span>
              {ex.tempoTag && <span className="ds-badge ds-badge-primary">{ex.tempoTag}</span>}
              <button
                type="button"
                onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                className="ds-btn ds-btn-outline"
                style={{ height: '24px', padding: '0 8px', fontSize: '11px', marginLeft: 'auto' }}
              >
                <Timer size={12} style={{ color: 'hsl(var(--primary-400))' }} />
                <span className="tabular-nums">Descanso {ex.restLabel}</span>
              </button>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: '20px',
                fontWeight: 500,
                letterSpacing: '-0.02em',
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
                fontSize: '13.5px',
                color: 'hsl(var(--neutral-200))',
                lineHeight: 1.55,
              }}
            >
              <div className="label-upper" style={{ color: 'hsl(var(--neutral-500))', marginBottom: '4px' }}>
                Instrucciones
              </div>
              {ex.execution}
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
