/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/classes', destination: '/art-classes', permanent: true },
      { source: '/classes/creative', destination: '/kids-art-classes', permanent: true },
      { source: '/classes/drawing', destination: '/drawing-classes', permanent: true },
      { source: '/classes/oil-painting', destination: '/painting-classes', permanent: true },
      { source: '/classes/handcraft', destination: '/sewing-classes', permanent: true },
      { source: '/events', destination: '/art-birthday-parties', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    unoptimized: true, // For local images like luna.png
  },
};

module.exports = nextConfig;
