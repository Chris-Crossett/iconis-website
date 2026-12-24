import { useEffect, useState } from 'react';

const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    // Storage can be blocked; the choice then lasts for this visit only
  }
};

// index.html sets the starting values on <html> before React loads
export default function useTheme() {
  const root = document.documentElement;
  const [mode, setModeState] = useState(root.dataset.theme || 'light');
  const [scheme, setSchemeState] = useState(root.dataset.scheme || 'forest');

  // Follow the device setting until the visitor picks a mode
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = (e) => {
      let saved;
      try {
        saved = localStorage.getItem('iconis-mode');
      } catch (err) {}
      if (saved) return;
      root.dataset.theme = e.matches ? 'dark' : 'light';
      setModeState(root.dataset.theme);
    };
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, [root]);

  const setMode = (value) => {
    root.dataset.theme = value;
    save('iconis-mode', value);
    setModeState(value);
  };

  const setScheme = (value) => {
    root.dataset.scheme = value;
    save('iconis-scheme', value);
    setSchemeState(value);
  };

  return { mode, scheme, setMode, setScheme };
}
