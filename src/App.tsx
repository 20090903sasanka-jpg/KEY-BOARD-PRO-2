import { useEffect, useState } from 'react';
import {
  Home,
  Image as ImageIcon,
  Info,
  Palette,
  Settings,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { SplashScreen } from './components/SplashScreen';
import { DEFAULT_THEME_ID } from './data/themes';
import { AboutPage } from './pages/AboutPage';
import { BackgroundPage } from './pages/BackgroundPage';
import { HomePage } from './pages/HomePage';
import { SettingsPage } from './pages/SettingsPage';
import { ThemesPage } from './pages/ThemesPage';
import { AppSettings, BackgroundSettings, PageId, TypingMode } from './types/keyboard';

const STORAGE_KEY = 'keyboard_pro_settings_v1';

const DEFAULT_SETTINGS: AppSettings = {
  colorScheme: 'dark',
  vibration: true,
  sound: true,
  keySize: 1.0,
  fontSize: 16,
  showNumberRow: true,
  keyPopup: true,
  defaultMode: 'singlish',
  activeThemeId: DEFAULT_THEME_ID,
  keyboardEnabled: true,
  activeIme: 'keyboard-pro-sg',
  background: {
    imageSrc: null,
    imageName: null,
    blur: 6,
    opacity: 85,
    dim: 28,
  },
};

function loadInitialSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      background: {
        ...DEFAULT_SETTINGS.background,
        ...(parsed.background ?? {}),
      },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const NAV_ITEMS: Array<{ id: PageId; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'themes', label: 'Themes', icon: Palette },
  { id: 'background', label: 'Background', icon: ImageIcon },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'about', label: 'About', icon: Info },
];

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(loadInitialSettings);
  const [showSplash, setShowSplash] = useState(true);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [typingMode, setTypingMode] = useState<TypingMode>(settings.defaultMode);
  const [previewText, setPreviewText] = useState('කොහොමද! Welcome to KEYBOARD PRO.');

  // Sync Tailwind v4 class-based dark mode
  useEffect(() => {
    const root = document.documentElement;
    if (settings.colorScheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.colorScheme]);

  // Persist user preferences in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Handle storage quota limits gracefully (e.g., very large custom images)
    }
  }, [settings]);

  const updateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const updateBackground = (partial: Partial<BackgroundSettings>) => {
    setSettings((prev) => ({
      ...prev,
      background: { ...prev.background, ...partial },
    }));
  };

  const handleResetAll = () => {
    setSettings(DEFAULT_SETTINGS);
    setTypingMode(DEFAULT_SETTINGS.defaultMode);
    setPreviewText('කොහොමද! Welcome to KEYBOARD PRO.');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F6F4FA] dark:bg-[#08060E] text-[#120D1E] dark:text-[#F6F3FC] transition-colors duration-200">
      {/* Ambient Liquid Glass gradient washes */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-purple-400/20 dark:bg-purple-700/24 blur-[120px]" />
        <div className="absolute top-1/3 -right-28 h-[380px] w-[380px] rounded-full bg-fuchsia-300/18 dark:bg-fuchsia-700/16 blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 h-[360px] w-[360px] rounded-full bg-indigo-300/18 dark:bg-indigo-800/20 blur-[120px]" />
      </div>

      {/* Loading / Splash Screen */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Sticky Top Header (clean 3-zone desktop bar, compact mobile bar) */}
      <header className="sticky top-0 z-30 h-14 border-b border-purple-950/[0.08] dark:border-white/[0.08] bg-white/75 dark:bg-[#0B0814]/75 glass-panel">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg"
          >
            <BrandLogo size={30} />
            <span className="font-display text-base sm:text-lg font-extrabold tracking-[0.04em] text-[#140F23] dark:text-white">
              KEYBOARD PRO
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_ITEMS.filter((item) => item.id !== 'themes').map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-purple-700 dark:text-purple-300 font-semibold'
                      : 'text-[#554D6A] dark:text-purple-100/70 hover:text-[#140F23] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#A855F7]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action */}
          <button
            type="button"
            onClick={() => handleNavigate('themes')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#6D28D9] to-[#A855F7] shadow-[0_6px_18px_rgba(124,58,237,0.28)] hover:brightness-110 active:scale-[0.97] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'themes' ? 'ring-2 ring-purple-300/70' : ''
            }`}
          >
            Themes
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-24 md:pb-12">
        {activePage === 'home' && (
          <HomePage
            settings={settings}
            mode={typingMode}
            onModeChange={setTypingMode}
            previewText={previewText}
            onPreviewTextChange={setPreviewText}
            onUpdateSettings={updateSettings}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'themes' && (
          <ThemesPage
            settings={settings}
            mode={typingMode}
            onModeChange={setTypingMode}
            previewText={previewText}
            onPreviewTextChange={setPreviewText}
            onSelectTheme={(activeThemeId) => updateSettings({ activeThemeId })}
          />
        )}

        {activePage === 'background' && (
          <BackgroundPage
            settings={settings}
            mode={typingMode}
            onModeChange={setTypingMode}
            previewText={previewText}
            onPreviewTextChange={setPreviewText}
            onUpdateBackground={updateBackground}
          />
        )}

        {activePage === 'settings' && (
          <SettingsPage
            settings={settings}
            mode={typingMode}
            onModeChange={setTypingMode}
            previewText={previewText}
            onPreviewTextChange={setPreviewText}
            onUpdateSettings={updateSettings}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onReplaySplash={() => setShowSplash(true)}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-purple-950/[0.08] dark:border-white/[0.1] bg-white/88 dark:bg-[#0D0917]/88 glass-panel pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-purple-700 dark:text-purple-300'
                    : 'text-[#685F7E] dark:text-purple-100/58'
                }`}
              >
                <Icon className="w-[21px] h-[21px]" strokeWidth={active ? 2.4 : 1.9} />
                <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
