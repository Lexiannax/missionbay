// Unlocks the encrypted newsletter library in the visitor's own browser.
// The same scheme is used by 1-Website/library-tools/encrypt-library.mjs.
export const ITER = 600000;
export const normalize = (p) => String(p).toLowerCase().replace(/[^a-z0-9]/g, '');

async function deriveKey(password, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalize(password)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
}

// Throws if the password is wrong. Returns the key and the list of issues.
export async function unlock(password, manifestBytes) {
  const salt = manifestBytes.slice(0, 16);
  const iv = manifestBytes.slice(16, 28);
  const data = manifestBytes.slice(28);
  const key = await deriveKey(password, salt);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
  return { key, issues: JSON.parse(new TextDecoder().decode(plain)) };
}

export async function decryptFile(key, bytes) {
  const iv = bytes.slice(0, 12);
  const data = bytes.slice(12);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data));
}
