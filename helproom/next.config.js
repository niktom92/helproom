const createNextIntlPlugin = require('next-intl/plugin');

// Указываем правильный путь к нашему файлу request.ts внутри папки i18n
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = withNextIntl(nextConfig);
