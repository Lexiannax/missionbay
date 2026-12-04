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
  out.sort((a, b) => b.score - a.score);
  return out;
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
// Which language did the person type? Returns 'zh', 'es' or '' (unknown or English)
export function detectLang(text) {
  if (CJK.test(text)) return 'zh';
  const words = norm(text).trim().split(' ');
  return words.some((w) => SPANISH.includes(w)) ? 'es' : '';
}
