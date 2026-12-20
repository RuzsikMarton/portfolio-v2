import 'server-only';
import { db } from './prisma';

/**
 * token bucket rate limiter stored in Prisma
 * Returns true when the action is allowed (and counts it).
 */

export const rateLimit = async (
  key: string,
  tokens: number,
  refillRate: number,
  cost: number = 1
): Promise<boolean> => {
  const now = new Date();
  const row = await db.rateLimit.findUnique({ where: { key } });

  if (!row) {
    await db.rateLimit.create({
      data: { key, tokens: tokens - cost, lastRefillAt: now },
    });
    return true;
  }

  const elapsedSeconds = (now.getTime() - row.lastRefillAt.getTime()) / 1000;
  const availableTokens = Math.min(tokens, row.tokens + elapsedSeconds * refillRate);
  // Check available tokens
  if (availableTokens < cost) {
    return false;
  }

  await db.rateLimit.update({
    where: { key },
    data: { tokens: availableTokens - cost, lastRefillAt: now },
  });

  return true;
};

export const clientIp = (headers: Headers): string => {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return headers.get('x-real-ip') ?? 'unknown';
};
