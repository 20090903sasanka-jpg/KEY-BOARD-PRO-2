/**
 * Singlish -> Sinhala real-time transliteration engine.
 * Combines high-frequency exact word dictionary matches (e.g., "kohomada" -> "කොහොමද")
 * with a deterministic rule-based syllable parser so arbitrary Singlish text converts accurately.
 */

const EXACT_WORDS: Record<string, string> = {
  kohomada: 'කොහොමද',
  kohomadha: 'කොහොමද',
  ayubowan: 'ආයුබෝවන්',
  aayubowan: 'ආයුබෝවන්',
  oyata: 'ඔයාට',
  oyaa: 'ඔයා',
  oya: 'ඔයා',
  mama: 'මම',
  api: 'අපි',
  mata: 'මට',
  mage: 'මගේ',
  oyage: 'ඔයාගේ',
  ape: 'අපේ',
  oba: 'ඔබ',
  obata: 'ඔබට',
  honda: 'හොඳ',
  hondai: 'හොඳයි',
  hondada: 'හොඳද',
  suba: 'සුබ',
  dawasak: 'දවසක්',
  dawasa: 'දවස',
  udasanak: 'උදෑසනක්',
  udee: 'උදේ',
  hawasa: 'හවස',
  rathriya: 'රාත්‍රිය',
  sri: 'ශ්‍රී',
  lanka: 'ලංකා',
  lankawa: 'ලංකාව',
  sinhala: 'සිංහල',
  singlish: 'සිංග්ලිෂ්',
  yaluwa: 'යාළුවා',
  yaluwo: 'යාළුවෝ',
  gedara: 'ගෙදර',
  wada: 'වැඩ',
  karanna: 'කරන්න',
  karanawa: 'කරනවා',
  kala: 'කළා',
  kanna: 'කන්න',
  bima: 'බීම',
  bonna: 'බොන්න',
  yanna: 'යන්න',
  enna: 'එන්න',
  inna: 'ඉන්න',
  hari: 'හරි',
  harima: 'හරිම',
  ow: 'ඔව්',
  na: 'නෑ',
  naha: 'නැහැ',
  newei: 'නෙවෙයි',
  mokada: 'මොකද',
  mokakda: 'මොකක්ද',
  koheda: 'කොහෙද',
  kauda: 'කවුද',
  kawuda: 'කවුද',
  kawadada: 'කවදාද',
  kiyatada: 'කීයටද',
  sthuthi: 'ස්තුතියි',
  sthuthiyi: 'ස්තුතියි',
  stuti: 'ස්තුතියි',
  samawenna: 'සමාවෙන්න',
  karunakara: 'කරුණාකර',
  supiri: 'සුපිරි',
  lassanai: 'ලස්සනයි',
  lassana: 'ලස්සන',
  adarai: 'ආදරෙයි',
  adarei: 'ආදරෙයි',
  adaraya: 'ආදරය',
  sathutui: 'සතුටුයි',
  sathuta: 'සතුට',
  ninda: 'නින්ද',
  nidaganna: 'නිදාගන්න',
  bala: 'බලා',
  balanna: 'බලන්න',
  ahanna: 'අහන්න',
  kiyanna: 'කියන්න',
  denna: 'දෙන්න',
  ganna: 'ගන්න',
  puluwan: 'පුළුවන්',
  baha: 'බැහැ',
  baa: 'බෑ',
  one: 'ඕනේ',
  oone: 'ඕනේ',
  oni: 'ඕනි',
  eke: 'එකේ',
  eka: 'එක',
  ekak: 'එකක්',
  wena: 'වෙන',
  thawath: 'තවත්',
  thawa: 'තව',
  dan: 'දැන්',
  ada: 'අද',
  heta: 'හෙට',
  iye: 'ඊයේ',
  gihin: 'ගිහින්',
  awilla: 'ඇවිල්ලා',
  innawa: 'ඉන්නවා',
  yanawa: 'යනවා',
  enawa: 'එනවා',
  singha: 'සිංහ',
  keyboard: 'කීබෝඩ්',
  pro: 'ප්‍රෝ',
};

const CONSONANTS: Array<[string, string]> = [
  ['ndh', 'ඳ'],
  ['nnd', 'ඳ'],
  ['ng', 'ඟ'],
  ['nd', 'ඬ'],
  ['mb', 'ඹ'],
  ['th', 'ත'],
  ['dh', 'ද'],
  ['ch', 'ච'],
  ['sh', 'ශ'],
  ['kh', 'ඛ'],
  ['gh', 'ඝ'],
  ['ph', 'ඵ'],
  ['bh', 'භ'],
  ['jh', 'ඣ'],
  ['nh', 'ණ'],
  ['lh', 'ළ'],
  ['kn', 'ඥ'],
  ['gn', 'ඥ'],
  ['k', 'ක'],
  ['g', 'ග'],
  ['c', 'ච'],
  ['j', 'ජ'],
  ['t', 'ට'],
  ['d', 'ඩ'],
  ['n', 'න'],
  ['p', 'ප'],
  ['f', 'ෆ'],
  ['b', 'බ'],
  ['m', 'ම'],
  ['y', 'ය'],
  ['r', 'ර'],
  ['l', 'ල'],
  ['v', 'ව'],
  ['w', 'ව'],
  ['s', 'ස'],
  ['h', 'හ'],
  ['z', 'ස'],
  ['q', 'ක'],
  ['x', 'ක්ස'],
];

const INDEPENDENT_VOWELS: Array<[string, string]> = [
  ['aa', 'ආ'],
  ['ae', 'ඇ'],
  ['ee', 'ඊ'],
  ['ii', 'ඊ'],
  ['oo', 'ඕ'],
  ['uu', 'ඌ'],
  ['au', 'ඖ'],
  ['ai', 'ඓ'],
  ['ei', 'ඒ'],
  ['a', 'අ'],
  ['e', 'එ'],
  ['i', 'ඉ'],
  ['o', 'ඔ'],
  ['u', 'උ'],
];

const VOWEL_SIGNS: Array<[string, string]> = [
  ['aa', 'ා'],
  ['ae', 'ැ'],
  ['ee', 'ේ'],
  ['ii', 'ී'],
  ['oo', 'ෝ'],
  ['uu', 'ූ'],
  ['au', 'ෞ'],
  ['ai', 'ෛ'],
  ['ei', 'ෙයි'],
  ['a', ''],
  ['e', 'ෙ'],
  ['i', 'ි'],
  ['o', 'ො'],
  ['u', 'ු'],
];

function matchPrefix(
  input: string,
  index: number,
  table: Array<[string, string]>
): [string, string] | null {
  for (const [roman, sinhala] of table) {
    if (input.startsWith(roman, index)) {
      return [roman, sinhala];
    }
  }
  return null;
}

export function transliterateSinglishWord(rawWord: string): string {
  if (!rawWord) return '';
  const lower = rawWord.toLowerCase();

  // Preserve leading/trailing punctuation
  const match = /^([^a-zA-Z]*)([a-zA-Z]+)([^a-zA-Z]*)$/.exec(rawWord);
  if (!match) return rawWord;

  const [, leading, core, trailing] = match;
  const coreLower = core.toLowerCase();

  if (EXACT_WORDS[coreLower]) {
    return `${leading}${EXACT_WORDS[coreLower]}${trailing}`;
  }

  let i = 0;
  let result = '';

  while (i < coreLower.length) {
    // Handle nasalized "n" before k/g/t/d/p/b as anusvara (ං) when appropriate
    if (
      coreLower[i] === 'n' &&
      i > 0 &&
      i + 1 < coreLower.length &&
      ['k', 'g', 'h', 's', 'c'].includes(coreLower[i + 1]) &&
      coreLower[i - 1] !== 'n'
    ) {
      result += 'ං';
      i += 1;
      continue;
    }

    const consMatch = matchPrefix(coreLower, i, CONSONANTS);
    if (consMatch) {
      const [romanC, sinC] = consMatch;
      i += romanC.length;

      // Special conjunct "r" (rakaranshaya) e.g. "pr" -> "ප්‍ර", "sr" -> "ශ්‍ර"
      if (coreLower[i] === 'r' && romanC !== 'r') {
        const nextIsVowel = Boolean(matchPrefix(coreLower, i + 1, VOWEL_SIGNS));
        if (nextIsVowel || i + 1 === coreLower.length) {
          i += 1;
          const vMatch = matchPrefix(coreLower, i, VOWEL_SIGNS);
          if (vMatch) {
            result += `${sinC}\u200dර${vMatch[1]}`;
            i += vMatch[0].length;
          } else {
            result += `${sinC}\u200dර`;
          }
          continue;
        }
      }

      const vowelMatch = matchPrefix(coreLower, i, VOWEL_SIGNS);
      if (vowelMatch) {
        const [romanV, sinV] = vowelMatch;
        result += `${sinC}${sinV}`;
        i += romanV.length;
      } else {
        // Check end of word: keep hal-kirima (්) for crisp Sinhala word endings
        result += `${sinC}්`;
      }
      continue;
    }

    const indepVowel = matchPrefix(coreLower, i, INDEPENDENT_VOWELS);
    if (indepVowel) {
      result += indepVowel[1];
      i += indepVowel[0].length;
      continue;
    }

    result += lower[i];
    i += 1;
  }

  return `${leading}${result}${trailing}`;
}

export function getSinglishSuggestions(buffer: string): string[] {
  if (!buffer) return ['kohomada', 'ayubowan', 'oyata', 'sthuthi'];
  const converted = transliterateSinglishWord(buffer);
  const suggestions = new Set<string>();
  suggestions.add(converted);
  suggestions.add(buffer);

  const lower = buffer.toLowerCase();
  for (const [key, val] of Object.entries(EXACT_WORDS)) {
    if (key.startsWith(lower) && key !== lower && suggestions.size < 4) {
      suggestions.add(val);
    }
  }
  return Array.from(suggestions).slice(0, 4);
}
