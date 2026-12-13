import { useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile.ts'
import { initials } from '../../lib/format.ts'
import { navItems } from '../../lib/nav.ts'
import { buttonSecondary, focusRing } from '../ui/classes.ts'

export function Footer() {
  const reduce = useReducedMotion()
  const footerRef = useRef<HTMLElement>(null)
  const year = new Date().getFullYear()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 320)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 320)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const node = footerRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry?.isIntersecting ?? false)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function scrollTop() {
    const behavior = reduce ? 'auto' : 'smooth'
    window.scrollTo({ top: 0, behavior })
    document.getElementById('content')?.focus({ preventScroll: true })
  }

  const showFixed = scrolled && !footerVisible

  return (
    <footer ref={footerRef} className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-3xl tracking-tight text-white">
              {initials(profile.name)}
            </p>
            <p className="mt-2 text-sm text-zinc-400">{profile.name}</p>
            <p className="mt-1 text-sm text-zinc-500">
              © {year} {profile.name}. All rights reserved.
            </p>
          </div>
          <button type="button" onClick={scrollTop} className={buttonSecondary}>
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={{ pathname: '/', hash: `#${item.id}` }}
                className={`text-sm text-zinc-500 transition-colors hover:text-zinc-200 ${focusRing}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {showFixed ? (
        <button
          type="button"
          onClick={scrollTop}
          aria-label="Back to top"
          className={`fixed right-5 bottom-5 z-30 grid size-11 place-items-center rounded-full border border-white/15 bg-panel text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] ${focusRing}`}
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </footer>
  )
}
