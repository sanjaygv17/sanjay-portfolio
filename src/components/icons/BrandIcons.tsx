import type { SVGProps } from 'react'
import type { SocialPlatform } from '../../types/portfolio.ts'

type IconProps = SVGProps<SVGSVGElement>

function GitHubIcon({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="currentColor"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  )
}

function LinkedInIcon({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.46c.98 0 1.77-.78 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"
      />
    </svg>
  )
}

function LeetCodeIcon({ className = 'size-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="currentColor"
        d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.28 5.28 0 0 0-1.498 2.795 5.19 5.19 0 0 0 .49 3.22c.39.73.97 1.34 1.7 1.78l2.59 1.52c.41.24.66.68.66 1.16v.2c0 .82.67 1.49 1.5 1.49h.2c.83 0 1.5-.67 1.5-1.5v-.2c0-.4.16-.78.44-1.06l4.13-4.13a1.5 1.5 0 0 0 0-2.12l-4.13-4.13a1.5 1.5 0 0 1-.44-1.06V8.2c0-.4-.16-.78-.44-1.06L8.9 5.2l4.15-4.47A1.374 1.374 0 0 0 13.483 0Zm7.33 13.01H10.67c-.7 0-1.27.6-1.27 1.34s.57 1.35 1.27 1.35h10.14c.7 0 1.27-.6 1.27-1.35s-.57-1.34-1.27-1.34Z"
      />
    </svg>
  )
}

export function BrandIcon({
  platform,
  ...props
}: IconProps & { platform: SocialPlatform }) {
  if (platform === 'GitHub') return <GitHubIcon {...props} />
  if (platform === 'LinkedIn') return <LinkedInIcon {...props} />
  return <LeetCodeIcon {...props} />
}
