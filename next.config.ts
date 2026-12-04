import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Keep static generation within constrained build environments instead of
  // spawning a worker per available CPU and failing with EAGAIN.
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
