import React, { useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, Upload } from 'lucide-react';
import { VirtualKeyboard } from '../components/VirtualKeyboard';
import { getThemeById, WALLPAPER_PRESETS } from '../data/themes';
import { AppSettings, BackgroundSettings, TypingMode } from '../types/keyboard';

interface BackgroundPageProps {
  settings: AppSettings;
  mode: TypingMode;
  onModeChange: (mode: TypingMode) => void;
  previewText: string;
  onPreviewTextChange: (next: string) => void;
  onUpdateBackground: (partial: Partial<BackgroundSettings>) => void;
}

export const BackgroundPage: React.FC<BackgroundPageProps> = ({
  settings,
  mode,
  onModeChange,
  previewText,
  onPreviewTextChange,
  onUpdateBackground,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const activeTheme = getThemeById(settings.activeThemeId);
  const { background } = settings;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setUploadError('Image must be under 6 MB.');
      return;
    }
    setUploadError(null);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateBackground({
          imageSrc: reader.result,
          imageName: file.name.replace(/\.[^/.]+$/, ''),
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleReset = () => {
    onUpdateBackground({
      imageSrc: null,
      imageName: null,
      blur: 4,
      opacity: 85,
      dim: 25,
    });
  };

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#120D1E] dark:text-white">
            Keyboard Background
          </h1>
          <p className="mt-1 text-sm text-[#564E6B] dark:text-purple-100/68">
            Choose a photo from your gallery or pick a glass wallpaper, then tune blur and opacity.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold bg-purple-950/[0.06] dark:bg-white/10 text-[#2E1065] dark:text-purple-100 hover:bg-purple-950/[0.1] dark:hover:bg-white/16 transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Remove Background</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Upload + Sliders */}
        <div className="lg:col-span-5 space-y-5">
          {/* Gallery Upload Card */}
          <div className="rounded-[24px] p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-purple-500/35 dark:border-purple-400/35 bg-purple-600/[0.04] dark:bg-purple-500/[0.08] px-4 py-7 text-center hover:border-purple-500/65 hover:bg-purple-600/[0.08] transition-all cursor-pointer"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6D28D9] to-[#A855F7] text-white shadow-lg shadow-purple-700/25">
                {background.imageSrc ? <ImagePlus className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#150F24] dark:text-white">
                  Upload from Gallery
                </p>
                <p className="mt-0.5 text-xs text-[#645C7A] dark:text-purple-100/60">
                  JPG, PNG, or WebP · Up to 6 MB
                </p>
              </div>
            </button>
            {uploadError && (
              <p className="mt-2.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                {uploadError}
              </p>
            )}
          </div>

          {/* Blur / Opacity / Dim Controls */}
          <div className="rounded-[24px] p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="bg-blur-slider"
                  className="text-sm font-semibold text-[#150F24] dark:text-white"
                >
                  Blur
                </label>
                <span className="text-xs font-semibold tabular-nums text-purple-700 dark:text-purple-300">
                  {background.blur}px
                </span>
              </div>
              <input
                id="bg-blur-slider"
                type="range"
                min={0}
                max={24}
                step={1}
                value={background.blur}
                onChange={(e) => onUpdateBackground({ blur: Number(e.target.value) })}
                className="glass-slider w-full bg-purple-950/15 dark:bg-white/15"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="bg-opacity-slider"
                  className="text-sm font-semibold text-[#150F24] dark:text-white"
                >
                  Image Opacity
                </label>
                <span className="text-xs font-semibold tabular-nums text-purple-700 dark:text-purple-300">
                  {background.opacity}%
                </span>
              </div>
              <input
                id="bg-opacity-slider"
                type="range"
                min={15}
                max={100}
                step={1}
                value={background.opacity}
                onChange={(e) => onUpdateBackground({ opacity: Number(e.target.value) })}
                className="glass-slider w-full bg-purple-950/15 dark:bg-white/15"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="bg-dim-slider"
                  className="text-sm font-semibold text-[#150F24] dark:text-white"
                >
                  Contrast Overlay
                </label>
                <span className="text-xs font-semibold tabular-nums text-purple-700 dark:text-purple-300">
                  {background.dim}%
                </span>
              </div>
              <input
                id="bg-dim-slider"
                type="range"
                min={0}
                max={70}
                step={1}
                value={background.dim}
                onChange={(e) => onUpdateBackground({ dim: Number(e.target.value) })}
                className="glass-slider w-full bg-purple-950/15 dark:bg-white/15"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Preview + Presets */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-[26px] p-4 sm:p-5 bg-white/75 dark:bg-white/[0.06] glass-panel border border-purple-950/10 dark:border-white/12">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-base font-bold text-[#150F24] dark:text-white">
                Live Preview
              </h2>
              <span className="text-xs text-[#645C7A] dark:text-purple-100/60 truncate max-w-[180px]">
                {background.imageName ?? 'Theme default'}
              </span>
            </div>

            <VirtualKeyboard
              theme={activeTheme}
              background={background}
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
          </div>

          {/* Preset Wallpapers */}
          <div>
            <h3 className="font-display text-base font-bold text-[#150F24] dark:text-white mb-3">
              Built-in Wallpapers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {WALLPAPER_PRESETS.map((preset) => {
                const selected = background.imageSrc === preset.src;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      onUpdateBackground({
                        imageSrc: preset.src,
                        imageName: preset.name,
                      })
                    }
                    className={`group relative aspect-[16/10] w-full overflow-hidden rounded-2xl text-left transition-all cursor-pointer border-2 ${
                      selected
                        ? 'border-purple-600 dark:border-purple-400 shadow-[0_10px_28px_rgba(124,58,237,0.3)]'
                        : 'border-transparent hover:border-purple-500/50'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#09070F]" />
                    <img
                      src={preset.src}
                      alt={preset.name}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">
                          {preset.name}
                        </p>
                        <p className="text-[11px] text-white/75 truncate">
                          {preset.caption}
                        </p>
                      </div>
                      {selected && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-500 text-white">
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
