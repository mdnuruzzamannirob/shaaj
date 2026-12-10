import { describe, expect, it } from 'vitest';
import { getDatabaseUrl } from './database-url';

describe('getDatabaseUrl', () => {
  it('accepts a PostgreSQL URL', () => {
    const url = 'postgresql://user:password@localhost:5433/shaaj';

    expect(getDatabaseUrl(url)).toBe(url);
  });

  it.each([undefined, '', '   '])('rejects a missing URL', (value) => {
    expect(() => getDatabaseUrl(value)).toThrow('DATABASE_URL is required');
  });

  it.each([
    'not-a-url',
    'https://example.com/database',
    'postgresql://localhost/',
  ])('rejects an invalid PostgreSQL URL', (value) => {
    expect(() => getDatabaseUrl(value)).toThrow(
      'DATABASE_URL must be a valid PostgreSQL URL',
    );
  });

  it('does not expose the supplied value in an error', () => {
    expect(() => getDatabaseUrl('not-a-url-secret')).toThrowError(
      /^DATABASE_URL must be a valid PostgreSQL URL$/,
    );
  });
});
