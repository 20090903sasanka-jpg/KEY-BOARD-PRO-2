export const NUMBER_ROW = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

export const EN_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

// Direct Sinhala layout: Primary layer has core vowels & consonants,
// Shift layer offers aspirated consonants, pilli vowel signs, and special glyphs.
export const SI_ROWS = [
  ['අ', 'ආ', 'ඇ', 'ඉ', 'උ', 'එ', 'ඔ', 'ක', 'ග', 'ච'],
  ['ජ', 'ට', 'ඩ', 'ත', 'ද', 'න', 'ප', 'බ', 'ම'],
  ['ය', 'ර', 'ල', 'ව', 'ස', 'හ', 'ළ'],
];

export const SI_SHIFT_ROWS = [
  ['ා', 'ැ', 'ෑ', 'ි', 'ී', 'ු', 'ූ', 'ෙ', 'ේ', 'ො'],
  ['ෝ', 'ෞ', '්', 'ං', 'ඛ', 'ඝ', 'ථ', 'ධ', 'ඵ'],
  ['භ', 'ශ', 'ෂ', 'ණ', 'ඳ', 'ඟ', 'ඥ'],
];

export const SYMBOLS_ROW_1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
export const SYMBOLS_ROW_2 = ['@', '#', '$', '_', '&', '-', '+', '(', ')', '/'];
export const SYMBOLS_ROW_3 = ['*', '"', "'", ':', ';', '!', '?'];

export const SYMBOLS_ALT_1 = ['~', '`', '|', '•', '√', 'π', '÷', '×', '§', '△'];
export const SYMBOLS_ALT_2 = ['£', '¢', '€', '¥', '^', '°', '=', '{', '}', '\\'];
export const SYMBOLS_ALT_3 = ['%', '©', '®', '™', '✓', '[', ']'];

export interface EmojiCategory {
  id: string;
  label: string;
  items: string[];
}

export const EMOJI_CATEGORIES: EmojiCategory[] = [
  {
    id: 'smileys',
    label: 'Smileys',
    items: [
      '😀', '😄', '😁', '😆', '😂', '🤣', '😊', '😇',
      '🙂', '😉', '😍', '🥰', '😘', '😋', '😎', '🤩',
      '🥳', '🤗', '🤔', '😌', '😴', '🤯', '🥺', '😭',
      '😤', '😮', '😬', '🫡', '🤝', '🙏', '👍', '🔥',
    ],
  },
  {
    id: 'hearts',
    label: 'Hearts',
    items: [
      '💜', '🤍', '🖤', '❤️', '🧡', '💛', '💚', '💙',
      '🩷', '🩵', '💖', '💗', '💓', '💞', '💕', '💘',
      '💝', '❣️', '💌', '✨', '💫', '🌟', '⭐', '💎',
      '👑', '🦋', '🌸', '🌺', '🌹', '🌷', '🪻', '💐',
    ],
  },
  {
    id: 'gestures',
    label: 'Hands',
    items: [
      '👋', '🤚', '✋', '👌', '✌️', '🤞', '🤟', '🤘',
      '🤙', '👈', '👉', '👆', '👇', '☝️', '👏', '🙌',
      '🫶', '🤲', '🙏', '💪', '✍️', '💅', '🎉', '🎊',
      '🎯', '🏆', '🥇', '💯', '✅', '⚡', '🎶', '🎧',
    ],
  },
  {
    id: 'world',
    label: 'Life',
    items: [
      '🇱🇰', '🌙', '☀️', '🌈', '🌊', '🌴', '🍃', '☕',
      '🍵', '🍕', '🍔', '🍩', '🍰', '🍫', '🚗', '🏍️',
      '✈️', '📱', '⌨️', '💻', '📷', '🎮', '⚽', '🏏',
      '🏠', '⏰', '💡', '🔑', '🎁', '🎈', '🚀', '🛡️',
    ],
  },
];
