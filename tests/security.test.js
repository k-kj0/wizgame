const { rateLimited } = require('../api/_lib/security');

const req = (ip) => ({ headers: { 'x-forwarded-for': ip } });

describe('rateLimited (in-memory fallback)', () => {
  beforeEach(() => {
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  test('allows requests up to the limit, then blocks', async () => {
    const ip = 'jest-' + Math.random();
    for (let i = 0; i < 3; i++) {
      expect(await rateLimited(req(ip), 3)).toBe(false);
    }
    expect(await rateLimited(req(ip), 3)).toBe(true);
  });

  test('tracks each IP separately', async () => {
    const a = 'jest-a-' + Math.random();
    const b = 'jest-b-' + Math.random();
    expect(await rateLimited(req(a), 1)).toBe(false);
    expect(await rateLimited(req(a), 1)).toBe(true);
    expect(await rateLimited(req(b), 1)).toBe(false);
  });
});
