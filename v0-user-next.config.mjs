/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  // GitHub Pages needs to know the repository name for proper path handling
  // Replace 'code-diff-checker' with your actual repository name
  basePath: '/code-diff-checker',
  images: {
    unoptimized: true,
  },
  // This ensures that assets are properly referenced in GitHub Pages
  assetPrefix: '/code-diff-checker/',
};

export default nextConfig;

