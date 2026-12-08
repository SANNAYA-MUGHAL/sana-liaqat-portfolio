'use client';

import React from 'react';
import { useTheme, type ThemeId } from './ThemeProvider';

const THEMES: { id: ThemeId; label: string; dotColor: string }[] = [
  { id: 'sapphire', label: 'Sapphire', dotColor: '#1D4ED8' },
  { id: 'emerald', label: 'Emerald Green', dotColor: '#047857' },
  { id: 'navy', label: 'Ocean Navy', dotColor: '#0F172A' },
];

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-ui)]"
    >
      {THEMES.map((item) => {
        const active = theme === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setTheme(item.id)}
            aria-pressed={active}
            title={`Switch to ${item.label} theme`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
              active
                ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full border border-white/60 flex-shrink-0"
              style={{ backgroundColor: item.dotColor }}
              aria-hidden="true"
            />
            <span className="hidden xl:inline">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
