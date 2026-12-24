import { useEffect, useRef, useState } from 'react';
import './ThemeControls.css';

const SCHEMES = [
  { id: 'forest', label: 'Forest', swatch: '#2D5016' },
  { id: 'teal', label: 'Iconis Teal', swatch: '#0b7c80' },
  { id: 'ocean', label: 'Ocean', swatch: '#1f4570' },
  { id: 'plum', label: 'Plum', swatch: '#6B2D5B' },
];

export default function ThemeControls({ mode, scheme, setMode, setScheme, overHero }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const next = mode === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current.contains(e.target))) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <div ref={ref} className={`theme ${overHero ? 'theme--over-hero' : ''}`}>
      <button className="theme__btn" onClick={() => setMode(next)} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {mode === 'dark' ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
          )}
        </svg>
      </button>

      <button className="theme__btn" onClick={() => setOpen(!open)} aria-label="Choose color scheme" aria-expanded={open} title="Color scheme">
        <span className="theme__dot" style={{ background: SCHEMES.find((s) => s.id === scheme)?.swatch }} />
      </button>

      {open && (
        <div className="theme__menu">
          {SCHEMES.map((s) => (
            <button
              key={s.id}
              className="theme__option"
              aria-pressed={s.id === scheme}
              onClick={() => {
                setScheme(s.id);
                setOpen(false);
              }}
            >
              <span className="theme__dot" style={{ background: s.swatch }} />
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
