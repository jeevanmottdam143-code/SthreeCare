import en from './en';
import te from './te';

export const translations = { en, te };

// t('home.inDays', { n: 3 }) -> string
export function translate(lang, key, vars) {
  const parts = key.split('.');
  let node = translations[lang] || translations.en;
  for (const p of parts) node = node?.[p];
  if (node === undefined) {
    node = parts.reduce((n, p) => n?.[p], translations.en);
  }
  if (typeof node === 'string' && vars) {
    return node.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  }
  return node ?? key;
}
