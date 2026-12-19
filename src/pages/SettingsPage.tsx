import React from 'react';
import {
  ChevronRight,
  Hash,
  MessageSquare,
  Moon,
  Sun,
  Vibrate,
  Volume2,
} from 'lucide-react';
import { VirtualKeyboard } from '../components/VirtualKeyboard';
import { getThemeById } from '../data/themes';
import { AppSettings, PageId, TypingMode } from '../types/keyboard';
import { playKeyFeedback } from '../utils/feedback';

interface SettingsPageProps {
  settings: AppSettings;
  mode: TypingMode;
  onModeChange: (mode: TypingMode) => void;
  previewText: string;
  onPreviewTextChange: (next: string) => void;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onNavigate: (page: PageId) => void;
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
      checked
        ? 'bg-gradient-to-r from-[#6D28D9] to-[#A855F7]'
        : 'bg-purple-950/15 dark:bg-white/15'
    }`}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  mode,
  onModeChange,
  previewText,
  onPreviewTextChange,
  onUpdateSettings,
  onNavigate,
}) => {
  const activeTheme = getThemeById(settings.activeThemeId);

  return (
    <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#120D1E] dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#564E6B] dark:text-purple-100/68">
          Customize appearance, feedback, key dimensions, and default typing mode.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-6 space-y-5">
          {/* Appearance & Feedback */}
          <div className="rounded-[24px] overflow-hidden bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12 divide-y divide-purple-950/[0.07] dark:divide-white/[0.08]">
            <div className="flex items-center justify-between gap-4 px-5 py-4 min-h-[64px]">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  {settings.colorScheme === 'dark' ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                    {settings.colorScheme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </p>
                  <p className="text-xs text-[#645C7A] dark:text-purple-100/60">
                    Switch between obsidian dark and frosted white UI
                  </p>
                </div>
              </div>
              <ToggleSwitch
                label="Toggle dark mode"
                checked={settings.colorScheme === 'dark'}
                onChange={(isDark) => onUpdateSettings({ colorScheme: isDark ? 'dark' : 'light' })}
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 min-h-[64px]">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <Vibrate className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                    Vibration
                  </p>
                  <p className="text-xs text-[#645C7A] dark:text-purple-100/60">
                    Tactile feedback when pressing keys
                  </p>
                </div>
              </div>
              <ToggleSwitch
                label="Toggle vibration"
                checked={settings.vibration}
                onChange={(vibration) => {
                  onUpdateSettings({ vibration });
                  if (vibration) playKeyFeedback('action', { sound: false, vibration: true });
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 min-h-[64px]">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                    Key Press Sound
                  </p>
                  <p className="text-xs text-[#645C7A] dark:text-purple-100/60">
                    Crisp acoustic click on every tap
                  </p>
                </div>
              </div>
              <ToggleSwitch
                label="Toggle sound"
                checked={settings.sound}
                onChange={(sound) => {
                  onUpdateSettings({ sound });
                  if (sound) playKeyFeedback('char', { sound: true, vibration: false });
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 min-h-[64px]">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <Hash className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                    Number Row
                  </p>
                  <p className="text-xs text-[#645C7A] dark:text-purple-100/60">
                    Show 0–9 keys permanently above letters
                  </p>
                </div>
              </div>
              <ToggleSwitch
                label="Toggle number row"
                checked={settings.showNumberRow}
                onChange={(showNumberRow) => onUpdateSettings({ showNumberRow })}
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 min-h-[64px]">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                    Key Press Popup
                  </p>
                  <p className="text-xs text-[#645C7A] dark:text-purple-100/60">
                    Display floating character bubble above tapped key
                  </p>
                </div>
              </div>
              <ToggleSwitch
                label="Toggle key popup"
                checked={settings.keyPopup}
                onChange={(keyPopup) => onUpdateSettings({ keyPopup })}
              />
            </div>
          </div>

          {/* Sliders: Key Size & Font Size */}
          <div className="rounded-[24px] p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="key-size-slider"
                  className="text-sm font-semibold text-[#150F24] dark:text-white"
                >
                  Key Size
                </label>
                <span className="text-xs font-semibold tabular-nums text-purple-700 dark:text-purple-300">
                  {Math.round(settings.keySize * 100)}%
                </span>
              </div>
              <input
                id="key-size-slider"
                type="range"
                min={0.85}
                max={1.25}
                step={0.05}
                value={settings.keySize}
                onChange={(e) => onUpdateSettings({ keySize: Number(e.target.value) })}
                className="glass-slider w-full bg-purple-950/15 dark:bg-white/15"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#6E6585] dark:text-purple-100/50">
                <span>Compact</span>
                <span>Standard</span>
                <span>Large</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="font-size-slider"
                  className="text-sm font-semibold text-[#150F24] dark:text-white"
                >
                  Font Size
                </label>
                <span className="text-xs font-semibold tabular-nums text-purple-700 dark:text-purple-300">
                  {settings.fontSize}px
                </span>
              </div>
              <input
                id="font-size-slider"
                type="range"
                min={13}
                max={22}
                step={1}
                value={settings.fontSize}
                onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
                className="glass-slider w-full bg-purple-950/15 dark:bg-white/15"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#6E6585] dark:text-purple-100/50">
                <span>Small</span>
                <span>Balanced</span>
                <span>Bold</span>
              </div>
            </div>

            {/* Default Mode */}
            <div>
              <p className="text-sm font-semibold text-[#150F24] dark:text-white mb-2.5">
                Default Typing Mode
              </p>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-purple-950/[0.06] dark:bg-white/[0.07]">
                {(
                  [
                    { id: 'english', label: 'English' },
                    { id: 'singlish', label: 'Singlish' },
                    { id: 'sinhala', label: 'සිංහල' },
                  ] as Array<{ id: TypingMode; label: string }>
                ).map((item) => {
                  const active = settings.defaultMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onUpdateSettings({ defaultMode: item.id });
                        onModeChange(item.id);
                      }}
                      className={`min-h-[40px] rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-gradient-to-r from-[#6D28D9] to-[#9333EA] text-white shadow-sm'
                          : 'text-[#4B435E] dark:text-purple-100/72 hover:text-[#120D1E] dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Creator credit link row */}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="flex w-full items-center justify-between gap-4 rounded-[22px] px-5 py-4 bg-white/75 dark:bg-white/[0.05] glass-panel border border-purple-950/10 dark:border-white/12 hover:border-purple-500/40 transition-colors cursor-pointer text-left"
          >
            <div>
              <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                About KEYBOARD PRO
              </p>
              <p className="text-xs text-purple-700 dark:text-purple-300 font-medium">
                Create By SINGHA · Version 1.0.0
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#645C7A] dark:text-purple-200/70 shrink-0" />
          </button>
        </div>

        {/* Right: Live Sizing Preview */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 rounded-[26px] p-4 sm:p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-base font-bold text-[#150F24] dark:text-white">
              Live Size & Feel Preview
            </h2>
            <span className="text-xs tabular-nums text-[#645C7A] dark:text-purple-100/60">
              {Math.round(settings.keySize * 100)}% · {settings.fontSize}px
            </span>
          </div>

          <VirtualKeyboard
            theme={activeTheme}
            background={settings.background}
            mode={mode}
            onModeChange={onModeChange}
            keySize={settings.keySize}
            fontSize={settings.fontSize}
            showNumberRow={settings.showNumberRow}
            keyPopup={settings.keyPopup}
            sound={settings.sound}
            vibration={settings.vibration}
            value={previewText}
            onChange={onPreviewTextChange}
            compact
          />

          <p className="mt-3 text-xs text-[#645C7A] dark:text-purple-100/58">
            Changes are saved automatically on this device and applied live across every screen.
          </p>
        </div>
      </div>
    </div>
  );
};
