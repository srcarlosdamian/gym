import { useState } from 'react';
import { Play, Timer } from '@carbon/icons-react';
import { DESK_MICRO_BLOCK } from '../data/routine';
import { VideoModal } from './VideoModal';

interface DeskBlockViewProps {
  onStartTimer: (seconds: number, label: string) => void;
}

export function DeskBlockView({ onStartTimer }: DeskBlockViewProps) {
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    youtubeId?: string;
    youtubeStart?: number;
  } | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '4px' }}>
          {DESK_MICRO_BLOCK.schedule}
        </div>
        <h1 className="ds-h1">{DESK_MICRO_BLOCK.title}</h1>
      </div>

      {/* Exercises */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {DESK_MICRO_BLOCK.exercises.map((ex) => (
          <article key={ex.id} className="ds-surface" style={{ padding: '14px' }}>
            <div
              style={{
                display: 'flex',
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

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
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
                  <div style={{ marginTop: '8px' }}>
                    <button
                      type="button"
                      onClick={() => onStartTimer(ex.restSeconds, ex.name)}
                      className="ds-btn ds-btn-outline"
                      style={{ height: '26px', padding: '0 8px', fontSize: '11px' }}
                    >
                      <Timer size={12} style={{ color: 'hsl(var(--primary-400))' }} />
                      <span>{ex.restLabel}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtle Play Button on the right */}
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
            </div>

            {(ex.muscles?.length || ex.benefit) && (
              <div
                style={{
                  marginTop: '10px',
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  background: 'hsl(var(--background))',
                  border: '0.5px solid hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
              >
                {ex.muscles && ex.muscles.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '5px' }}>
                    <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))', marginRight: '4px' }}>
                      Trabaja:
                    </span>
                    {ex.muscles.map((muscle, idx) => (
                      <span key={idx} className="ds-badge ds-badge-muted">
                        {muscle}
                      </span>
                    ))}
                  </div>
                )}
                {ex.benefit && (
                  <p style={{ margin: 0, fontSize: '12.5px', color: 'hsl(var(--neutral-200))', lineHeight: 1.45 }}>
                    {ex.benefit}
                  </p>
                )}
              </div>
            )}

            {ex.steps && ex.steps.length > 0 ? (
              <ol
                style={{
                  margin: '10px 0 0',
                  padding: '10px 12px',
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '12.5px',
                  color: 'hsl(var(--neutral-200))',
                  background: 'hsl(var(--background))',
                  border: '0.5px solid hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
              >
                {ex.steps.map((step, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <span
                      className="font-mono-code"
                      style={{ color: 'hsl(var(--primary-400))', fontSize: '11px', marginTop: '1px', flexShrink: 0 }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p style={{ margin: '10px 0 0', fontSize: '12.5px', color: 'hsl(var(--neutral-300))' }}>
                {ex.execution}
              </p>
            )}

            {ex.avoid && ex.avoid.length > 0 && (
              <div
                style={{
                  marginTop: '8px',
                  padding: '10px 12px',
                  fontSize: '12px',
                  color: 'hsl(var(--neutral-300))',
                  background: 'hsl(var(--background))',
                  border: '0.5px solid hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
              >
                <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '6px' }}>
                  Evitar
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {ex.avoid.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span className="font-mono-code" style={{ color: 'hsl(var(--primary-400))', fontSize: '11px' }}>
                        ×
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>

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
