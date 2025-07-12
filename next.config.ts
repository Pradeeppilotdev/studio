import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      { protocol: 'https', hostname: 'ccrtindia.gov.in' },
      { protocol: 'https', hostname: 'cdn.pixabay.com' },
      { protocol: 'https', hostname: 'wallpapers.com' },
      { protocol: 'https', hostname: 'www.tun.com' },
      { protocol: 'https', hostname: 'www.dsc.du.ac.in' },
      { protocol: 'https', hostname: 'ctl.wustl.edu' },
      { protocol: 'https', hostname: 'i.pinimg.com' },
      { protocol: 'https', hostname: 'www.wgtn.ac.nz' },
    ],
  },
};

export default nextConfig;
