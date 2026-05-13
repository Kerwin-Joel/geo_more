import { motion } from 'framer-motion';
import { Mic, Brain, Zap, Volume2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const E = [0.22, 1, 0.36, 1] as const;
const STEPS = [
  { Icon: Mic, n: '01', title: 'La persona habla', desc: 'Describe su transacción con palabras naturales, como en una conversación.' },
  { Icon: Brain, n: '02', title: 'La IA interpreta', desc: 'NLP contextual analiza intención, monto, persona y categoría en tiempo real.' },
  { Icon: Zap, n: '03', title: 'Registro automático', desc: 'Sin tocar la pantalla, el movimiento financiero queda guardado.' },
  { Icon: Volume2, n: '04', title: 'Confirmación por voz', desc: 'Feedback auditivo accesible confirma cada operación realizada.' },
];

export default function HowItWorks({ isDark }: { isDark: boolean }) {
  const { ref, isVisible } = useScrollReveal(0.06);
  const fg = isDark ? '#F5F5F0' : '#0D2818';
  const muted = isDark ? 'rgba(245,245,240,0.45)' : 'rgba(13,40,24,0.45)';
  const cardBg = isDark ? 'rgba(26,61,40,0.35)' : '#fff';
  const cardBorder = isDark ? '1px solid rgba(168,230,61,0.08)' : '1px solid rgba(13,40,24,0.07)';

  return (
    <section id="como-funciona" ref={ref} className="section"
      style={{ background: isDark ? '#0D2818' : '#F5F5F0' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: E }}
          style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="t-label" style={{ color: '#A8E63D', marginBottom: 10 }}>Cómo funciona</p>
          <h2 className="t-title" style={{ color: fg }}>
            Del habla al registro.{' '}
            <span style={{ color: '#A8E63D' }}>Sin fricciones.</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {STEPS.map(({ Icon, n, title, desc }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 24 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 + i * 0.1, ease: E }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              style={{ background: cardBg, border: cardBorder, borderRadius: 20, padding: '28px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14,
                  background: 'rgba(168,230,61,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color="#A8E63D" />
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 32,
                  color: 'rgba(168,230,61,0.12)', lineHeight: 1 }}>{n}</span>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16,
                color: fg, marginBottom: 8 }}>{title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: muted, lineHeight: 1.6 }}>{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
