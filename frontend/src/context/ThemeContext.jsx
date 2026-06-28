import React, { createContext, useContext, useEffect, useState } from 'react';

export const themes = {
  dark: {
    name: 'dark',
    bg: '#05020d',
    bgAlt: '#0c0420',
    surface: 'rgba(20,8,40,0.55)',
    surfaceBorder: 'rgba(170,100,255,0.25)',
    text: '#e9defc',
    textMuted: '#9d8fc4',
    primary: '#a855f7',       // violet
    primaryGlow: '#c084fc',
    accent: '#22d3ee',         // cyan
    accentAlt: '#3b82f6',      // blue
    danger: '#f43f5e',
    success: '#10b981',
    gradient: 'linear-gradient(135deg,#a855f7 0%,#3b82f6 50%,#22d3ee 100%)',
    gradientSoft: 'linear-gradient(135deg,rgba(168,85,247,0.18),rgba(34,211,238,0.12))',
    shadowGlow: '0 0 28px rgba(168,85,247,0.45)',
  },
  light: {
    name: 'light',
    bg: '#f5f3ff',
    bgAlt: '#ede9fe',
    surface: 'rgba(255,255,255,0.7)',
    surfaceBorder: 'rgba(124,58,237,0.25)',
    text: '#1a0a2e',
    textMuted: '#5b4b7d',
    primary: '#7c3aed',
    primaryGlow: '#a855f7',
    accent: '#0891b2',
    accentAlt: '#2563eb',
    danger: '#dc2626',
    success: '#059669',
    gradient: 'linear-gradient(135deg,#7c3aed 0%,#2563eb 50%,#0891b2 100%)',
    gradientSoft: 'linear-gradient(135deg,rgba(124,58,237,0.12),rgba(8,145,178,0.08))',
    shadowGlow: '0 0 24px rgba(124,58,237,0.35)',
  },
};

const ThemeCtx = createContext({ theme: themes.dark, toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'dark');
  useEffect(() => { localStorage.setItem('theme', mode); }, [mode]);
  const theme = themes[mode];
  return (
    <ThemeCtx.Provider value={{ theme, mode, toggle: () => setMode(m => m === 'dark' ? 'light' : 'dark') }}>
      {/* styled-components ThemeProvider re-export */}
      <SCWrap theme={theme}>{children}</SCWrap>
    </ThemeCtx.Provider>
  );
}

import { ThemeProvider as SCWrap } from 'styled-components';
