import type { NextConfig } from 'next';
import { oldUrlRedirects } from './src/lib/old-urls';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  redirects: () => oldUrlRedirects,
  images: {
    // modern formats, sized per device: light pages on old phones and slow networks
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 2000],
  },
};

export default nextConfig;
