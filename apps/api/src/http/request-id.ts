import { randomUUID } from 'node:crypto';
import type { Response } from 'express';

export function getRequestId(response: Response): string {
  const existing = response.getHeader('X-Request-Id');
  if (typeof existing === 'string') {
    return existing;
  }

  const requestId = randomUUID();
  response.setHeader('X-Request-Id', requestId);
  return requestId;
}
