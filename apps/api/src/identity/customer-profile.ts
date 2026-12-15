import { BadRequestException } from '@nestjs/common';
import { createHash } from 'node:crypto';
import type { PrismaClient } from '../generated/prisma/client';
import { normalizeFullName, normalizePhone } from './profile-fields';

const customerAudience = 'customer';
const proofShape = /^[A-Za-z0-9_-]{43}$/;

const projection = {
  id: true,
  fullName: true,
  phone: true,
  user: { select: { emailNormalized: true } },
} as const;

type Profile = {
  id: string;
  email: string;
  fullName: string;
  phone: string;
};

function validatePatch(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new BadRequestException('Invalid profile patch');
  }

  const patch: { fullName?: string; phone?: string } = {};
  for (const [field, value] of Object.entries(input)) {
    if (typeof value !== 'string')
      throw new BadRequestException('Invalid profile field');
    if (field === 'fullName') {
      const name = normalizeFullName(value);
      if (!name) throw new BadRequestException('Invalid profile name');
      patch.fullName = name;
    } else if (field === 'phone') {
      const phone = normalizePhone(value);
      if (!phone) throw new BadRequestException('Invalid profile phone');
      patch.phone = phone;
    } else {
      throw new BadRequestException('Unsupported profile field');
    }
  }
  if (Object.keys(patch).length === 0)
    throw new BadRequestException('Empty profile patch');
  return patch;
}

function digest(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export class CustomerProfile {
  constructor(private readonly db: PrismaClient) {}

  async read(token: string): Promise<Profile | null> {
    if (!proofShape.test(token)) return null;
    const [profile] = await this.db.$queryRaw<Profile[]>`
      SELECT c.id, c.full_name AS "fullName", c.phone, u.email_normalized AS email
      FROM sessions s JOIN users u ON u.id=s.user_id
      JOIN customers c ON c.user_id=u.id
      WHERE s.token_hash=${digest(token)} AND s.audience=${customerAudience}
        AND s.revoked_at IS NULL AND s.expires_at>clock_timestamp()
        AND u.status='active' AND u.email_verified_at IS NOT NULL
    `;
    return profile ?? null;
  }

  async update(token: string, input: unknown): Promise<Profile | null> {
    if (!proofShape.test(token)) return null;
    const patch = validatePatch(input);
    const tokenHash = digest(token);
    const source = await this.db.session.findUnique({
      where: { tokenHash },
      select: { userId: true, audience: true },
    });
    if (source?.audience !== customerAudience) return null;

    return this.db.$transaction(async (tx) => {
      const [account] = await tx.$queryRaw<{ customerId: string }[]>`
        SELECT c.id AS "customerId" FROM users u JOIN customers c ON c.user_id=u.id
        WHERE u.id=${source.userId}::uuid AND u.status='active' AND u.email_verified_at IS NOT NULL
        FOR UPDATE OF u
      `;
      if (!account) return null;

      const [session] = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM sessions
        WHERE token_hash=${tokenHash} AND user_id=${source.userId}::uuid AND audience=${customerAudience}
          AND revoked_at IS NULL AND expires_at>clock_timestamp()
        FOR UPDATE
      `;
      if (!session) return null;

      const { id, fullName, phone, user } = await tx.customer.update({
        where: { id: account.customerId },
        data: patch,
        select: projection,
      });
      return { id, email: user.emailNormalized, fullName, phone };
    });
  }
}
