/** @type {import('next').NextConfig} */
const nextConfig = {
   async redirects() {
    return [
      {
        source: '/ig',
        destination: '/?utm_source=instagram&utm_medium=bio',
        permanent: false,
      },
      {
        // Holiday lights page retired for now; send old links to all services
        source: '/services/holiday-lights',
        destination: '/services',
        permanent: false,
      },
    ];
  },
  /* config options here */
};

export default nextConfig;
