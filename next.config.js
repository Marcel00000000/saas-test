/** @type {import('next').NextConfig} */
// Force cache bust - updated 2025-11-29
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['pl', 'en'],
    defaultLocale: 'pl'
  },
  experimental: {
    serverComponentsExternalPackages: ['googleapis', 'nodemailer'],
    outputFileTracingIncludes: {
      '/api/crew/run': ['./lib/crew/**/*'],
      '/api/cron/crew': ['./lib/crew/**/*'],
    },
  },
  webpack: (config, { isServer }) => {
    // Exclude googleapis and nodemailer from client bundles
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        googleapis: false,
        nodemailer: false,
      };
    }
    // Mark these as external on server to prevent bundling
    if (isServer) {
      const existingExternals = Array.isArray(config.externals) ? config.externals : [config.externals];
      config.externals = [
        ...existingExternals,
        'googleapis',
        'nodemailer',
      ];
    }
    return config;
  },
};

module.exports = nextConfig;
