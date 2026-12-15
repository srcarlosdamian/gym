import { Close, Launch, Video } from '@carbon/icons-react';

interface VideoModalProps {
  title: string;
  youtubeId?: string;
  onClose: () => void;
}

export function VideoModal({ title, youtubeId, onClose }: VideoModalProps) {
  const ytWatchUrl = youtubeId
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' exercise tutorial')}`;
  const tiktokSearchUrl = `https://www.tiktok.com/search?q=${encodeURIComponent(title + ' ejercicio')}`;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10, 10, 10, 0.88)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        zIndex: 90,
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
          maxWidth: '680px',
          width: '100%',
          overflow: 'hidden',
          background: 'hsl(var(--card))',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '10px 14px',
            borderBottom: '0.5px solid hsl(var(--border))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
            <Video size={15} style={{ color: 'hsl(var(--primary-400))', flexShrink: 0 }} />
            <span
              style={{
                fontSize: '13.5px',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="ds-btn ds-btn-ghost"
            style={{ width: '28px', height: '28px', padding: 0, flexShrink: 0 }}
            aria-label="Cerrar video"
          >
            <Close size={16} />
          </button>
        </div>

        {/* 16:9 YouTube Embed */}
        {youtubeId && (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#0A0A0A' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                border: 'none',
              }}
            />
          </div>
        )}

        {/* Footer Links (YouTube + TikTok fallback) */}
        <div
          style={{
            padding: '10px 14px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            borderTop: '0.5px solid hsl(var(--border))',
          }}
        >
          <span className="label-upper" style={{ color: 'hsl(var(--neutral-500))' }}>
            ¿No carga el embed?
          </span>

          <div style={{ display: 'flex', gap: '8px' }}>
            <a
              href={ytWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn-outline"
              style={{ height: '28px', fontSize: '11.5px', textDecoration: 'none' }}
            >
              <span>Abrir en YouTube</span>
              <Launch size={12} />
            </a>

            <a
              href={tiktokSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn-outline"
              style={{ height: '28px', fontSize: '11.5px', textDecoration: 'none' }}
            >
              <span>Buscar en TikTok</span>
              <Launch size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
