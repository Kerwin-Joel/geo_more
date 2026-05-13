import { motion } from 'framer-motion';
import { TrendingUp, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const E = [0.22, 1, 0.36, 1] as const;
const BARS = [
  { d: 'L', i: 65, g: 30 }, { d: 'M', i: 120, g: 45 },
  { d: 'X', i: 80, g: 60 }, { d: 'J', i: 150, g: 35 },
  { d: 'V', i: 90, g: 70 }, { d: 'S', i: 200, g: 50 }, { d: 'D', i: 45, g: 20 },
];
const MAX = Math.max(...BARS.map(b => Math.max(b.i, b.g)));
const TXS = [
  { type: 'ingreso', desc: 'Venta frutas', amount: 80 },
  { type: 'gasto', desc: 'Verduras·Juan', amount: 35 },
  { type: 'ingreso', desc: 'Abono·María', amount: 120 },
];

export default function DashboardPreview() {
  const { ref, isVisible } = useScrollReveal(0.06);

  return (
    <section id="dashboard" ref={ref} className="section" style={{ background: '#0A0A0A', position: 'relative' }}>
      {/* Glow orb behind phone */}
      <div style={{ position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)', width: 400, height: 400,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,230,61,0.07) 0%, transparent 70%)',
        pointerEvents: 'none' }} />

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: E }}
          style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="t-label" style={{ color: '#A8E63D', marginBottom: 10 }}>Dashboard</p>
          <h2 className="t-title" style={{ color: '#F5F5F0' }}>Tu negocio en la palma de tu mano.</h2>
        </motion.div>

        {/* Phone mockup */}
        <motion.div initial={{ opacity: 0, y: 48 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15, ease: E }}
          style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="animate-float" style={{ position: 'relative' }}>
            {/* Frame */}
            <div style={{ width: 280, borderRadius: 44, border: '2.5px solid rgba(36,80,53,0.5)',
              background: '#111111', padding: 10,
              boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(168,230,61,0.04)' }}>
              {/* Notch */}
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: 96, height: 20, background: '#111111', borderRadius: '0 0 14px 14px', zIndex: 10 }} />

              {/* Screen */}
              <div style={{ borderRadius: 36, background: '#141414', overflow: 'hidden' }}>
                {/* Status bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '24px 18px 8px' }}>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: 'rgba(245,245,240,0.35)' }}>9:41</span>
                  <div style={{ width: 20, height: 10, borderRadius: 3, border: '1px solid rgba(245,245,240,0.2)',
                    display: 'flex', alignItems: 'center', padding: '0 2px' }}>
                    <div style={{ width: 12, height: 6, borderRadius: 2, background: '#A8E63D' }} />
                  </div>
                </div>

                {/* Greeting */}
                <div style={{ padding: '4px 18px 12px' }}>
                  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: 'rgba(245,245,240,0.3)', marginBottom: 2 }}>Hola,</p>
                  <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: '#F5F5F0' }}>Rosa Mendoza 👋</p>
                </div>

                {/* Balance card */}
                <div style={{ margin: '0 12px 12px', borderRadius: 16,
                  background: 'linear-gradient(135deg, rgba(26,61,40,0.9) 0%, rgba(18,46,31,0.9) 100%)',
                  border: '1px solid rgba(168,230,61,0.12)', padding: '14px 16px' }}>
                  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: 'rgba(245,245,240,0.4)', marginBottom: 3 }}>Saldo disponible</p>
                  <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, color: '#A8E63D', letterSpacing: '-0.03em' }}>
                    S/ 2,450.00
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 5 }}>
                    <TrendingUp size={9} color="#A8E63D" />
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: '#A8E63D' }}>+12.5%</span>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: 'rgba(245,245,240,0.25)', marginLeft: 4 }}>vs semana pasada</span>
                  </div>
                </div>

                {/* Chart */}
                <div style={{ margin: '0 12px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 9, color: 'rgba(245,245,240,0.5)' }}>Esta semana</p>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[['#A8E63D', 'Ingresos'], ['#F87171', 'Gastos']].map(([c, l]) => (
                        <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                          <div style={{ width: 6, height: 6, borderRadius: 2, background: c }} />
                          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 8, color: 'rgba(245,245,240,0.3)' }}>{l}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 60 }}>
                    {BARS.map((b, i) => (
                      <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                        <div style={{ width: '100%', display: 'flex', gap: 1, alignItems: 'flex-end', height: 52 }}>
                          <motion.div initial={{ height: 0 }} animate={isVisible ? { height: `${(b.i / MAX) * 100}%` } : {}}
                            transition={{ delay: 0.4 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
                            style={{ flex: 1, background: '#A8E63D', borderRadius: '2px 2px 0 0', opacity: 0.8 }} />
                          <motion.div initial={{ height: 0 }} animate={isVisible ? { height: `${(b.g / MAX) * 100}%` } : {}}
                            transition={{ delay: 0.5 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
                            style={{ flex: 1, background: '#F87171', borderRadius: '2px 2px 0 0', opacity: 0.6 }} />
                        </div>
                        <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 8, color: 'rgba(245,245,240,0.25)' }}>{b.d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transactions */}
                <div style={{ margin: '0 12px', paddingBottom: 16 }}>
                  <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 9,
                    color: 'rgba(245,245,240,0.5)', marginBottom: 8 }}>Recientes</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {TXS.map((tx, i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, x: -8 }} animate={isVisible ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.7 + i * 0.08, ease: E }}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '7px 10px', borderRadius: 10, background: 'rgba(26,40,30,0.6)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                          <div style={{ width: 22, height: 22, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: tx.type === 'ingreso' ? 'rgba(168,230,61,0.1)' : 'rgba(248,113,113,0.1)' }}>
                            {tx.type === 'ingreso'
                              ? <ArrowDownLeft size={10} color="#A8E63D" />
                              : <ArrowUpRight size={10} color="#F87171" />}
                          </div>
                          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: 'rgba(245,245,240,0.75)' }}>{tx.desc}</span>
                        </div>
                        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 10,
                          color: tx.type === 'ingreso' ? '#A8E63D' : '#F87171' }}>
                          {tx.type === 'ingreso' ? '+' : '-'}S/{tx.amount}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom nav */}
                <div style={{ display: 'flex', justifyContent: 'space-around', padding: '10px 0 14px',
                  borderTop: '1px solid rgba(36,80,53,0.2)' }}>
                  {['●', '◷', '◉', '☰'].map((ic, i) => (
                    <span key={i} style={{ fontSize: 13, color: i === 0 ? '#A8E63D' : 'rgba(245,245,240,0.15)' }}>{ic}</span>
                  ))}
                </div>
              </div>
            </div>
            {/* Ground reflection */}
            <div style={{ position: 'absolute', bottom: -12, left: '50%', transform: 'translateX(-50%)',
              width: 180, height: 20, borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(168,230,61,0.08) 0%, transparent 70%)' }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
