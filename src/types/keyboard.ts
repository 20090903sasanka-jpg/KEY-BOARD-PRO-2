export type PageId = 'home' | 'themes' | 'background' | 'settings' | 'about';

export type TypingMode = 'english' | 'singlish' | 'sinhala';

export type ThemeCategory = 'All' | 'Glass' | 'Purple' | 'Dark' | 'White' | 'Neon' | 'Gradient';

export interface KeyboardTheme {
  id: string;
  name: string;
  category: Exclude<ThemeCategory, 'All'>;
  description: string;
  isDarkKeys: boolean;
  boardBackground: string;
  boardBorder: string;
  keyBg: string;
  keyText: string;
  keyBorder: string;
  keyShadow: string;
  specialKeyBg: string;
  specialKeyText: string;
  accentKeyBg: string;
  accentKeyText: string;
  toolbarText: string;
  toolbarDivider: string;
  popupBg: string;
  popupText: string;
  swatchGradient: string;
}

export interface WallpaperPreset {
  id: string;
  name: string;
  caption: string;
  src: string;
  tone: 'dark' | 'light';
}

export interface BackgroundSettings {
  imageSrc: string | null;
  imageName: string | null;
  blur: number; // 0 to 24 px
  opacity: number; // 15 to 100 %
  dim: number; // 0 to 70 % overlay scrim
}

export interface AppSettings {
  colorScheme: 'dark' | 'light';
  vibration: boolean;
  sound: boolean;
  keySize: number; // 0.85 to 1.25 scale
  fontSize: number; // 13 to 22 px
  showNumberRow: boolean;
  keyPopup: boolean;
  defaultMode: TypingMode;
  activeThemeId: string;
  keyboardEnabled: boolean;
  activeIme: 'keyboard-pro-en' | 'keyboard-pro-si' | 'keyboard-pro-sg' | 'system';
  background: BackgroundSettings;
}
