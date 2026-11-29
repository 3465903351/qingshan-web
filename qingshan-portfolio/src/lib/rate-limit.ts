// In-memory limiter: enough for a single Render instance; resets on restart.
const buckets = new Map<string, { count: number; resetAt: number }>();

export function isLimited(key: string, max: number): boolean {
  const bucket = buckets.get(key);
  return !!bucket && bucket.resetAt > Date.now() && bucket.count >= max;
}

export function recordHit(key: string, windowMs: number) {
  const now = Date.now();
  if (buckets.size > 5000) {
    buckets.forEach((value, k) => {
      if (value.resetAt <= now) buckets.delete(k);
    });
    if (buckets.size > 5000) buckets.clear();
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) buckets.set(key, { count: 1, resetAt: now + windowMs });
  else bucket.count += 1;
}

export function clearHits(key: string) {
  buckets.delete(key);
}

export function clientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}
