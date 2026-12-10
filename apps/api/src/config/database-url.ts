export function getDatabaseUrl(value: string | undefined): string {
  if (!value?.trim()) {
    throw new Error('DATABASE_URL is required');
  }

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error('DATABASE_URL must be a valid PostgreSQL URL');
  }

  if (
    !['postgres:', 'postgresql:'].includes(url.protocol) ||
    !url.hostname ||
    !url.pathname ||
    url.pathname === '/'
  ) {
    throw new Error('DATABASE_URL must be a valid PostgreSQL URL');
  }

  return value;
}
