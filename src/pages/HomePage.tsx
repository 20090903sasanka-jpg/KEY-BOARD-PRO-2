import React, { useState } from 'react';
import {
  ArrowRightLeft,
  Check,
  Copy,
  Image as ImageIcon,
  Keyboard,
  Palette,
  Power,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { ActionSheet } from '../components/ActionSheet';
import { VirtualKeyboard } from '../components/VirtualKeyboard';
import { getThemeById } from '../data/themes';
import { AppSettings, PageId, TypingMode } from '../types/keyboard';
import { transliterateSinglishWord } from '../utils/singlish';

interface HomePageProps {
  settings: AppSettings;
  mode: TypingMode;
  onModeChange: (mode: TypingMode) => void;
  previewText: string;
  onPreviewTextChange: (next: string) => void;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  mode,
  onModeChange,
  previewText,
  onPreviewTextChange,
  onUpdateSettings,
  onNavigate,
}) => {
  const [enableSheetOpen, setEnableSheetOpen] = useState(false);
  const [switchSheetOpen, setSwitchSheetOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeTheme = getThemeById(settings.activeThemeId);

  const handleCopy = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in restricted frames
    }
  };

  const handleQuickSample = (word: string) => {
    onModeChange('singlish');
    const converted = transliterateSinglishWord(word);
    onPreviewTextChange(previewText ? `${previewText}${previewText.endsWith(' ') || previewText.endsWith('\n') ? '' : ' '}${converted} ` : `${converted} `);
  };

  const imeOptions: Array<{
    id: AppSettings['activeIme'];
    title: string;
    subtitle: string;
    mode?: TypingMode;
  }> = [
    {
      id: 'keyboard-pro-en',
      title: 'KEYBOARD PRO — English',
      subtitle: 'Full QWERTY layout with number row & emoji',
      mode: 'english',
    },
    {
      id: 'keyboard-pro-sg',
      title: 'KEYBOARD PRO — Singlish',
      subtitle: 'Type English letters to convert into Sinhala',
      mode: 'singlish',
    },
    {
      id: 'keyboard-pro-si',
      title: 'KEYBOARD PRO — සිංහල',
      subtitle: 'Direct Sinhala vowels, consonants & pilli layer',
      mode: 'sinhala',
    },
    {
      id: 'system',
      title: 'System Default Keyboard',
      subtitle: 'Standard device input method',
    },
  ];

  const activeImeLabel =
    settings.activeIme === 'keyboard-pro-en'
      ? 'English'
      : settings.activeIme === 'keyboard-pro-sg'
        ? 'Singlish'
        : settings.activeIme === 'keyboard-pro-si'
          ? 'සිංහල'
          : 'System Default';

  return (
    <div className="space-y-6 lg:space-y-8 animate-page-enter">
      {/* Main Hero Split on Desktop, Vertical Stack on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Controls & Setup */}
        <section className="lg:col-span-5 flex flex-col gap-5">
          <div className="rounded-[26px] p-5 sm:p-6 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12 shadow-[0_14px_40px_rgba(32,12,72,0.08)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.42)]">
            <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
              {settings.keyboardEnabled ? 'Keyboard enabled' : 'Setup required'} · {activeImeLabel}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#120D1E] dark:text-white leading-tight [text-wrap:balance]">
              Smooth Liquid Glass typing for English & Sinhala
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524A68] dark:text-purple-100/72">
              Tap the keys in the live preview to test themes, custom glass backgrounds, haptic sound, and instant Singlish conversion.
            </p>

            {/* Primary Setup Actions */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEnableSheetOpen(true)}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#A855F7] shadow-[0_10px_28px_rgba(124,58,237,0.34)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <Power className="w-4 h-4 shrink-0" />
                <span>{settings.keyboardEnabled ? 'Keyboard Active' : 'Enable Keyboard'}</span>
              </button>

              <button
                type="button"
                onClick={() => setSwitchSheetOpen(true)}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-[#2E1065] dark:text-white bg-purple-950/[0.06] dark:bg-white/[0.1] border border-purple-950/10 dark:border-white/15 hover:bg-purple-950/[0.1] dark:hover:bg-white/[0.15] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <ArrowRightLeft className="w-4 h-4 shrink-0" />
                <span>Switch Keyboard</span>
              </button>
            </div>
          </div>

          {/* Quick Jump Studio Rows */}
          <div className="rounded-[24px] overflow-hidden bg-white/75 dark:bg-white/[0.05] glass-panel border border-purple-950/10 dark:border-white/12 divide-y divide-purple-950/[0.07] dark:divide-white/[0.08]">
            <button
              type="button"
              onClick={() => onNavigate('themes')}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-purple-950/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <Palette className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white truncate">
                    Themes Gallery
                  </p>
                  <p className="text-xs text-[#5E5673] dark:text-purple-100/60 truncate">
                    Active: {activeTheme.name}
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="h-6 w-10 rounded-lg shrink-0 border border-white/25 shadow-sm"
                style={{ background: activeTheme.swatchGradient }}
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('background')}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-purple-950/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white truncate">
                    Custom Background
                  </p>
                  <p className="text-xs text-[#5E5673] dark:text-purple-100/60 truncate">
                    {settings.background.imageName
                      ? `${settings.background.imageName} · Blur ${settings.background.blur}px`
                      : 'Choose from gallery or presets'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-purple-700 dark:text-purple-300 whitespace-nowrap shrink-0">
                Edit
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-purple-950/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white truncate">
                    Typing Preferences
                  </p>
                  <p className="text-xs text-[#5E5673] dark:text-purple-100/60 truncate">
                    {settings.sound ? 'Sound on' : 'Sound muted'} ·{' '}
                    {settings.vibration ? 'Vibration on' : 'Vibration off'} ·{' '}
                    {settings.colorScheme === 'dark' ? 'Dark' : 'Light'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-purple-700 dark:text-purple-300 whitespace-nowrap shrink-0">
                Open
              </span>
            </button>
          </div>
        </section>

        {/* Right: Live Keyboard Preview Workbench */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-[26px] p-4 sm:p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12 shadow-[0_14px_40px_rgba(32,12,72,0.08)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.42)]">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <h2 className="font-display text-base font-bold text-[#150F24] dark:text-white">
                  Live Keyboard Preview
                </h2>
                <p className="text-xs text-[#5E5673] dark:text-purple-100/60">
                  Try Singlish: type &ldquo;kohomada&rdquo; and press Space
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!previewText}
                  aria-label="Copy typed text"
                  className="flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold bg-purple-950/[0.06] dark:bg-white/[0.1] text-[#2A223D] dark:text-purple-100 disabled:opacity-40 hover:bg-purple-950/[0.1] dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-purple-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPreviewTextChange('')}
                  disabled={!previewText}
                  aria-label="Clear typed text"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-950/[0.06] dark:bg-white/[0.1] text-[#2A223D] dark:text-purple-100 disabled:opacity-40 hover:bg-purple-950/[0.1] dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive typing area */}
            <textarea
              value={previewText}
              onChange={(e) => onPreviewTextChange(e.target.value)}
              placeholder="Tap keys below or type here to test KEYBOARD PRO..."
              rows={3}
              aria-label="Keyboard test input field"
              className="w-full resize-none rounded-2xl p-3.5 text-base leading-relaxed bg-[#F4F1FA] dark:bg-[#0B0814] text-[#140F23] dark:text-white placeholder:text-[#786F8E] dark:placeholder:text-purple-200/35 border border-purple-950/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500/45"
              style={{ fontFamily: 'var(--font-sinhala)' }}
            />

            {/* Quick Singlish sample triggers */}
            <div className="mt-3 mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[11px] font-medium text-[#6B6282] dark:text-purple-100/55 whitespace-nowrap shrink-0">
                Insert Singlish:
              </span>
              {['kohomada', 'ayubowan', 'oyata', 'sthuthi', 'suba'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleQuickSample(sample)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-purple-600/10 dark:bg-purple-500/18 text-purple-800 dark:text-purple-200 hover:bg-purple-600/18 dark:hover:bg-purple-500/28 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sample} → {transliterateSinglishWord(sample)}
                </button>
              ))}
            </div>

            {/* Live Keyboard */}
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
            />
          </div>
        </section>
      </div>

      {/* Enable Keyboard Bottom Sheet */}
      <ActionSheet
        open={enableSheetOpen}
        title="Enable KEYBOARD PRO"
        subtitle="Complete the two-step Android input setup preview below."
        onClose={() => setEnableSheetOpen(false)}
      >
        <div className="space-y-3">
          <div className="flex items-start gap-3.5 rounded-2xl p-4 bg-purple-950/[0.04] dark:bg-white/[0.06] border border-purple-950/8 dark:border-white/10">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-600 text-white text-xs font-bold tabular-nums">
              1
            </span>
            <div>
              <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                Turn on in System Languages & Input
              </p>
              <p className="mt-0.5 text-xs text-[#5E5673] dark:text-purple-100/65">
                Toggle KEYBOARD PRO on inside Android On-Screen Keyboard settings.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl p-4 bg-purple-950/[0.04] dark:bg-white/[0.06] border border-purple-950/8 dark:border-white/10">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-600 text-white text-xs font-bold tabular-nums">
              2
            </span>
            <div>
              <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                Select as default keyboard
              </p>
              <p className="mt-0.5 text-xs text-[#5E5673] dark:text-purple-100/65">
                Choose English, Singlish, or Sinhala anytime using the globe key.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onUpdateSettings({ keyboardEnabled: !settings.keyboardEnabled });
              setEnableSheetOpen(false);
            }}
            className="mt-2 flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#6D28D9] to-[#A855F7] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Keyboard className="w-4 h-4" />
            <span>
              {settings.keyboardEnabled ? 'Disable Keyboard Preview' : 'Activate KEYBOARD PRO'}
            </span>
          </button>
        </div>
      </ActionSheet>

      {/* Switch Keyboard Bottom Sheet */}
      <ActionSheet
        open={switchSheetOpen}
        title="Choose Input Method"
        subtitle="Switch active keyboard profile for this preview."
        onClose={() => setSwitchSheetOpen(false)}
      >
        <div className="space-y-2">
          {imeOptions.map((option) => {
            const selected = settings.activeIme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onUpdateSettings({
                    activeIme: option.id,
                    keyboardEnabled: option.id !== 'system' ? true : settings.keyboardEnabled,
                  });
                  if (option.mode) {
                    onModeChange(option.mode);
                  }
                  setSwitchSheetOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl p-4 text-left transition-all cursor-pointer border ${
                  selected
                    ? 'bg-purple-600/12 dark:bg-purple-500/20 border-purple-600/40 dark:border-purple-400/50'
                    : 'bg-purple-950/[0.03] dark:bg-white/[0.04] border-transparent hover:bg-purple-950/[0.06] dark:hover:bg-white/[0.08]'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                    {option.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5E5673] dark:text-purple-100/65">
                    {option.subtitle}
                  </p>
                </div>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    selected
                      ? 'border-purple-600 bg-purple-600 text-white'
                      : 'border-purple-950/25 dark:border-white/30'
                  }`}
                >
                  {selected && <Check className="w-3 h-3" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
      </ActionSheet>
    </div>
  );
};
