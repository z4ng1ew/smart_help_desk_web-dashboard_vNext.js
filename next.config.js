/** @type {import('next').NextConfig} */
const nextConfig = {
  // Решает проблему с ESM пакетами
  experimental: {
    esmExternals: 'loose',
  },
  // Другие настройки при необходимости
  reactStrictMode: true,
  swcMinify: true,
};

module.exports = nextConfig;
