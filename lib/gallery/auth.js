import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

// The gallery page is opened with GALLERY_PASSWORD from the Vercel project settings.
// Changing that password signs everyone out.
const COOKIE = 'gallery_session';
const SESSION_SECONDS = 30 * 24 * 60 * 60;
const MIN_PASSWORD_LENGTH = 10;

const password = () => process.env.GALLERY_PASSWORD || '';
const sign = (value) => createHmac('sha256', password()).update(value).digest();

export const passwordReady = () => password().length >= MIN_PASSWORD_LENGTH;

export function isCorrectPassword(attempt) {
  if (!passwordReady() || typeof attempt !== 'string') return false;
  return timingSafeEqual(sign(`login:${attempt}`), sign(`login:${password()}`));
}

export async function startSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(`session:${expires}`).toString('hex')}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isSignedIn() {
  if (!passwordReady()) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value || '').split('.');
  if (!signature || !(Number(expires) > Date.now())) return false;
  const given = Buffer.from(signature, 'hex');
  const expected = sign(`session:${expires}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
