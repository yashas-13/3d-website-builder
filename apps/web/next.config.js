
const nextConfig = {
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
  images: {
    domains: ['cdn.verteal.com'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
    serverComponentsExternalPackages: ['mongodb', 'mongodb-memory-server', 'mongodb-memory-server-core'],
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [...(config.externals || []), 'mongodb', 'mongodb-memory-server', 'mongodb-memory-server-core'];
    }
    return config;
  },
};

module.exports = nextConfig;
