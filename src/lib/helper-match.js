// Bay Buddy: the matching logic. Pure functions, no network, easy to test.
import { TOPICS, EMERGENCY_WORDS } from './helper-kb.js';

const CJK = /[一-鿿]/;

// lowercase, strip accents, turn punctuation into spaces, keep letters, numbers, & and Chinese characters
export function norm(s) {
  return (
    ' ' +
    String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9&一-鿿]+/g, ' ')
      .trim() +
    ' '
  );
}

function matches(q, kw) {
  const star = kw.endsWith('*');
  const k = norm(star ? kw.slice(0, -1) : kw).trim();
  if (!k) return 0;
  if (CJK.test(k)) return q.includes(k) ? k.length * 2 : 0;
  if (star) return q.includes(' ' + k) ? k.length : 0;
  return q.includes(' ' + k + ' ') ? k.length : 0;
}

// Returns topics sorted best first: [{ topic, score }]
export function findTopics(text) {
  const q = norm(text);
  const out = [];
  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.kw) score += matches(q, kw);
    if (score > 0) out.push({ topic, score });
  }
  if (!out.length) out.push(...nearMisses(q));
  out.sort((a, b) => b.score - a.score);
  return out;
}

// One letter wrong, missing, extra or swapped ("furnce", "meidcare"). Only tried when nothing else matched.
function oneOff(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
function nearMisses(q) {
  const words = q.trim().split(' ').filter((w) => w.length >= 5 && !CJK.test(w));
  const out = [];
  for (const topic of TOPICS) {
    const hit = topic.kw.some((kw) => {
      const k = kw.replace('*', '');
      return /^[a-z]{5,}$/.test(k) && words.some((w) => oneOff(w, k));
    });
    if (hit) out.push({ topic, score: 1 });
  }
  return out;
}

// Search words with the small ones taken out, so a whole sentence still finds pages
const SMALL = new Set('a an and any are can could do does for from get have help how i in is it me my near need of on or please show tell that the there this to want was what when where which who will with you your'.split(' '));
export function searchWords(text) {
  const words = norm(text).trim().split(' ').filter((w) => w && !SMALL.has(w));
  return words.length ? words.join(' ') : String(text).trim();
}

// The best one, plus a second if it is nearly as good (and not small talk)
export function bestTopics(text) {
  const found = findTopics(text);
  if (!found.length) return [];
  const top = found[0];
  const picked = [top.topic];
  const second = found[1];
  if (second && second.score >= top.score * 0.7 && !['hello', 'thanks'].includes(second.topic.id) && picked[0].id !== 'hello' && picked[0].id !== 'thanks') {
    picked.push(second.topic);
  }
  return picked;
}

export function hasEmergency(text) {
  const q = norm(text);
  return EMERGENCY_WORDS.some((w) => {
    const k = norm(w).trim();
    return CJK.test(k) ? q.includes(k) : q.includes(' ' + k + ' ');
  });
}

const SPANISH = ['que', 'como', 'donde', 'cuando', 'necesito', 'hay', 'puedo', 'quiero', 'ayuda', 'hola', 'gracias', 'favor', 'tengo', 'cual', 'quien'];
const ENGLISH = ['the', 'my', 'is', 'are', 'i', 'how', 'where', 'what', 'who', 'when', 'help', 'need', 'can', 'with'];
// Which language did the person type? Returns 'zh', 'es', 'en' or '' (unknown)
export function detectLang(text) {
  if (CJK.test(text)) return 'zh';
  const words = norm(text).trim().split(' ');
  if (words.some((w) => SPANISH.includes(w))) return 'es';
  return words.some((w) => ENGLISH.includes(w)) ? 'en' : '';
}
