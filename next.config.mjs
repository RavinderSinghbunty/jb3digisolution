/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Future next/image usage: the image optimizer requires a server; static assets in /public are served as-is.
  images: {
    unoptimized: true,
  },
}

export default nextConfig