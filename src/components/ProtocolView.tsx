import { PROGRAMMING_LOGIC, PROGRESSION_RULES } from '../data/routine';

export function ProtocolView() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '4px' }}>
          Evidencia Biomecánica & Fisiológica
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: '28px',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
          }}
        >
          Lógica de Programación y Progresión
        </h1>
      </div>

      {/* Programming Logic Grid */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
          Manejo de Fatiga y Potencia Sin Impacto
        </span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '10px',
          }}
        >
          {PROGRAMMING_LOGIC.map((item) => (
            <article key={item.title} className="ds-surface" style={{ padding: '16px' }}>
              <div style={{ marginBottom: '8px' }}>
                <span className="ds-badge ds-badge-primary">{item.tag}</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '15px', fontWeight: 600 }}>
                {item.title}
              </h3>
              <p style={{ margin: 0, fontSize: '13px', color: 'hsl(var(--neutral-300))', lineHeight: 1.55 }}>
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Double Progression Rules */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
          Reglas de Progresión (Doble Progresión)
        </span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '10px',
          }}
        >
          {PROGRESSION_RULES.map((rule) => (
            <article key={rule.step} className="ds-surface" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span
                  className="font-mono-code"
                  style={{
                    padding: '2px 7px',
                    borderRadius: '4px',
                    background: 'hsl(var(--neutral-800))',
                    color: 'hsl(var(--primary-400))',
                  }}
                >
                  {rule.step}
                </span>
                <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>{rule.title}</h3>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: 'hsl(var(--neutral-300))', lineHeight: 1.55 }}>
                {rule.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
