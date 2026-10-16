/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'
const isGitHubPagesBuild = process.env.DEPLOY_TARGET === 'github-pages'
const repoName = 'timbersouq'
const basePath = isProd && isGitHubPagesBuild ? `/${repoName}` : ''

const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: isProd && isGitHubPagesBuild ? `/${repoName}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH || basePath,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
