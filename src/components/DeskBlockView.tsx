import { useState } from 'react';
import { Checkmark, CheckmarkFilled, Play, Timer } from '@carbon/icons-react';
import { DESK_MICRO_BLOCK } from '../data/routine';
import type { DateLog } from '../hooks/useWorkoutStorage';
import { toDateKey } from '../hooks/useWorkoutStorage';
import { VideoModal } from './VideoModal';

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
  const [activeVideo, setActiveVideo] = useState<{ title: string; youtubeId?: string } | null>(null);
  const dateKey = toDateKey(selectedDate);
  const log = getLog(dateKey);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
          <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '4px' }}>
            {DESK_MICRO_BLOCK.schedule}
          </div>
          <h1 className="ds-h1">
            {DESK_MICRO_BLOCK.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onToggleDeskDone(dateKey)}
          className={log.deskDone ? 'ds-btn ds-btn-tonal' : 'ds-btn ds-btn-primary'}
        >
          {log.deskDone ? <CheckmarkFilled size={15} /> : <Checkmark size={15} />}
          <span>{log.deskDone ? 'Pausa hecha' : 'Marcar hecha'}</span>
        </button>
      </div>

      {/* Minimalist Diagram */}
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
            src={`${import.meta.env.BASE_URL}${DESK_MICRO_BLOCK.diagram.src}`}
            alt={DESK_MICRO_BLOCK.diagram.caption}
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
          />
        </div>
        <div style={{ padding: '8px 12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {DESK_MICRO_BLOCK.diagram.poses.map((pose, idx) => (
            <span key={pose} className="ds-badge ds-badge-muted" style={{ textTransform: 'none' }}>
              <span className="font-mono-code" style={{ color: 'hsl(var(--primary-400))' }}>
                0{idx + 1}
              </span>
              {pose}
            </span>
          ))}
        </div>
      </section>

      {/* Exercises */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {DESK_MICRO_BLOCK.exercises.map((ex) => (
          <article key={ex.id} className="ds-surface" style={{ padding: '14px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1, minWidth: 0 }}>
                {ex.image && (
                  <div
                    style={{
                      width: '96px',
                      height: '72px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: '0.5px solid hsl(var(--border))',
                      background: '#171717',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${ex.image}`}
                      alt={ex.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                )}

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <span
                      className="font-mono-code"
                      style={{
                        padding: '1px 6px',
                        borderRadius: '4px',
                        background: 'hsl(var(--neutral-800))',
                        color: 'hsl(var(--primary-400))',
                        fontSize: '11px',
                      }}
                    >
                      0{ex.order}
                    </span>
                    <span className="ds-badge ds-badge-muted tabular-nums">{ex.setsReps}</span>
                    {ex.tempoTag && <span className="ds-badge ds-badge-primary">{ex.tempoTag}</span>}
                  </div>
                  <h3 style={{ margin: 0, fontSize: '14.5px', fontWeight: 600 }}>{ex.name}</h3>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  onClick={() => setActiveVideo({ title: ex.name, youtubeId: ex.youtubeId })}
                  className="ds-btn ds-btn-outline"
                  style={{ height: '28px', padding: '0 8px', fontSize: '11.5px' }}
                >
                  <Play size={12} style={{ color: 'hsl(var(--primary-400))' }} />
                  <span>Video</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                  className="ds-btn ds-btn-outline"
                  style={{ height: '28px', padding: '0 8px', fontSize: '11.5px' }}
                >
                  <Timer size={13} style={{ color: 'hsl(var(--primary-400))' }} />
                  <span>{ex.restLabel}</span>
                </button>
              </div>
            </div>

            <p style={{ margin: '10px 0 0', fontSize: '12.5px', color: 'hsl(var(--neutral-300))' }}>
              {ex.execution}
            </p>
          </article>
        ))}
      </div>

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
