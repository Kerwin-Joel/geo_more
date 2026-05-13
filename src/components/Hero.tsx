import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const E = [0.22, 1, 0.36, 1] as const;
const words = ['Tus', 'finanzas', 'ahora', 'escuchan', 'tu', 'voz.'];

function Wave() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 3, height: 36, opacity: 0.3 }}>
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div key={i}
          style={{ width: 2.5, borderRadius: 2, background: '#A8E63D' }}
          animate={{ height: [3, 6 + Math.random() * 18, 3] }}
          transition={{ duration: 1 + Math.random() * 0.5, repeat: Infinity, delay: i * 0.07, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

export default function Hero({ isDark }: { isDark: boolean }) {
  const fg = isDark ? '#F5F5F0' : '#0D2818';
  const muted = isDark ? 'rgba(245,245,240,0.5)' : 'rgba(13,40,24,0.5)';

  return (
    <section style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
      background: isDark
        ? 'radial-gradient(ellipse 80% 70% at 30% 40%, #1A3D28 0%, #0D2818 60%), radial-gradient(ellipse 60% 50% at 70% 60%, #122E1F 0%, transparent 70%)'
        : 'linear-gradient(135deg, #E8F5E9 0%, #F5F5F0 60%, #EDEDE6 100%)' }}>

      {/* Subtle grid */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: 'linear-gradient(rgba(168,230,61,1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,230,61,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px', pointerEvents: 'none' }} />

      <div className="wrap" style={{ textAlign: 'center', paddingTop: 100, paddingBottom: 80, position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: E }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 100,
            border: '1px solid rgba(168,230,61,0.2)',
            background: 'rgba(168,230,61,0.06)',
            marginBottom: 28 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#A8E63D', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: '#A8E63D' }}>
            IA accesible · Inclusión financiera
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="t-hero" style={{ marginBottom: 20, color: fg }}>
          {words.map((w, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
              animate={{ opacity: 1, filter: 'blur(0)', y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: E }}
              style={{ display: 'inline-block', marginRight: '0.22em',
                color: w === 'voz.' ? '#A8E63D' : fg }}>
              {w}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.95, ease: E }}
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(0.9375rem, 2vw, 1.125rem)',
            lineHeight: 1.65, color: muted, maxWidth: 500, margin: '0 auto 40px' }}>
          La IA de GUÁMORE interpreta gastos e ingresos automáticamente.
          Sin pantallas. Sin barreras.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.15, ease: E }}
          style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', marginBottom: 52 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="#demo-interactivo" className="btn-lime">Ver Demo →</a>
            <a href="#como-funciona" className="btn-outline">Cómo funciona</a>
          </div>
        </motion.div>

        {/* Wave */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}>
          <Wave />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)' }}>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
            <ChevronDown size={20} color={muted} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
