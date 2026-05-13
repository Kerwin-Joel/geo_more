import { Heart } from 'lucide-react';
import Logo from './ui/Logo';

export default function Footer({ isDark }: { isDark: boolean }) {
  const muted = isDark ? 'rgba(245,245,240,0.25)' : 'rgba(13,40,24,0.3)';
  return (
    <footer style={{ padding: '28px 0', borderTop: isDark ? '1px solid rgba(168,230,61,0.06)' : '1px solid rgba(13,40,24,0.07)',
      background: isDark ? '#0D2818' : '#F5F5F0' }}>
      <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center',
        justifyContent: 'space-between', gap: 16 }}>
        <Logo size={28} isDark={isDark} />

        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: muted,
          display: 'flex', alignItems: 'center', gap: 5 }}>
          © 2026 GUÁMORE ECOTECH · Hecho con
          <Heart size={11} color="#A8E63D" fill="#A8E63D" />
          para la inclusión
        </p>

        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacidad', 'Términos', 'Contacto'].map(l => (
            <a key={l} href="#"
              style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: muted,
                textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#A8E63D')}
              onMouseLeave={e => (e.currentTarget.style.color = muted)}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
