import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  poweredByHeader: false,
  trailingSlash: true,
  images: { unoptimized: true },
  // One root layout per language (app/(en), app/(pt)) needs app/global-not-found.tsx for unmatched URLs.
  experimental: { globalNotFound: true },
};

export default nextConfig;
