import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandIcon } from '../icons/BrandIcons.tsx'
import { focusRing } from '../ui/classes.ts'
import { socialLinks } from '../../data/socialLinks.ts'
import { initials } from '../../lib/format.ts'
import { isSectionId, navItems } from '../../lib/nav.ts'
import { profile } from '../../data/profile.ts'

function sectionTo(id: string) {
  return { pathname: '/', hash: `#${id}` }
}

export function Navbar() {
  const { pathname, hash } = useLocation()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(() => {
    const id = window.location.hash.slice(1)
    return isSectionId(id) ? id : 'home'
  })
  const lock = useRef(false)
  const timer = useRef<number | null>(null)
  const mark = initials(profile.name)
  const onHome = pathname === '/'

  useEffect(() => {
    if (!onHome) return
    const id = hash.slice(1)
    if (isSectionId(id)) setActive(id)
  }, [hash, onHome])

  useEffect(() => {
    if (!onHome) return
    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        if (lock.current) return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible && isSectionId(visible.target.id)) {
          setActive(visible.target.id)
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: [0, 0.25, 0.6] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [onHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  function selectSection(id: string) {
    if (isSectionId(id)) setActive(id)
    setOpen(false)
    lock.current = true
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(
      () => {
        lock.current = false
      },
      reduce ? 40 : 1100,
    )
  }

  const current = onHome ? active : null

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          to={sectionTo('home')}
          onClick={() => selectSection('home')}
          className={`flex items-center gap-2.5 rounded-lg ${focusRing}`}
        >
          <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-panel font-serif text-[11px] tracking-wide text-white">
            {mark}
          </span>
          <span className="hidden text-sm font-medium text-zinc-200 sm:inline">
            {profile.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const selected = current === item.id
            return (
              <li key={item.id}>
                <Link
                  to={sectionTo(item.id)}
                  onClick={() => selectSection(item.id)}
                  aria-current={selected ? 'true' : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm transition-colors ${focusRing} ${
                    selected
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {selected ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" />
                  ) : null}
                </Link>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className={`grid size-11 place-items-center rounded-full border border-white/10 text-white lg:hidden ${focusRing}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            className="fixed inset-x-0 top-16 bottom-0 z-50 lg:hidden"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-black/60"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile"
              className="absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col border-l border-white/10 bg-ink px-6 py-8"
              initial={reduce ? { x: 0 } : { x: 24 }}
              animate={{ x: 0 }}
              exit={reduce ? { x: 0 } : { x: 24 }}
              transition={{ duration: reduce ? 0 : 0.22 }}
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const selected = current === item.id
                  return (
                    <li key={item.id}>
                      <Link
                        to={sectionTo(item.id)}
                        onClick={() => selectSection(item.id)}
                        aria-current={selected ? 'true' : undefined}
                        className={`flex min-h-11 items-center rounded-xl px-3 text-lg ${focusRing} ${
                          selected
                            ? 'bg-white/[0.06] text-white'
                            : 'text-zinc-300'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <ul className="mt-auto flex flex-col gap-2 border-t border-white/10 pt-6">
                {socialLinks.map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 ${focusRing}`}
                    >
                      <BrandIcon platform={link.platform} className="size-4" />
                      {link.platform}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
