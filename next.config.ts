import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
  // Suprimir errores de React DevTools con React 19
  reactStrictMode: true,
  // Configuración para React 19
  experimental: {
    reactCompiler: false,
  },
  webpack: (config, { isServer }) => {
    // Ignorar errores de React DevTools en desarrollo
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
