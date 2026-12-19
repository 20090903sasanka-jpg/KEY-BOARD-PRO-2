import React, { useEffect } from 'react';
import { BrandLogo } from './BrandLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onFinish();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      onClick={onFinish}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onFinish();
      }}
      aria-label="Skip loading screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden splash-gradient text-white cursor-pointer select-none px-6 py-12"
    >
      {/* Atmospheric liquid glass orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-80 w-80 rounded-full bg-purple-400/35 blur-[90px] blob-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-fuchsia-500/25 blur-[100px] blob-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-indigo-500/35 blur-[85px] blob-a"
      />

      {/* Top spacer */}
      <div className="h-6" />

      {/* Center hero emblem */}
      <div className="relative flex flex-col items-center text-center animate-logo-reveal">
        <div className="relative mb-6 flex items-center justify-center rounded-[28px] p-3 bg-white/10 border border-white/25 glass-panel shadow-[0_24px_60px_rgba(12,4,30,0.55)]">
          <BrandLogo size={88} />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[0.06em] text-white drop-shadow-[0_4px_24px_rgba(168,85,247,0.45)]">
          KEYBOARD PRO
        </h1>
        <p className="mt-3 text-sm sm:text-base font-medium text-purple-100/85 tracking-wide">
          English · සිංහල · Singlish
        </p>

        {/* Smooth animated glass progress bar */}
        <div className="mt-10 h-1.5 w-48 overflow-hidden rounded-full bg-white/18 border border-white/15">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-white via-purple-200 to-fuchsia-200 animate-splash-bar" />
        </div>
      </div>

      {/* Bottom signature */}
      <div className="relative flex flex-col items-center gap-2 text-center">
        <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.26em] text-white/90">
          DESIGN BY SINGHA
        </p>
        <p className="text-[11px] text-purple-100/55">Tap anywhere to continue</p>
      </div>
    </div>
  );
};
