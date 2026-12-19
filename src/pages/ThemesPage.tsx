import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { VirtualKeyboard } from '../components/VirtualKeyboard';
import { getThemeById, KEYBOARD_THEMES } from '../data/themes';
import { AppSettings, ThemeCategory, TypingMode } from '../types/keyboard';

interface ThemesPageProps {
  settings: AppSettings;
  mode: TypingMode;
  onModeChange: (mode: TypingMode) => void;
  previewText: string;
  onPreviewTextChange: (next: string) => void;
  onSelectTheme: (themeId: string) => void;
}

const CATEGORIES: ThemeCategory[] = [
  'All',
  'Glass',
  'Purple',
  'Dark',
  'White',
  'Neon',
  'Gradient',
];

export const ThemesPage: React.FC<ThemesPageProps> = ({
  settings,
  mode,
  onModeChange,
  previewText,
  onPreviewTextChange,
  onSelectTheme,
}) => {
  const [filter, setFilter] = useState<ThemeCategory>('All');
  const activeTheme = getThemeById(settings.activeThemeId);

  const filteredThemes =
    filter === 'All'
      ? KEYBOARD_THEMES
      : KEYBOARD_THEMES.filter((t) => t.category === filter);

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#120D1E] dark:text-white">
            Keyboard Themes
          </h1>
          <p className="mt-1 text-sm text-[#564E6B] dark:text-purple-100/68">
            Tap any theme to apply it immediately across your live keyboard.
          </p>
        </div>

        {/* Interactive category segmented filter */}
        <div className="flex items-center gap-1 p-1 rounded-2xl bg-purple-950/[0.06] dark:bg-white/[0.07] border border-purple-950/8 dark:border-white/10 overflow-x-auto no-scrollbar max-w-full">
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#6D28D9] to-[#9333EA] text-white shadow-sm'
                    : 'text-[#4B435E] dark:text-purple-100/72 hover:text-[#120D1E] dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview Panel */}
      <div className="rounded-[26px] p-4 sm:p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
              Active Theme · {activeTheme.category}
            </p>
            <h2 className="font-display text-lg font-bold text-[#150F24] dark:text-white">
              {activeTheme.name}
            </h2>
          </div>
          <span className="text-xs text-[#6B6282] dark:text-purple-100/55">
            {filteredThemes.length} themes
          </span>
        </div>

        <VirtualKeyboard
          theme={activeTheme}
          background={settings.background}
          mode={mode}
          onModeChange={onModeChange}
          keySize={settings.keySize}
          fontSize={settings.fontSize}
          showNumberRow={false}
          keyPopup={settings.keyPopup}
          sound={settings.sound}
          vibration={settings.vibration}
          value={previewText}
          onChange={onPreviewTextChange}
          compact
        />
      </div>

      {/* Themes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredThemes.map((theme) => {
          const isSelected = theme.id === settings.activeThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              className={`group flex flex-col text-left rounded-[22px] p-3.5 transition-all duration-150 cursor-pointer border glass-panel ${
                isSelected
                  ? 'bg-purple-600/[0.08] dark:bg-purple-500/[0.15] border-purple-600 dark:border-purple-400 shadow-[0_12px_32px_rgba(124,58,237,0.2)]'
                  : 'bg-white/75 dark:bg-white/[0.05] border-purple-950/10 dark:border-white/10 hover:border-purple-500/45 dark:hover:border-purple-400/45'
              }`}
            >
              {/* Miniature Keyboard Preview Swatch */}
              <div
                className="relative w-full rounded-2xl p-3 overflow-hidden"
                style={{
                  background: theme.boardBackground,
                  border: `1px solid ${theme.boardBorder}`,
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="grid grid-cols-7 gap-1">
                    {['Q', 'W', 'E', 'R', 'T', 'Y', 'U'].map((k) => (
                      <div
                        key={k}
                        className="flex h-6 items-center justify-center rounded-md text-[10px] font-semibold"
                        style={{
                          background: theme.keyBg,
                          color: theme.keyText,
                          border: `1px solid ${theme.keyBorder}`,
                        }}
                      >
                        {k}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-6 gap-1 px-2">
                    {['A', 'S', 'D', 'F', 'G', 'H'].map((k) => (
                      <div
                        key={k}
                        className="flex h-6 items-center justify-center rounded-md text-[10px] font-semibold"
                        style={{
                          background: theme.keyBg,
                          color: theme.keyText,
                          border: `1px solid ${theme.keyBorder}`,
                        }}
                      >
                        {k}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <div
                      className="h-5 w-8 rounded-md"
                      style={{ background: theme.specialKeyBg }}
                    />
                    <div
                      className="h-5 flex-1 rounded-md"
                      style={{
                        background: theme.keyBg,
                        border: `1px solid ${theme.keyBorder}`,
                      }}
                    />
                    <div
                      className="h-5 w-10 rounded-md"
                      style={{ background: theme.accentKeyBg }}
                    />
                  </div>
                </div>
              </div>

              {/* Unboxed Metadata */}
              <div className="mt-3.5 flex items-start justify-between gap-3 px-1">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#140F23] dark:text-white truncate">
                    {theme.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#645C7A] dark:text-purple-100/60">
                    {theme.category} · {theme.isDarkKeys ? 'Dark keys' : 'Light keys'}
                  </p>
                </div>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isSelected
                      ? 'bg-purple-600 text-white'
                      : 'bg-purple-950/[0.06] dark:bg-white/10 text-transparent group-hover:text-purple-500'
                  }`}
                >
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
