import { argon2, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(argon2);
const passwordParameters = {
  memory: 19456,
  passes: 2,
  parallelism: 1,
  tagLength: 32,
};
const currentHash =
  /^\$argon2id\$v=19\$m=19456,t=2,p=1\$([A-Za-z0-9+/]{22})\$([A-Za-z0-9+/]{43})$/;

export function isAcceptablePassword(password: string): boolean {
  return (
    Array.from(password).length >= 15 &&
    Buffer.byteLength(password, 'utf8') <= 512
  );
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const digest = await derive('argon2id', {
    ...passwordParameters,
    message: password,
    nonce: salt,
  });
  const phcBase64 = (value: Buffer) =>
    value.toString('base64').replace(/=+$/, '');
  return `$argon2id$v=19$m=${passwordParameters.memory},t=${passwordParameters.passes},p=${passwordParameters.parallelism}$${phcBase64(salt)}$${phcBase64(digest)}`;
}

export async function verifyPassword(
  password: string,
  encoded?: string,
): Promise<boolean> {
  if (!isAcceptablePassword(password)) return false;

  const parts = encoded?.match(currentHash);
  const [, saltValue, hashValue] = parts ?? [];
  const salt = saltValue ? Buffer.from(saltValue, 'base64') : Buffer.alloc(16);
  const expected = hashValue
    ? Buffer.from(hashValue, 'base64')
    : Buffer.alloc(32);
  const digest = await derive('argon2id', {
    ...passwordParameters,
    message: password,
    nonce: salt,
  });
  return timingSafeEqual(expected, digest) && Boolean(parts);
}
