import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The site is deployed to a static host (scong.ca).
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // No image optimization server on a static host: variants are pre-generated
    // by `npm run images` and selected by this loader.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
  },
}

export default nextConfig
