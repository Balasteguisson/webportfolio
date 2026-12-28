import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // English and Spanish have their own root layouts, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
  // Addresses of the previous version of the site.
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/home/career', destination: '/#experience', permanent: true },
      { source: '/home/portfolio', destination: '/#projects', permanent: true },
      { source: '/home/aboutme', destination: '/#about', permanent: true },
      { source: '/home/contact', destination: '/#contact', permanent: true }
    ]
  }
}

export default nextConfig
