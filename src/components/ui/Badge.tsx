import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  tone?: 'neutral' | 'accent'
}

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  const toneClass =
    tone === 'accent'
      ? 'border-accent/30 bg-accent/15 text-blue-100'
      : 'border-white/10 bg-white/[0.04] text-zinc-300'

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${toneClass}`}
    >
      {children}
    </span>
  )
}
