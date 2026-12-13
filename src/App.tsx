import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { buttonSecondary } from './components/ui/classes.ts'
import { HomePage } from './pages/HomePage.tsx'
import { ProjectDetailsPage } from './pages/ProjectDetailsPage.tsx'

function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
        Page not found
      </p>
      <h1 className="mt-4 font-serif text-4xl tracking-tight text-white sm:text-5xl">
        This page isn&apos;t here.
      </h1>
      <Link to="/" className={`mt-8 w-fit ${buttonSecondary}`}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  )
}

function RouteScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (target) {
        target.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      } else if (pathname !== '/') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (!hash) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash, pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <RouteScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
