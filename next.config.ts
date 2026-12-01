import type { NextConfig } from 'next';

// Every page is prerendered, so scripts can't get a CSP nonce; the policy limits
// only what doesn't need one.
const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // ~10 KB of CSS in the HTML instead of two render-blocking requests
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  headers: async () => [{ source: '/:path*', headers: SECURITY_HEADERS }],
};

export default nextConfig;
