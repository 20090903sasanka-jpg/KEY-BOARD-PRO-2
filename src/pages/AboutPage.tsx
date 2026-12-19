import React from 'react';
import { Globe, Layers, Play, RotateCcw, Sliders, Volume2 } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface AboutPageProps {
  onReplaySplash: () => void;
  onResetAll: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Globe,
    title: 'English, Sinhala & Singlish',
    description: 'Type English directly, use the Sinhala character layout, or convert Singlish words like "kohomada" to "කොහොමද" live.',
  },
  {
    icon: Layers,
    title: 'Liquid Glass Themes',
    description: 'Twelve tuned colour styles spanning Glass, Purple, Dark, White, Neon, and Gradient palettes.',
  },
  {
    icon: Sliders,
    title: 'Custom Backgrounds & Sizing',
    description: 'Pick photos from your gallery, tune blur and opacity sliders, and scale key and font sizes freely.',
  },
  {
    icon: Volume2,
    title: 'Sound & Vibration Feedback',
    description: 'Responsive acoustic key clicks, tactile vibration support, and crisp key press popup previews.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onReplaySplash,
  onResetAll,
}) => {
  return (
    <div className="space-y-6 animate-page-enter max-w-4xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#120D1E] dark:text-white">
          About
        </h1>
        <p className="mt-1 text-sm text-[#564E6B] dark:text-purple-100/68">
          Application details and creator credit.
        </p>
      </div>

      {/* Hero Branding Card */}
      <div className="relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white shadow-[0_22px_50px_rgba(46,16,101,0.34)] splash-gradient border border-white/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-fuchsia-400/25 blur-3xl"
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] bg-white/12 border border-white/25 glass-panel p-2">
            <BrandLogo size={64} />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              KEYBOARD PRO
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-purple-100 tracking-wide">
              Create By SINGHA
            </p>
            <p className="mt-1 text-xs text-purple-100/75 tabular-nums">
              Version 1.0.0 · Liquid Glass Edition
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold bg-white text-[#3B0764] hover:bg-purple-50 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Replay Splash Screen</span>
          </button>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold bg-white/14 text-white border border-white/25 hover:bg-white/22 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Preferences</span>
          </button>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-[22px] p-5 bg-white/75 dark:bg-white/[0.05] glass-panel border border-purple-950/10 dark:border-white/12"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/12 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 mb-3.5">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#150F24] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#59516E] dark:text-purple-100/68">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Footer credit line */}
      <div className="pt-2 border-t border-purple-950/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#645C7A] dark:text-purple-100/55">
        <span>KEYBOARD PRO · Version 1.0.0</span>
        <span className="font-semibold tracking-wider text-purple-700 dark:text-purple-300">
          Create By SINGHA
        </span>
      </div>
    </div>
  );
};
