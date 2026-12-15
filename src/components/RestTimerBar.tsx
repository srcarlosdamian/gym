import { Close, Pause, Play, Reset, Timer } from '@carbon/icons-react';

interface RestTimerBarProps {
  secondsLeft: number;
  totalSeconds: number;
  isRunning: boolean;
  label: string;
  onToggle: () => void;
  onReset: () => void;
  onClose: () => void;
}

export function RestTimerBar({
  secondsLeft,
  totalSeconds,
  isRunning,
  label,
  onToggle,
  onReset,
  onClose,
}: RestTimerBarProps) {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const pct = totalSeconds > 0 ? Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100)) : 0;
  const isDone = secondsLeft === 0;

  return (
    <div
      className="ds-surface"
      style={{
        position: 'fixed',
        bottom: 'calc(68px + env(safe-area-inset-bottom, 0px))',
        right: '16px',
        left: '16px',
        maxWidth: '380px',
        marginLeft: 'auto',
        padding: '12px 14px',
        zIndex: 50,
        background: 'rgba(23, 23, 23, 0.88)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderColor: isDone ? 'hsl(var(--primary-500))' : 'hsl(var(--neutral-700))',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              background: isDone ? 'var(--primary-cta)' : 'hsl(var(--neutral-800))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: isDone ? '#fff' : 'hsl(var(--primary-400))',
            }}
          >
            <Timer size={16} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="label-upper" style={{ color: 'hsl(var(--neutral-400))', lineHeight: 1.2 }}>
              {isDone ? 'Descanso completado' : 'Descanso activo'}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: 'hsl(var(--neutral-200))',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {label}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <span
            className="tabular-nums"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '18px',
              fontWeight: 600,
              color: isDone ? 'hsl(var(--primary-400))' : 'hsl(var(--foreground))',
              marginRight: '4px',
            }}
          >
            {formatted}
          </span>

          <button
            type="button"
            onClick={onToggle}
            className="ds-btn ds-btn-outline"
            style={{ width: '32px', padding: 0 }}
            aria-label={isRunning ? 'Pausar temporizador' : 'Reanudar temporizador'}
          >
            {isRunning ? <Pause size={15} /> : <Play size={15} />}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="ds-btn ds-btn-ghost"
            style={{ width: '32px', padding: 0 }}
            aria-label="Reiniciar temporizador"
          >
            <Reset size={15} />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="ds-btn ds-btn-ghost"
            style={{ width: '32px', padding: 0 }}
            aria-label="Cerrar temporizador"
          >
            <Close size={15} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          marginTop: '10px',
          height: '2px',
          width: '100%',
          background: 'hsl(var(--neutral-800))',
          borderRadius: '999px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: 'hsl(var(--primary-500))',
            transition: 'width 250ms linear',
          }}
        />
      </div>
    </div>
  );
}
