import { describe, expect, it } from 'vitest';
import { resolveSiteUrl } from '@/lib/site-url';

describe('resolveSiteUrl', () => {
  it('prefers SITE_URL and strips the trailing slash', () => {
    expect(resolveSiteUrl({ NODE_ENV: 'production', SITE_URL: 'https://example.org/', VERCEL_URL: 'x.vercel.app' })).toBe(
      'https://example.org',
    );
  });

  it('uses the Vercel production domain in production deployments', () => {
    expect(
      resolveSiteUrl({
        NODE_ENV: 'production',
        VERCEL_ENV: 'production',
        VERCEL_PROJECT_PRODUCTION_URL: 'site.example.org',
        VERCEL_URL: 'site-abc123.vercel.app',
      }),
    ).toBe('https://site.example.org');
  });

  it('uses the deployment URL in Vercel previews', () => {
    expect(
      resolveSiteUrl({
        NODE_ENV: 'production',
        VERCEL_ENV: 'preview',
        VERCEL_PROJECT_PRODUCTION_URL: 'site.example.org',
        VERCEL_URL: 'site-abc123.vercel.app',
      }),
    ).toBe('https://site-abc123.vercel.app');
  });

  it('still fails a production build with no URL at all', () => {
    expect(() => resolveSiteUrl({ NODE_ENV: 'production' })).toThrow(/SITE_URL is not set/);
  });

  it('falls back to localhost in development', () => {
    expect(resolveSiteUrl({ NODE_ENV: 'development' })).toBe('http://localhost:3000');
  });
});
