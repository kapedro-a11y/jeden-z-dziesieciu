// Sprawdzanie wpisanych odpowiedzi: literówki, polskie znaki, liczby słownie, samo nazwisko.
const NUM = { zero: 0, jeden: 1, jedna: 1, jedno: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, piec: 5, szesc: 6, siedem: 7, osiem: 8, dziewiec: 9, dziesiec: 10, jedenascie: 11, dwanascie: 12, trzynascie: 13, czternascie: 14, pietnascie: 15, szesnascie: 16, siedemnascie: 17, osiemnascie: 18, dziewietnascie: 19, dwadziescia: 20, trzydziesci: 30, czterdziesci: 40, piecdziesiat: 50, szescdziesiat: 60, siedemdziesiat: 70, osiemdziesiat: 80, dziewiecdziesiat: 90, sto: 100, dwiescie: 200, trzysta: 300, czterysta: 400, piecset: 500, szescset: 600, siedemset: 700, osiemset: 800, dziewiecset: 900 };
const SKIP = new Set(['w', 'we', 'na', 'do', 'z', 'ze', 'to', 'the', 'rok', 'roku', 'rzeka', 'jezioro', 'miasto', 'kolor', 'planeta', 'panstwo', 'swiety', 'swieta', 'sw']);

export function norm(text) {
  const words = String(text).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim().split(' ');
  const out = [];
  let sum = null;
  const flush = () => { if (sum !== null) { out.push(String(sum)); sum = null; } };
  for (const w of words) {
    if (Object.hasOwn(NUM, w)) sum = (sum ?? 0) + NUM[w];
    else if (w === 'tysiac' || w === 'tysiace' || w === 'tysiecy') sum = (sum || 1) * 1000;
    else { flush(); out.push(w); }
  }
  flush();
  const kept = out.filter(w => !SKIP.has(w));
  return (kept.length ? kept : out).join(' ');
}

// Odległość edycyjna; zamiana dwóch sąsiednich liter liczy się jako jeden błąd.
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

const slack = n => (n < 5 ? 0 : n < 10 ? 1 : 2);
const sorted = s => s.split(' ').sort().join(' ');
const digits = s => (s.match(/\d+/g) || []).join(' ');

// "~Adam Mickiewicz" oznacza osobę: wystarczy samo nazwisko (ostatni wyraz).
export const variants = answers => answers.flatMap(a => a[0] === '~' ? [norm(a.slice(1)), norm(a.slice(1)).split(' ').pop()] : [norm(a)]);
export const label = answers => answers[0].replace(/^~/, '');

// `known` to zbiór innych prawdziwych odpowiedzi: Litwa nie może przejść jako literówka w Łotwie.
export function isCorrect(given, answers, known = new Set()) {
  const g = norm(given);
  if (!g) return false;
  const all = variants(answers);
  if (all.some(v => v === g || sorted(v) === sorted(g) || (v.length > 3 && v.replaceAll(' ', '') === g.replaceAll(' ', '')))) return true;
  if (known.has(g)) return false;
  return all.some(v => digits(v) === digits(g) && !/^[\d ]+$/.test(v) && distance(v, g) <= slack(v.length));
}
