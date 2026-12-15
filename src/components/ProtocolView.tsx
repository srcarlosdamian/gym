import { useState } from 'react';
import { ChevronDown, ChevronUp } from '@carbon/icons-react';
import { PROGRAMMING_LOGIC, PROGRESSION_RULES } from '../data/routine';

const LOGIC_SUMMARIES: Record<string, string> = {
  'Frecuencia ×2': '4 sesiones + partido dominical · 2 estímulos semanales por grupo muscular.',
  'CAT + Estático-Dinámico': 'Baja 2–3 s · Pausa corta · Sube explosivo (30–60% carga, sin saltos).',
  'Alta frecuencia · Baja fatiga': 'Activación escapular y cadera diaria + pausa de escritorio L–V.',
  'Tapering 48h': 'Sábado descanso total de piernas · Lunes recuperación activa post-partido.',
};

const RULE_SUMMARIES: Record<string, string> = {
  '01': 'Deja siempre 2 repeticiones en reserva (RIR 2) en compuestos.',
  '02': 'Al completar el tope de reps con buena técnica, sube carga o añade 1 s de pausa.',
};

export function ProtocolView() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setExpanded((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <div className="label-upper" style={{ color: 'hsl(var(--primary-400))', marginBottom: '4px' }}>
          Resumen Técnico
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1.2,
          }}
        >
          Reglas y Lógica del Plan
        </h1>
      </div>

      {/* Key Metrics Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '8px',
        }}
      >
        {[
          { k: 'HORARIO', v: '21:10 hrs' },
          { k: 'ESFUERZO', v: 'RIR 2' },
          { k: 'CARGA CAT', v: '30–60 %' },
          { k: 'TAPERING', v: '48 h pre-partido' },
        ].map((stat) => (
          <div key={stat.k} className="ds-surface" style={{ padding: '12px 14px' }}>
            <div className="label-upper" style={{ color: 'hsl(var(--neutral-500))' }}>
              {stat.k}
            </div>
            <div
              className="tabular-nums"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '16px',
                fontWeight: 600,
                marginTop: '4px',
                color: 'hsl(var(--foreground))',
              }}
            >
              {stat.v}
            </div>
          </div>
        ))}
      </div>

      {/* Programming Logic */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
          Principios
        </span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '8px',
          }}
        >
          {PROGRAMMING_LOGIC.map((item) => {
            const isOpen = Boolean(expanded[item.title]);
            return (
              <article key={item.title} className="ds-surface" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span className="ds-badge ds-badge-primary">{item.tag}</span>
                  <button
                    type="button"
                    onClick={() => toggle(item.title)}
                    className="ds-btn ds-btn-ghost"
                    style={{ height: '24px', padding: '0 6px', fontSize: '11px' }}
                  >
                    <span>{isOpen ? 'Menos' : 'Detalle'}</span>
                    {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: '14.5px', fontWeight: 600 }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'hsl(var(--neutral-300))', lineHeight: 1.45 }}>
                  {isOpen ? item.body : LOGIC_SUMMARIES[item.tag] ?? item.body}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Double Progression Rules */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span className="label-upper" style={{ color: 'hsl(var(--neutral-400))' }}>
          Doble Progresión
        </span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '8px',
          }}
        >
          {PROGRESSION_RULES.map((rule) => {
            const isOpen = Boolean(expanded[rule.step]);
            return (
              <article key={rule.step} className="ds-surface" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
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
                  <button
                    type="button"
                    onClick={() => toggle(rule.step)}
                    className="ds-btn ds-btn-ghost"
                    style={{ height: '24px', padding: '0 6px', fontSize: '11px' }}
                  >
                    <span>{isOpen ? 'Menos' : 'Detalle'}</span>
                    {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: '14.5px', fontWeight: 600 }}>{rule.title}</h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'hsl(var(--neutral-300))', lineHeight: 1.45 }}>
                  {isOpen ? rule.body : RULE_SUMMARIES[rule.step] ?? rule.body}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
