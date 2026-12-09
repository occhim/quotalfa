/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: '(?:www\\.)?quotalfa\\.vercel\\.app|www\\.quotalfa\\.com' }],
        destination: 'https://quotalfa.com/:path',
        permanent: true,
      },
      { source: '/', destination: '/en', permanent: false },
      { source: '/it/blog/budget-50-30-20-stipendio-italiano', destination: '/it/blog/budget-50-30-20-come-adattarlo', permanent: true },
      { source: '/en/blog/50-30-20-budget-rule-italian-salary', destination: '/en/blog/50-30-20-budget-rule-how-to-adapt-it', permanent: true },
    ];
  },
};
