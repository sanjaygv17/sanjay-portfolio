import type { PointerEvent, ReactNode } from 'react'
import { panel } from './classes.ts'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
}

export function SpotlightCard({
  children,
  className = '',
}: SpotlightCardProps) {
  function updateSpotlight(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty(
      '--pointer-x',
      `${event.clientX - bounds.left}px`,
    )
    event.currentTarget.style.setProperty(
      '--pointer-y',
      `${event.clientY - bounds.top}px`,
    )
  }

  return (
    <div
      className={`spotlight-card ${panel} ${className}`}
      onPointerMove={updateSpotlight}
    >
      {children}
    </div>
  )
}
