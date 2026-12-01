import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // ~10 KB of CSS in the HTML instead of two render-blocking requests
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
