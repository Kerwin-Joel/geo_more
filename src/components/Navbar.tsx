import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import Logo from './ui/Logo';

const E = [0.22, 1, 0.36, 1] as const;

export default function Navbar({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const links = ['#demo-interactivo', '#accesibilidad', '#dashboard'];
  const labels = ['Producto', 'Accesibilidad', 'Demo'];

  return (
    <>
      <motion.nav
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: E }}
        className="fixed inset-x-0 top-0 z-50"
        style={{
          background: scrolled
            ? isDark ? 'rgba(13,40,24,0.85)' : 'rgba(245,245,240,0.88)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? isDark ? '1px solid rgba(168,230,61,0.06)' : '1px solid rgba(13,40,24,0.06)'
            : 'none',
          transition: 'background 0.3s, backdrop-filter 0.3s, border-color 0.3s',
        }}
      >
        <div className="wrap flex items-center justify-between" style={{ height: 64 }}>
          <Logo size={32} isDark={isDark} />

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {labels.map((l, i) => (
              <a key={l} href={links[i]}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
                  color: isDark ? 'rgba(245,245,240,0.6)' : 'rgba(13,40,24,0.6)',
                  textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#A8E63D')}
                onMouseLeave={e => (e.currentTarget.style.color = isDark ? 'rgba(245,245,240,0.6)' : 'rgba(13,40,24,0.6)')}
              >{l}</a>
            ))}
            <button onClick={toggle} aria-label="Tema"
              style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: isDark ? 'rgba(36,80,53,0.5)' : 'rgba(13,40,24,0.07)',
                color: isDark ? '#F5F5F0' : '#0D2818' }}>
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a href="#cierre" className="btn-lime" style={{ padding: '0.625rem 1.375rem', fontSize: 13 }}>
              Solicitar piloto
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggle} aria-label="Tema"
              style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: isDark ? 'rgba(36,80,53,0.5)' : 'rgba(13,40,24,0.07)',
                color: isDark ? '#F5F5F0' : '#0D2818' }}>
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={() => setOpen(o => !o)} aria-label="Menú"
              style={{ width: 40, height: 40, borderRadius: 12, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent', color: isDark ? '#F5F5F0' : '#0D2818' }}>
              <motion.div animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }}>
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ position: 'fixed', inset: 0, zIndex: 40,
              background: isDark ? 'rgba(13,40,24,0.97)' : 'rgba(245,245,240,0.97)',
              backdropFilter: 'blur(24px)', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            {labels.map((l, i) => (
              <motion.a key={l} href={links[i]}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.07, ease: E }}
                onClick={() => setOpen(false)}
                style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 700,
                  color: isDark ? '#F5F5F0' : '#0D2818', textDecoration: 'none',
                  padding: '12px 0', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#A8E63D')}
                onMouseLeave={e => (e.currentTarget.style.color = isDark ? '#F5F5F0' : '#0D2818')}
              >{l}</motion.a>
            ))}
            <motion.a href="#cierre" className="btn-lime"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, ease: E }}
              onClick={() => setOpen(false)}
              style={{ marginTop: 24, fontSize: 16 }}>
              Solicitar piloto
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
