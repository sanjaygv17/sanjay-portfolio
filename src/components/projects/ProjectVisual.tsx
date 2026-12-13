import { useState } from 'react'
import { markFromTitle } from '../../lib/format.ts'
import type { ProjectCategory } from '../../types/portfolio.ts'

type ProjectVisualProps = {
  title: string
  category: ProjectCategory
  image?: string
  className?: string
}

export function ProjectVisual({
  title,
  category,
  image,
  className = 'h-48',
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(image) && !failed

  if (showImage && image) {
    return (
      <img
        src={image}
        alt={title}
        className={`w-full rounded-xl object-cover ${className}`}
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/[0.06] bg-ink ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 88% 8%, rgba(59,130,246,0.32), transparent 42%), linear-gradient(165deg, rgba(255,255,255,0.05), transparent 42%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="relative flex h-full flex-col justify-between p-5">
        <p className="text-[11px] font-medium tracking-[0.18em] text-blue-200/80 uppercase">
          {category}
        </p>
        <p className="font-serif text-5xl tracking-tight text-white/90">
          {markFromTitle(title)}
        </p>
      </div>
    </div>
  )
}
