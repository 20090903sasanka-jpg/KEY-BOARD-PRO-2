import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  CornerDownLeft,
  Delete,
  Globe,
  Smile,
  X,
} from 'lucide-react';
import {
  EMOJI_CATEGORIES,
  EN_ROWS,
  NUMBER_ROW,
  SI_ROWS,
  SI_SHIFT_ROWS,
  SYMBOLS_ALT_1,
  SYMBOLS_ALT_2,
  SYMBOLS_ALT_3,
  SYMBOLS_ROW_1,
  SYMBOLS_ROW_2,
  SYMBOLS_ROW_3,
} from '../data/layouts';
import { BackgroundSettings, KeyboardTheme, TypingMode } from '../types/keyboard';
import { playKeyFeedback } from '../utils/feedback';
import { getSinglishSuggestions, transliterateSinglishWord } from '../utils/singlish';

interface VirtualKeyboardProps {
  theme: KeyboardTheme;
  background: BackgroundSettings;
  mode: TypingMode;
  onModeChange: (mode: TypingMode) => void;
  keySize: number;
  fontSize: number;
  showNumberRow: boolean;
  keyPopup: boolean;
  sound: boolean;
  vibration: boolean;
  value: string;
  onChange: (nextValue: string) => void;
  onEnter?: () => void;
  compact?: boolean;
}

type Layer = 'alpha' | 'symbols' | 'symbolsAlt' | 'emoji';

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  theme,
  background,
  mode,
  onModeChange,
  keySize,
  fontSize,
  showNumberRow,
  keyPopup,
  sound,
  vibration,
  value,
  onChange,
  onEnter,
  compact = false,
}) => {
  const [layer, setLayer] = useState<Layer>('alpha');
  const [shifted, setShifted] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [emojiTab, setEmojiTab] = useState(EMOJI_CATEGORIES[0].id);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [singlishBuffer, setSinglishBuffer] = useState('');

  const popupTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const repeatTimerRef = useRef<number | null>(null);
  const lastShiftTapRef = useRef<number>(0);

  // Keep latest value & buffer accessible in hold-repeat intervals
  const valueRef = useRef(value);
  const bufferRef = useRef(singlishBuffer);
  valueRef.current = value;
  bufferRef.current = singlishBuffer;

  useEffect(() => {
    // Clear composing buffer if switching away from singlish
    if (mode !== 'singlish' && singlishBuffer) {
      setSinglishBuffer('');
    }
  }, [mode, singlishBuffer]);

  useEffect(() => {
    return () => {
      if (popupTimerRef.current) window.clearTimeout(popupTimerRef.current);
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
      if (repeatTimerRef.current) window.clearInterval(repeatTimerRef.current);
    };
  }, []);

  const flashPopup = (label: string) => {
    if (!keyPopup) return;
    setActiveKey(label);
    if (popupTimerRef.current) window.clearTimeout(popupTimerRef.current);
    popupTimerRef.current = window.setTimeout(() => {
      setActiveKey(null);
    }, 190);
  };

  const commitSinglishBuffer = (overrideText?: string, appendSpace = false) => {
    if (!singlishBuffer) {
      if (appendSpace) onChange(`${value} `);
      return;
    }
    const output = overrideText ?? transliterateSinglishWord(singlishBuffer);
    onChange(`${value}${output}${appendSpace ? ' ' : ''}`);
    setSinglishBuffer('');
  };

  const handleCharacter = (rawChar: string) => {
    const isUpper = (shifted || capsLock) && mode !== 'sinhala' && layer === 'alpha';
    const char = isUpper ? rawChar.toUpperCase() : rawChar;

    playKeyFeedback('char', { sound, vibration });
    flashPopup(char);

    if (mode === 'singlish' && layer === 'alpha' && /^[a-zA-Z]$/.test(char)) {
      setSinglishBuffer((prev) => prev + char);
    } else if (mode === 'singlish' && singlishBuffer) {
      const converted = transliterateSinglishWord(singlishBuffer);
      onChange(`${value}${converted}${char}`);
      setSinglishBuffer('');
    } else {
      onChange(`${value}${char}`);
    }

    if (shifted && !capsLock && mode === 'english') {
      setShifted(false);
    }
  };

  const performBackspace = () => {
    playKeyFeedback('backspace', { sound, vibration });
    if (bufferRef.current.length > 0) {
      setSinglishBuffer((prev) => prev.slice(0, -1));
      return;
    }
    const current = valueRef.current;
    if (!current) return;
    // Handle surrogate pairs (emojis) cleanly
    const codePoints = Array.from(current);
    codePoints.pop();
    onChange(codePoints.join(''));
  };

  const startBackspaceHold = () => {
    performBackspace();
    stopBackspaceHold();
    holdTimerRef.current = window.setTimeout(() => {
      repeatTimerRef.current = window.setInterval(() => {
        performBackspace();
      }, 65);
    }, 360);
  };

  const stopBackspaceHold = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (repeatTimerRef.current) {
      window.clearInterval(repeatTimerRef.current);
      repeatTimerRef.current = null;
    }
  };

  const handleSpace = () => {
    playKeyFeedback('space', { sound, vibration });
    if (mode === 'singlish' && singlishBuffer) {
      commitSinglishBuffer(undefined, true);
    } else {
      onChange(`${value} `);
    }
  };

  const handleEnter = () => {
    playKeyFeedback('action', { sound, vibration });
    if (mode === 'singlish' && singlishBuffer) {
      const converted = transliterateSinglishWord(singlishBuffer);
      onChange(`${value}${converted}\n`);
      setSinglishBuffer('');
    } else {
      onChange(`${value}\n`);
    }
    onEnter?.();
  };

  const handleShift = () => {
    playKeyFeedback('action', { sound, vibration });
    if (mode === 'sinhala') {
      setShifted((prev) => !prev);
      return;
    }
    const now = Date.now();
    if (now - lastShiftTapRef.current < 320) {
      setCapsLock(true);
      setShifted(true);
    } else if (capsLock) {
      setCapsLock(false);
      setShifted(false);
    } else {
      setShifted((prev) => !prev);
    }
    lastShiftTapRef.current = now;
  };

  const cycleLanguage = () => {
    playKeyFeedback('action', { sound, vibration });
    if (singlishBuffer) {
      commitSinglishBuffer();
    }
    setLayer('alpha');
    setShifted(false);
    setCapsLock(false);
    const order: TypingMode[] = ['english', 'singlish', 'sinhala'];
    const next = order[(order.indexOf(mode) + 1) % order.length];
    onModeChange(next);
  };

  const switchModeDirect = (nextMode: TypingMode) => {
    playKeyFeedback('action', { sound, vibration });
    if (singlishBuffer) {
      commitSinglishBuffer();
    }
    setLayer('alpha');
    setShifted(false);
    setCapsLock(false);
    onModeChange(nextMode);
  };

  const baseHeight = compact ? 36 : 44;
  const keyHeight = Math.round(baseHeight * keySize);
  const displayFontSize = compact ? Math.max(12, fontSize - 2) : fontSize;
  const suggestions =
    mode === 'singlish'
      ? getSinglishSuggestions(singlishBuffer)
      : mode === 'sinhala'
        ? ['ආයුබෝවන්', 'කොහොමද', 'ස්තුතියි', 'සුබ දවසක්']
        : ['Hello', 'KEYBOARD PRO', 'Thank you', 'Awesome'];

  const rows =
    layer === 'symbols'
      ? [SYMBOLS_ROW_1, SYMBOLS_ROW_2, SYMBOLS_ROW_3]
      : layer === 'symbolsAlt'
        ? [SYMBOLS_ALT_1, SYMBOLS_ALT_2, SYMBOLS_ALT_3]
        : mode === 'sinhala'
          ? shifted
            ? SI_SHIFT_ROWS
            : SI_ROWS
          : EN_ROWS;

  const activeEmojiList =
    EMOJI_CATEGORIES.find((cat) => cat.id === emojiTab)?.items ?? EMOJI_CATEGORIES[0].items;

  const spaceLabel =
    mode === 'english' ? 'English' : mode === 'singlish' ? 'Singlish · EN→සිං' : 'සිංහල';

  const hasCustomImage = Boolean(background.imageSrc);

  return (
    <div
      className="relative w-full overflow-hidden rounded-[24px] select-none transition-all duration-200 shadow-[0_22px_50px_rgba(15,8,34,0.28)]"
      style={{
        background: hasCustomImage ? '#0C0816' : theme.boardBackground,
        border: `1px solid ${theme.boardBorder}`,
      }}
    >
      {/* Background image layer */}
      {hasCustomImage && background.imageSrc && (
        <>
          <img
            src={background.imageSrc}
            alt="Keyboard background wallpaper"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-200"
            style={{
              opacity: background.opacity / 100,
              filter: `blur(${background.blur}px) scale(${background.blur > 0 ? 1.08 : 1})`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              backgroundColor: theme.isDarkKeys ? '#080510' : '#FFFFFF',
              opacity: background.dim / 100,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: theme.isDarkKeys
                ? 'linear-gradient(180deg, rgba(10,6,20,0.35) 0%, rgba(10,6,20,0.62) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.45) 100%)',
            }}
          />
        </>
      )}

      {/* Keyboard content */}
      <div className="relative z-10 flex flex-col">
        {/* Top strip: Mode selector & suggestions */}
        <div
          className="flex items-center justify-between gap-2 px-2.5 py-2 overflow-x-auto no-scrollbar"
          style={{ borderBottom: `1px solid ${theme.toolbarDivider}` }}
        >
          {/* Typing mode quick switcher */}
          <div className="flex items-center gap-1 shrink-0">
            {(
              [
                { id: 'english', label: 'EN' },
                { id: 'singlish', label: 'Singlish' },
                { id: 'sinhala', label: 'සිං' },
              ] as Array<{ id: TypingMode; label: string }>
            ).map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchModeDirect(item.id)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer"
                  style={{
                    background: active ? theme.accentKeyBg : 'transparent',
                    color: active ? theme.accentKeyText : theme.toolbarText,
                    opacity: active ? 1 : 0.72,
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Live word suggestions / Singlish transliteration preview */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
            {mode === 'singlish' && singlishBuffer && (
              <span
                className="text-[11px] font-medium opacity-75 whitespace-nowrap shrink-0 pr-1"
                style={{ color: theme.toolbarText }}
              >
                {singlishBuffer} →
              </span>
            )}
            {suggestions.map((suggestion, idx) => (
              <button
                key={`${suggestion}-${idx}`}
                type="button"
                onClick={() => {
                  playKeyFeedback('action', { sound, vibration });
                  if (mode === 'singlish' && singlishBuffer) {
                    commitSinglishBuffer(suggestion, true);
                  } else if (mode === 'singlish') {
                    onChange(`${value}${transliterateSinglishWord(suggestion)} `);
                  } else {
                    onChange(`${value}${suggestion} `);
                  }
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 cursor-pointer"
                style={{
                  background: idx === 0 && singlishBuffer ? theme.specialKeyBg : 'transparent',
                  color: theme.toolbarText,
                  opacity: idx === 0 ? 1 : 0.78,
                  fontFamily: /[\u0D80-\u0DFF]/.test(suggestion)
                    ? 'var(--font-sinhala)'
                    : 'var(--font-sans)',
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Emoji Layer */}
        {layer === 'emoji' ? (
          <div className="p-2.5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {EMOJI_CATEGORIES.map((cat) => {
                  const active = cat.id === emojiTab;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        playKeyFeedback('action', { sound, vibration });
                        setEmojiTab(cat.id);
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer"
                      style={{
                        background: active ? theme.accentKeyBg : theme.specialKeyBg,
                        color: active ? theme.accentKeyText : theme.specialKeyText,
                      }}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  playKeyFeedback('action', { sound, vibration });
                  setLayer('alpha');
                }}
                aria-label="Close emoji picker"
                className="flex h-8 w-8 items-center justify-center rounded-xl shrink-0 cursor-pointer transition-transform active:scale-95"
                style={{
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-8 gap-1.5 max-h-[188px] overflow-y-auto py-1">
              {activeEmojiList.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => {
                    playKeyFeedback('char', { sound, vibration });
                    onChange(`${value}${emoji}`);
                  }}
                  className="flex h-10 items-center justify-center rounded-xl text-xl transition-transform active:scale-90 hover:scale-110 cursor-pointer"
                  style={{ background: theme.keyBg }}
                >
                  {emoji}
                </button>
              ))}
            </div>

            <div className="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  playKeyFeedback('action', { sound, vibration });
                  setLayer('alpha');
                }}
                className="px-4 h-10 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
                style={{
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                }}
              >
                ABC
              </button>
              <button
                type="button"
                onPointerDown={startBackspaceHold}
                onPointerUp={stopBackspaceHold}
                onPointerLeave={stopBackspaceHold}
                onPointerCancel={stopBackspaceHold}
                aria-label="Backspace"
                className="flex items-center justify-center px-4 h-10 rounded-xl cursor-pointer active:scale-95 transition-transform"
                style={{
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                }}
              >
                <Delete className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Standard Keys Grid */
          <div className="flex flex-col gap-1.5 p-2 sm:p-2.5">
            {/* Optional Number Row */}
            {showNumberRow && layer === 'alpha' && (
              <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
                {NUMBER_ROW.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleCharacter(num)}
                    className="relative flex items-center justify-center rounded-lg font-medium transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                    style={{
                      height: `${Math.max(30, Math.round(keyHeight * 0.76))}px`,
                      fontSize: `${Math.max(11, displayFontSize - 2)}px`,
                      background: theme.keyBg,
                      color: theme.keyText,
                      border: `1px solid ${theme.keyBorder}`,
                      boxShadow: theme.keyShadow,
                    }}
                  >
                    {num}
                    {keyPopup && activeKey === num && (
                      <span
                        className="pointer-events-none absolute -top-11 left-1/2 z-30 flex h-9 min-w-[34px] items-center justify-center rounded-xl px-2 text-lg font-semibold shadow-lg animate-key-pop"
                        style={{ background: theme.popupBg, color: theme.popupText }}
                      >
                        {num}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Row 1 */}
            <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
              {rows[0].map((char) => {
                const label =
                  layer === 'alpha' && mode !== 'sinhala' && (shifted || capsLock)
                    ? char.toUpperCase()
                    : char;
                return (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleCharacter(char)}
                    className="relative flex items-center justify-center rounded-[10px] font-medium transition-transform duration-75 active:scale-[0.92] cursor-pointer glass-panel"
                    style={{
                      height: `${keyHeight}px`,
                      fontSize: `${displayFontSize}px`,
                      background: theme.keyBg,
                      color: theme.keyText,
                      border: `1px solid ${theme.keyBorder}`,
                      boxShadow: theme.keyShadow,
                      fontFamily: mode === 'sinhala' && layer === 'alpha'
                        ? 'var(--font-sinhala)'
                        : 'var(--font-sans)',
                    }}
                  >
                    {label}
                    {keyPopup && activeKey === label && (
                      <span
                        className="pointer-events-none absolute -top-12 left-1/2 z-30 flex h-10 min-w-[38px] items-center justify-center rounded-xl px-2 text-xl font-semibold shadow-lg animate-key-pop"
                        style={{ background: theme.popupBg, color: theme.popupText }}
                      >
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Row 2 */}
            <div className="flex items-center justify-center gap-1 sm:gap-1.5 px-[4%]">
              {rows[1].map((char) => {
                const label =
                  layer === 'alpha' && mode !== 'sinhala' && (shifted || capsLock)
                    ? char.toUpperCase()
                    : char;
                return (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleCharacter(char)}
                    className="relative flex-1 flex items-center justify-center rounded-[10px] font-medium transition-transform duration-75 active:scale-[0.92] cursor-pointer glass-panel"
                    style={{
                      height: `${keyHeight}px`,
                      fontSize: `${displayFontSize}px`,
                      background: theme.keyBg,
                      color: theme.keyText,
                      border: `1px solid ${theme.keyBorder}`,
                      boxShadow: theme.keyShadow,
                      fontFamily: mode === 'sinhala' && layer === 'alpha'
                        ? 'var(--font-sinhala)'
                        : 'var(--font-sans)',
                    }}
                  >
                    {label}
                    {keyPopup && activeKey === label && (
                      <span
                        className="pointer-events-none absolute -top-12 left-1/2 z-30 flex h-10 min-w-[38px] items-center justify-center rounded-xl px-2 text-xl font-semibold shadow-lg animate-key-pop"
                        style={{ background: theme.popupBg, color: theme.popupText }}
                      >
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Row 3 */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              {/* Shift / Alt Symbols */}
              {layer === 'alpha' ? (
                <button
                  type="button"
                  onClick={handleShift}
                  aria-label="Shift"
                  className="flex-[1.45] flex items-center justify-center rounded-[10px] font-semibold transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                  style={{
                    height: `${keyHeight}px`,
                    background: shifted || capsLock ? theme.accentKeyBg : theme.specialKeyBg,
                    color: shifted || capsLock ? theme.accentKeyText : theme.specialKeyText,
                    border: `1px solid ${theme.keyBorder}`,
                    boxShadow: theme.keyShadow,
                  }}
                >
                  {mode === 'sinhala' ? (
                    <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                      {shifted ? 'අආ' : 'පිලි'}
                    </span>
                  ) : (
                    <ArrowUp className="w-[18px] h-[18px]" strokeWidth={capsLock ? 2.8 : 2.1} />
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playKeyFeedback('action', { sound, vibration });
                    setLayer(layer === 'symbols' ? 'symbolsAlt' : 'symbols');
                  }}
                  className="flex-[1.45] flex items-center justify-center rounded-[10px] text-xs font-semibold transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                  style={{
                    height: `${keyHeight}px`,
                    background: theme.specialKeyBg,
                    color: theme.specialKeyText,
                    border: `1px solid ${theme.keyBorder}`,
                    boxShadow: theme.keyShadow,
                  }}
                >
                  {layer === 'symbols' ? '=\\<' : '?123'}
                </button>
              )}

              {/* Row 3 chars */}
              {rows[2].map((char) => {
                const label =
                  layer === 'alpha' && mode !== 'sinhala' && (shifted || capsLock)
                    ? char.toUpperCase()
                    : char;
                return (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleCharacter(char)}
                    className="relative flex-1 flex items-center justify-center rounded-[10px] font-medium transition-transform duration-75 active:scale-[0.92] cursor-pointer glass-panel"
                    style={{
                      height: `${keyHeight}px`,
                      fontSize: `${displayFontSize}px`,
                      background: theme.keyBg,
                      color: theme.keyText,
                      border: `1px solid ${theme.keyBorder}`,
                      boxShadow: theme.keyShadow,
                      fontFamily: mode === 'sinhala' && layer === 'alpha'
                        ? 'var(--font-sinhala)'
                        : 'var(--font-sans)',
                    }}
                  >
                    {label}
                    {keyPopup && activeKey === label && (
                      <span
                        className="pointer-events-none absolute -top-12 left-1/2 z-30 flex h-10 min-w-[38px] items-center justify-center rounded-xl px-2 text-xl font-semibold shadow-lg animate-key-pop"
                        style={{ background: theme.popupBg, color: theme.popupText }}
                      >
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Backspace */}
              <button
                type="button"
                onPointerDown={startBackspaceHold}
                onPointerUp={stopBackspaceHold}
                onPointerLeave={stopBackspaceHold}
                onPointerCancel={stopBackspaceHold}
                aria-label="Backspace"
                className="flex-[1.45] flex items-center justify-center rounded-[10px] transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                style={{
                  height: `${keyHeight}px`,
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                  border: `1px solid ${theme.keyBorder}`,
                  boxShadow: theme.keyShadow,
                }}
              >
                <Delete className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Bottom Control Row */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playKeyFeedback('action', { sound, vibration });
                  setLayer(layer === 'alpha' ? 'symbols' : 'alpha');
                }}
                className="flex-[1.3] flex items-center justify-center rounded-[10px] text-xs font-semibold transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                style={{
                  height: `${keyHeight}px`,
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                  border: `1px solid ${theme.keyBorder}`,
                  boxShadow: theme.keyShadow,
                }}
              >
                {layer === 'alpha' ? '?123' : 'ABC'}
              </button>

              <button
                type="button"
                onClick={() => {
                  playKeyFeedback('action', { sound, vibration });
                  setLayer('emoji');
                }}
                aria-label="Emoji picker"
                className="flex-[0.95] flex items-center justify-center rounded-[10px] transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                style={{
                  height: `${keyHeight}px`,
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                  border: `1px solid ${theme.keyBorder}`,
                  boxShadow: theme.keyShadow,
                }}
              >
                <Smile className="w-[18px] h-[18px]" />
              </button>

              {/* Language Switch Button (EN / සිං) */}
              <button
                type="button"
                onClick={cycleLanguage}
                aria-label="Switch keyboard language"
                className="flex-[1.35] flex items-center justify-center gap-1 rounded-[10px] text-[11px] font-semibold transition-transform duration-75 active:scale-[0.93] cursor-pointer whitespace-nowrap glass-panel"
                style={{
                  height: `${keyHeight}px`,
                  background: theme.specialKeyBg,
                  color: theme.specialKeyText,
                  border: `1px solid ${theme.keyBorder}`,
                  boxShadow: theme.keyShadow,
                }}
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>{mode === 'english' ? 'EN' : mode === 'singlish' ? 'SG' : 'සිං'}</span>
              </button>

              {/* Spacebar */}
              <button
                type="button"
                onClick={handleSpace}
                className="flex-[3.8] flex items-center justify-center rounded-[10px] text-xs font-medium tracking-wide transition-transform duration-75 active:scale-[0.97] cursor-pointer whitespace-nowrap glass-panel"
                style={{
                  height: `${keyHeight}px`,
                  background: theme.keyBg,
                  color: theme.keyText,
                  border: `1px solid ${theme.keyBorder}`,
                  boxShadow: theme.keyShadow,
                }}
              >
                <span className="opacity-75 truncate px-2">{spaceLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCharacter('.')}
                className="flex-[0.8] flex items-center justify-center rounded-[10px] font-bold transition-transform duration-75 active:scale-[0.93] cursor-pointer glass-panel"
                style={{
                  height: `${keyHeight}px`,
                  fontSize: `${displayFontSize}px`,
                  background: theme.keyBg,
                  color: theme.keyText,
                  border: `1px solid ${theme.keyBorder}`,
                  boxShadow: theme.keyShadow,
                }}
              >
                .
              </button>

              {/* Enter */}
              <button
                type="button"
                onClick={handleEnter}
                aria-label="Enter"
                className="flex-[1.35] flex items-center justify-center rounded-[10px] transition-transform duration-75 active:scale-[0.93] cursor-pointer"
                style={{
                  height: `${keyHeight}px`,
                  background: theme.accentKeyBg,
                  color: theme.accentKeyText,
                  boxShadow: theme.keyShadow,
                }}
              >
                <CornerDownLeft className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
