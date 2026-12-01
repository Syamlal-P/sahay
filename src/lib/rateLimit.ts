export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

interface BucketEntry {
  timestamps: number[];
}

export function createRateLimiter({ limit, windowMs }: RateLimiterOptions) {
  const store = new Map<string, BucketEntry>();
  let lastCleanup = Date.now();

  const cleanup = (now: number) => {
    if (now - lastCleanup < windowMs) return;
    lastCleanup = now;
    const cutoff = now - windowMs;
    for (const [key, entry] of store.entries()) {
      const valid = entry.timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        store.delete(key);
      } else {
        entry.timestamps = valid;
      }
    }
  };

  return {
    check(identifier: string): RateLimitResult {
      const now = Date.now();
      cleanup(now);

      const cutoff = now - windowMs;
      const existing = store.get(identifier)?.timestamps ?? [];
      const recent = existing.filter((ts) => ts > cutoff);

      if (recent.length >= limit) {
        const oldest = recent[0] ?? now;
        const resetAt = oldest + windowMs;
        const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
        store.set(identifier, { timestamps: recent });
        return {
          allowed: false,
          limit,
          remaining: 0,
          resetAt,
          retryAfterSeconds
        };
      }

      recent.push(now);
      store.set(identifier, { timestamps: recent });

      const oldest = recent[0] ?? now;
      const resetAt = oldest + windowMs;
      return {
        allowed: true,
        limit,
        remaining: Math.max(0, limit - recent.length),
        resetAt,
        retryAfterSeconds: 0
      };
    }
  };
}

export function getClientIdentifier(headers: Headers | Record<string, string | string[] | undefined>): string {
  const readHeader = (name: string): string | undefined => {
    if (headers instanceof Headers) {
      return headers.get(name) ?? undefined;
    }
    const val = headers[name] ?? headers[name.toLowerCase()];
    return Array.isArray(val) ? val[0] : val;
  };

  const forwardedFor = readHeader("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  return readHeader("x-real-ip")?.trim() || "unknown-client";
}

export const publicApiLimiter = createRateLimiter({ limit: 100, windowMs: 60 * 1000 });
export const authApiLimiter = createRateLimiter({ limit: 5, windowMs: 5 * 60 * 1000 });
