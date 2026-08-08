/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'
const isGitHubPagesBuild = process.env.DEPLOY_TARGET === 'github-pages'
const repoName = 'timbersouq'

const nextConfig = {
  output: 'export',
  basePath: isProd && isGitHubPagesBuild ? `/${repoName}` : '',
  assetPrefix: isProd && isGitHubPagesBuild ? `/${repoName}/` : undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
