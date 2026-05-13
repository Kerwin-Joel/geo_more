import { motion } from 'framer-motion';
import { Mic, Eye, Maximize2, MonitorSpeaker, Volume2, PenOff } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const E = [0.22, 1, 0.36, 1] as const;
const ITEMS = [
  { Icon: Mic, title: 'Control por voz', desc: 'Toda la interacción hablando, sin tocar la pantalla.' },
  { Icon: Eye, title: 'Alto contraste', desc: 'Colores optimizados para máxima legibilidad.' },
  { Icon: Maximize2, title: 'Botones grandes', desc: 'Áreas de toque amplias y fáciles de alcanzar.' },
  { Icon: MonitorSpeaker, title: 'Lector de pantalla', desc: 'Compatible con TalkBack y VoiceOver.' },
  { Icon: Volume2, title: 'Feedback auditivo', desc: 'Cada acción confirmada con audio.' },
  { Icon: PenOff, title: 'Sin escritura', desc: 'Cero teclado. Cero formularios. Solo tu voz.' },
];

export default function Accessibility({ isDark }: { isDark: boolean }) {
  const { ref, isVisible } = useScrollReveal(0.06);
  const fg = isDark ? '#F5F5F0' : '#0D2818';
  const muted = isDark ? 'rgba(245,245,240,0.45)' : 'rgba(13,40,24,0.45)';
  const cardBg = isDark ? 'rgba(26,61,40,0.3)' : '#fff';
  const cardBorder = isDark ? '1px solid rgba(168,230,61,0.07)' : '1px solid rgba(13,40,24,0.07)';

  return (
    <section id="accesibilidad" ref={ref} className="section"
      style={{ background: isDark ? 'rgba(18,46,31,0.5)' : '#EDEDE6' }}>
      <div className="wrap">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: E }}
          style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="t-label" style={{ color: '#A8E63D', marginBottom: 10 }}>Accesibilidad</p>
          <h2 className="t-title" style={{ color: fg, marginBottom: 16 }}>
            No necesitas ver la pantalla para{' '}
            <span style={{ color: '#A8E63D' }}>controlar tu negocio.</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 'clamp(0.9rem,1.8vw,1.0625rem)',
            color: muted, lineHeight: 1.65, maxWidth: 480, margin: '0 auto' }}>
            Cada decisión de diseño pone la accesibilidad al centro.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {ITEMS.map(({ Icon, title, desc }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.06 + i * 0.08, ease: E }}
              whileHover={{ y: -3, transition: { duration: 0.22 } }}
              style={{ background: cardBg, border: cardBorder, borderRadius: 18, padding: '22px 20px' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, marginBottom: 14,
                background: 'rgba(168,230,61,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color="#A8E63D" />
              </div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14,
                color: fg, marginBottom: 6 }}>{title}</h3>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12.5, color: muted, lineHeight: 1.6 }}>{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Central quote */}
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: E }}
          style={{ textAlign: 'center', marginTop: 56, padding: '32px 24px',
            borderRadius: 24, border: '1px solid rgba(168,230,61,0.12)',
            background: 'rgba(168,230,61,0.04)', maxWidth: 600, margin: '48px auto 0' }}>
          <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700,
            fontSize: 'clamp(1.1rem,2.5vw,1.5rem)', color: fg, lineHeight: 1.4,
            letterSpacing: '-0.02em' }}>
            "Emprender sin barreras,<br />
            <span style={{ color: '#A8E63D' }}>vender con voz propia.</span>"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
