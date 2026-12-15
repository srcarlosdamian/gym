import { Checkmark, CheckmarkFilled, Laptop, Timer } from '@carbon/icons-react';
import { DESK_MICRO_BLOCK } from '../data/routine';
import type { DateLog } from '../hooks/useWorkoutStorage';
import { toDateKey } from '../hooks/useWorkoutStorage';

interface DeskBlockViewProps {
  selectedDate: Date;
  getLog: (dateKey: string) => DateLog;
  onToggleDeskDone: (dateKey: string) => void;
  onStartTimer: (seconds: number, label: string) => void;
}

export function DeskBlockView({
  selectedDate,
  getLog,
  onToggleDeskDone,
  onStartTimer,
}: DeskBlockViewProps) {
  const dateKey = toDateKey(selectedDate);
  const log = getLog(dateKey);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div>
          <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '4px' }}>
            {DESK_MICRO_BLOCK.schedule}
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
            {DESK_MICRO_BLOCK.title}
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: '13.5px', color: 'hsl(var(--neutral-300))', maxWidth: '620px' }}>
            {DESK_MICRO_BLOCK.objective}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleDeskDone(dateKey)}
          className={log.deskDone ? 'ds-btn ds-btn-tonal' : 'ds-btn ds-btn-primary'}
        >
          {log.deskDone ? <CheckmarkFilled size={15} /> : <Checkmark size={15} />}
          <span>{log.deskDone ? 'Pausa completada hoy' : 'Marcar pausa hecha'}</span>
        </button>
      </div>

      {/* Minimalist Diagram */}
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
            src={`${import.meta.env.BASE_URL}${DESK_MICRO_BLOCK.diagram.src}`}
            alt={DESK_MICRO_BLOCK.diagram.caption}
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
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
            {DESK_MICRO_BLOCK.diagram.caption}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {DESK_MICRO_BLOCK.diagram.poses.map((pose, idx) => (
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

      {/* Exercises */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {DESK_MICRO_BLOCK.exercises.map((ex) => (
          <article key={ex.id} className="ds-surface" style={{ padding: '14px 16px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  className="font-mono-code"
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '6px',
                    background: 'hsl(var(--neutral-800))',
                    color: 'hsl(var(--primary-400))',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  0{ex.order}
                </span>
                <div>
                  <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>{ex.name}</h3>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                    <span className="ds-badge ds-badge-muted tabular-nums">{ex.setsReps}</span>
                    {ex.tempoTag && <span className="ds-badge ds-badge-primary">{ex.tempoTag}</span>}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                className="ds-btn ds-btn-outline"
                style={{ height: '30px', fontSize: '12px' }}
              >
                <Timer size={14} style={{ color: 'hsl(var(--primary-400))' }} />
                <span>Timer {ex.restLabel}</span>
              </button>
            </div>

            <p style={{ margin: '10px 0 0', paddingLeft: '36px', fontSize: '13px', color: 'hsl(var(--neutral-300))' }}>
              {ex.execution}
            </p>
          </article>
        ))}
      </div>

      <div className="ds-surface-nested" style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Laptop size={16} style={{ color: 'hsl(var(--primary-400))', flexShrink: 0 }} />
        <span style={{ fontSize: '12.5px', color: 'hsl(var(--neutral-300))' }}>
          Tip: Haz este bloque a media tarde (16:00–17:30 hrs) para resetear la postura cervical y lumbar antes de tu sesión de las 21:10 hrs.
        </span>
      </div>
    </div>
  );
}
