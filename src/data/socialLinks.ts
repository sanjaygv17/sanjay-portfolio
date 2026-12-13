import type { SocialLink } from '../types/portfolio.ts'

export const socialLinks = [
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sanjay-g-v-0589b2299',
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/sanjaygv17',
  },
  {
    platform: 'LeetCode',
    url: 'https://leetcode.com/u/sanjaygv17/',
  },
] as const satisfies readonly SocialLink[]
