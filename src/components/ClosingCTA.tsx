import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const E = [0.22, 1, 0.36, 1] as const;

export default function ClosingCTA() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [count, setCount] = useState(47);
  useEffect(() => {
    const iv = setInterval(() => { if (Math.random() > 0.7) setCount(c => c + 1); }, 8000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="cierre" ref={ref} className="section" style={{ position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #0D2818 0%, #122E1F 50%, #0D2818 100%)' }}>
      {/* Glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)', width: 500, height: 350,
        background: 'radial-gradient(ellipse, rgba(168,230,61,0.06) 0%, transparent 70%)',
        pointerEvents: 'none' }} />

      <div className="wrap" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        {/* Pill badge */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: E }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '6px 16px', borderRadius: 100,
            border: '1px solid rgba(168,230,61,0.15)',
            background: 'rgba(168,230,61,0.05)', marginBottom: 28 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#A8E63D', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12.5, color: '#A8E63D', fontWeight: 500 }}>
            Piloto abierto · Cupos limitados
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2 className="t-title" initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
          animate={isVisible ? { opacity: 1, y: 0, filter: 'blur(0)' } : {}}
          transition={{ duration: 0.65, delay: 0.08, ease: E }}
          style={{ color: '#F5F5F0', marginBottom: 18, fontSize: 'clamp(1.6rem,4.5vw,3rem)' }}>
          La inclusión financiera empieza{' '}
          <span style={{ color: '#A8E63D' }}>escuchando.</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p initial={{ opacity: 0, y: 16 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.2, ease: E }}
          style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 'clamp(0.9rem,1.8vw,1.0625rem)',
            color: 'rgba(245,245,240,0.45)', lineHeight: 1.65,
            maxWidth: 440, margin: '0 auto 36px' }}>
          Únete al piloto. Ayúdanos a construir tecnología que no deje a nadie atrás.
        </motion.p>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.32, ease: E }}
          style={{ marginBottom: 28 }}>
          <button className="btn-lime"
            style={{ fontSize: 15, padding: '1rem 2.25rem', gap: 8 }}>
            Solicitar acceso al piloto
            <ArrowRight size={17} style={{ flexShrink: 0 }} />
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
            color: 'rgba(245,245,240,0.35)' }}>
          <Users size={14} />
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>
            <motion.strong key={count}
              initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
              style={{ color: '#A8E63D', fontFamily: "'Syne',sans-serif" }}>
              {count}
            </motion.strong>
            {' '}emprendedores ya en lista de espera
          </span>
        </motion.div>
      </div>
    </section>
  );
}
