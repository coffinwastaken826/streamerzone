/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: builds plain HTML files into out/ (works on Vercel
  // and keeps the Hostinger-zip option open).
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
