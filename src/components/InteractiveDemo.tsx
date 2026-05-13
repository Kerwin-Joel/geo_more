import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, CheckCircle, Loader } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const E = [0.22, 1, 0.36, 1] as const;

const CMDS = [
  { text: 'Pagué 35 soles a Juan por verduras en efectivo',
    out: { type: 'gasto', amount: 35, who: 'Juan Pérez', method: 'Efectivo', cat: 'Alimentos', time: 'Hoy, 09:15' } },
  { text: 'María me abonó 120 soles por Yape',
    out: { type: 'ingreso', amount: 120, who: 'María Quispe', method: 'Yape', cat: 'Ventas', time: 'Hoy, 14:32' } },
  { text: 'Gasté 15 soles en pasaje ayer',
    out: { type: 'gasto', amount: 15, who: 'Transporte', method: 'Efectivo', cat: 'Transporte', time: 'Ayer, 07:45' } },
  { text: 'Recibí 80 soles por venta de frutas hoy',
    out: { type: 'ingreso', amount: 80, who: 'Cliente directo', method: 'Efectivo', cat: 'Ventas', time: 'Hoy, 11:20' } },
];

const STEPS = ['Analizando intención…', 'Detectando monto y entidad…', 'Clasificando movimiento…', 'Registrando…'];

type TxOut = typeof CMDS[0]['out'];

function sleep(ms: number) { return new Promise(r => setTimeout(r, ms)); }

export default function InteractiveDemo({ isDark }: { isDark: boolean }) {
  const { ref, isVisible } = useScrollReveal(0.05);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(-1);
  const [phrase, setPhrase] = useState('');
  const [result, setResult] = useState<TxOut | null>(null);
  const [history, setHistory] = useState<TxOut[]>([]);

  const run = useCallback(async (cmd: typeof CMDS[0]) => {
    if (busy) return;
    setBusy(true); setResult(null); setPhrase(cmd.text); setStep(-1);
    await sleep(900);
    for (let i = 0; i < STEPS.length; i++) { setStep(i); await sleep(500 + i * 80); }
    setResult(cmd.out);
    setHistory(h => [cmd.out, ...h].slice(0, 3));
    setBusy(false); setStep(-1);
  }, [busy]);

  const bg = isDark ? 'rgba(26,61,40,0.35)' : '#fff';
  const border = isDark ? '1px solid rgba(168,230,61,0.08)' : '1px solid rgba(13,40,24,0.07)';
  const fg = isDark ? '#F5F5F0' : '#0D2818';
  const muted = isDark ? 'rgba(245,245,240,0.45)' : 'rgba(13,40,24,0.45)';
  const chipBg = isDark ? 'rgba(36,80,53,0.4)' : 'rgba(13,40,24,0.04)';
  const chipHover = isDark ? 'rgba(36,80,53,0.7)' : 'rgba(13,40,24,0.09)';
  const isIncome = result?.type === 'ingreso';

  return (
    <section id="demo-interactivo" ref={ref} className="section" style={{ background: isDark ? 'rgba(18,46,31,0.4)' : '#EDEDE6' }}>
      <div className="wrap">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: E }} style={{ marginBottom: 36 }}>
          <p className="t-label" style={{ color: '#A8E63D', marginBottom: 10 }}>Demo Interactivo</p>
          <h2 className="t-title" style={{ color: fg }}>Habla. La IA hace el resto.</h2>
        </motion.div>

        {/* Two-column grid */}
        <motion.div initial={{ opacity: 0, y: 28 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease: E }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>

          {/* ── LEFT: Input ── */}
          <div style={{ background: bg, border, borderRadius: 20, padding: '28px 24px' }}>
            <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13, color: muted,
              textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
              Entrada de voz
            </p>

            {/* Mic */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div style={{ position: 'relative' }}>
                {busy && (
                  <motion.div style={{ position: 'absolute', inset: -8, borderRadius: '50%',
                    border: '2px solid #A8E63D' }}
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ duration: 1.3, repeat: Infinity }} />
                )}
                <div style={{ width: 72, height: 72, borderRadius: '50%', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  background: busy ? '#A8E63D' : isDark ? 'rgba(36,80,53,0.6)' : '#E8F5E9',
                  color: busy ? '#0D2818' : isDark ? '#F5F5F0' : '#0D2818',
                  boxShadow: busy ? '0 0 28px rgba(168,230,61,0.3)' : 'none',
                  transition: 'all 0.3s' }}>
                  {busy ? <Mic size={28} /> : <MicOff size={28} />}
                </div>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: busy ? '#A8E63D' : muted,
                fontWeight: busy ? 600 : 400, transition: 'all 0.2s', minHeight: 20 }}>
                {busy ? (step < 0 ? 'Escuchando...' : 'Procesando...') : 'Selecciona un comando'}
              </p>
            </div>

            {/* Active phrase */}
            <AnimatePresence>
              {phrase && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}
                  style={{ marginBottom: 20 }}>
                  <div style={{ padding: '10px 14px', borderRadius: 12, fontStyle: 'italic',
                    background: isDark ? 'rgba(13,40,24,0.5)' : 'rgba(13,40,24,0.04)',
                    fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: muted, lineHeight: 1.5 }}>
                    "{phrase}"
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Commands */}
            <p className="t-label" style={{ color: muted, marginBottom: 10 }}>Comandos de ejemplo</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CMDS.map((c, i) => (
                <button key={i} onClick={() => run(c)} disabled={busy}
                  style={{ textAlign: 'left', padding: '10px 14px', borderRadius: 12,
                    border: isDark ? '1px solid rgba(168,230,61,0.06)' : '1px solid rgba(13,40,24,0.06)',
                    background: chipBg, color: fg, fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13, lineHeight: 1.45, cursor: busy ? 'not-allowed' : 'pointer',
                    opacity: busy ? 0.4 : 1, transition: 'all 0.2s', width: '100%' }}
                  onMouseEnter={e => { if (!busy) (e.currentTarget as HTMLButtonElement).style.background = chipHover; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = chipBg; }}>
                  {c.text}
                </button>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Output ── */}
          <div style={{ background: bg, border, borderRadius: 20, padding: '28px 24px', display: 'flex', flexDirection: 'column' }}>
            <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13, color: muted,
              textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
              Resultado IA
            </p>

            {/* Steps */}
            <AnimatePresence>
              {busy && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  style={{ marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {STEPS.map((s, i) => (
                    <div key={i} style={{ opacity: i <= step ? 1 : 0.2, transition: 'opacity 0.3s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                        {i < step
                          ? <CheckCircle size={13} color="#A8E63D" />
                          : i === step
                          ? <Loader size={13} color="#A8E63D" style={{ animation: 'spin 0.8s linear infinite' }} />
                          : <div style={{ width: 13, height: 13, borderRadius: '50%', background: 'rgba(168,230,61,0.15)' }} />}
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: i <= step ? fg : muted }}>
                          {s}
                        </span>
                      </div>
                      {i <= step && (
                        <div style={{ height: 2, borderRadius: 2, background: isDark ? 'rgba(168,230,61,0.1)' : '#E8F5E9', marginLeft: 21 }}>
                          <motion.div style={{ height: '100%', borderRadius: 2, background: '#A8E63D' }}
                            initial={{ width: '0%' }}
                            animate={{ width: i < step ? '100%' : '65%' }}
                            transition={{ duration: 0.4 }} />
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Result card */}
            <AnimatePresence>
              {result && !busy && (
                <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  style={{ borderRadius: 16, padding: '20px 20px',
                    border: `1.5px solid ${isIncome ? 'rgba(168,230,61,0.3)' : 'rgba(248,113,113,0.3)'}`,
                    background: isDark ? 'rgba(13,40,24,0.5)' : '#fff',
                    marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5,
                      padding: '3px 10px', borderRadius: 100,
                      background: isIncome ? 'rgba(168,230,61,0.1)' : 'rgba(248,113,113,0.1)',
                      fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 10,
                      letterSpacing: '0.1em', color: isIncome ? '#A8E63D' : '#F87171' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: isIncome ? '#A8E63D' : '#F87171' }} />
                      {isIncome ? 'INGRESO' : 'GASTO'}
                    </span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: muted }}>{result.time}</span>
                  </div>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 32,
                    color: isIncome ? '#A8E63D' : '#F87171', marginBottom: 8 }}>
                    S/ {result.amount.toFixed(2)}
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: fg, marginBottom: 3 }}>
                    {result.who} · {result.method}
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: muted, marginBottom: 16 }}>
                    Categoría: {result.cat}
                  </p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['Ver historial', 'Nuevo registro'].map((l, i) => (
                      <button key={l} style={{ padding: '7px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
                        fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 11,
                        background: i === 0
                          ? (isDark ? 'rgba(36,80,53,0.5)' : '#E8F5E9')
                          : 'rgba(168,230,61,0.12)',
                        color: i === 0 ? (isDark ? 'rgba(245,245,240,0.65)' : '#245035') : '#A8E63D',
                        transition: 'all 0.2s' }}>
                        {l}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Empty state */}
            {!result && !busy && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', padding: '32px 0', opacity: 0.35 }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, marginBottom: 12,
                  background: isDark ? 'rgba(36,80,53,0.4)' : '#E8F5E9',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mic size={24} color="#A8E63D" />
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: muted, textAlign: 'center', lineHeight: 1.5 }}>
                  Selecciona un comando<br />para ver la IA en acción
                </p>
              </div>
            )}

            {/* History */}
            {history.length > 0 && (
              <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: isDark ? '1px solid rgba(168,230,61,0.06)' : '1px solid rgba(13,40,24,0.06)' }}>
                <p className="t-label" style={{ color: muted, marginBottom: 10 }}>Historial reciente</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {history.map((tx, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '8px 12px', borderRadius: 10,
                      background: isDark ? 'rgba(13,40,24,0.4)' : '#F5F5F0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%',
                          background: tx.type === 'ingreso' ? '#A8E63D' : '#F87171' }} />
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: muted }}>{tx.who}</span>
                      </div>
                      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12,
                        color: tx.type === 'ingreso' ? '#A8E63D' : '#F87171' }}>
                        {tx.type === 'ingreso' ? '+' : '-'} S/ {tx.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
