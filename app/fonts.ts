import localFont from 'next/font/local';

/**
 * Polices rangées dans le dépôt (app/fonts), chargées en local : plus aucun téléchargement chez
 * Google Fonts au moment de la construction. Ce sont les mêmes fichiers que ceux que servait
 * Google (police variable, découpée par alphabet), avec les mêmes graisses qu'avant.
 *
 * Un appel par alphabet : seul l'alphabet latin est préchargé, les autres ne sont téléchargés
 * par le navigateur que si la page contient un de leurs caractères (unicode-range).
 * Fichier écrit par un script : next/font exige des appels écrits en toutes lettres.
 * Licence des polices : SIL Open Font License 1.1, voir app/fonts/LICENCES.md.
 */

const cormorantLatin = localFont({
  src: [
    { path: './fonts/cormorant-garamond-latin-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/cormorant-garamond-latin-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Times New Roman',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});
const cormorantLatinExt = localFont({
  src: [
    { path: './fonts/cormorant-garamond-latin-ext-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/cormorant-garamond-latin-ext-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});
const cormorantCyrillic = localFont({
  src: [
    { path: './fonts/cormorant-garamond-cyrillic-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/cormorant-garamond-cyrillic-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }],
});
const cormorantCyrillicExt = localFont({
  src: [
    { path: './fonts/cormorant-garamond-cyrillic-ext-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/cormorant-garamond-cyrillic-ext-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F' }],
});
const cormorantVietnamese = localFont({
  src: [
    { path: './fonts/cormorant-garamond-vietnamese-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/cormorant-garamond-vietnamese-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB' }],
});

const manropeLatin = localFont({
  src: './fonts/manrope-latin-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});
const manropeLatinExt = localFont({
  src: './fonts/manrope-latin-ext-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});
const manropeCyrillic = localFont({
  src: './fonts/manrope-cyrillic-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }],
});
const manropeCyrillicExt = localFont({
  src: './fonts/manrope-cyrillic-ext-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F' }],
});
const manropeGreek = localFont({
  src: './fonts/manrope-greek-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF' }],
});
const manropeVietnamese = localFont({
  src: './fonts/manrope-vietnamese-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB' }],
});

const dancingLatin = localFont({
  src: './fonts/dancing-script-latin-wght-normal.woff2',
  weight: '400 600',
  style: 'normal',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});
const dancingLatinExt = localFont({
  src: './fonts/dancing-script-latin-ext-wght-normal.woff2',
  weight: '400 600',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});
const dancingVietnamese = localFont({
  src: './fonts/dancing-script-vietnamese-wght-normal.woff2',
  weight: '400 600',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB' }],
});

const jetbrainsLatin = localFont({
  src: './fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '400 500',
  style: 'normal',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});
const jetbrainsLatinExt = localFont({
  src: './fonts/jetbrains-mono-latin-ext-wght-normal.woff2',
  weight: '400 500',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});
const jetbrainsCyrillic = localFont({
  src: './fonts/jetbrains-mono-cyrillic-wght-normal.woff2',
  weight: '400 500',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }],
});
const jetbrainsCyrillicExt = localFont({
  src: './fonts/jetbrains-mono-cyrillic-ext-wght-normal.woff2',
  weight: '400 500',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F' }],
});
const jetbrainsGreek = localFont({
  src: './fonts/jetbrains-mono-greek-wght-normal.woff2',
  weight: '400 500',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF' }],
});
const jetbrainsVietnamese = localFont({
  src: './fonts/jetbrains-mono-vietnamese-wght-normal.woff2',
  weight: '400 500',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB' }],
});

type LocalFont = { style: { fontFamily: string } };
const families = (font: LocalFont) => font.style.fontFamily.split(',').map((name) => name.trim());
/** Une seule pile : l'alphabet latin, puis les autres alphabets, puis la police de secours ajustée du latin. */
function stack(latin: LocalFont, ...others: LocalFont[]): string {
  const [first, ...fallback] = families(latin);
  return [first, ...others.map((font) => families(font)[0]), ...fallback].join(', ');
}

/** Variables de police à poser sur <html> (attribut style). */
export const fontVariables: Record<string, string> = {
  '--font-cormorant': stack(cormorantLatin, cormorantLatinExt, cormorantCyrillic, cormorantCyrillicExt, cormorantVietnamese),
  '--font-manrope': stack(manropeLatin, manropeLatinExt, manropeCyrillic, manropeCyrillicExt, manropeGreek, manropeVietnamese),
  '--font-dancing': stack(dancingLatin, dancingLatinExt, dancingVietnamese),
  '--font-jetbrains': stack(jetbrainsLatin, jetbrainsLatinExt, jetbrainsCyrillic, jetbrainsCyrillicExt, jetbrainsGreek, jetbrainsVietnamese),
};
