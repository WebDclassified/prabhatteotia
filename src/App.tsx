import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { ShortcutsOverlay, SignalOverlay } from './components/Overlays'
import { Toast } from './components/Toast'
import { useAppNavigate } from './lib/nav'
import { isTypingTarget, overlayOpen } from './lib/motion'
import { TerminalProvider, useTerminal } from './lib/terminal'
import { About } from './pages/About'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Projects } from './pages/Projects'
import { Resume } from './pages/Resume'

/** Keys that work on every screen. Home adds its own (arrows, 1-5, U, /). */
function GlobalKeys() {
  const navigate = useAppNavigate()
  const { cyclePhosphor, fx, setFx, openOverlay } = useTerminal()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (overlayOpen() || isTypingTarget(e)) return
      const go: Record<string, string> = { h: '/', p: '/projects', a: '/about', r: '/resume' }
      const k = e.key.toLowerCase()
      if (go[k]) navigate(go[k])
      else if (k === 'c') cyclePhosphor()
      else if (k === 'f') setFx(!fx)
      else if (k === 'k') openOverlay('signal')
      else if (e.key === '?') openOverlay('shortcuts')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, cyclePhosphor, fx, setFx, openOverlay])
  return null
}

/** New route: back to the top, and hand focus to the new screen's main landmark. */
function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

/** Screens, re-keyed by path so each one fades in instead of snapping. */
function Screens() {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="route-in">
      <Routes>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<CaseStudy />} />
        <Route path="about" element={<About />} />
        <Route path="resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export function App() {
  return (
    <TerminalProvider>
      <BrowserRouter>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-[var(--ph)] focus:px-3 focus:py-2 focus:text-[var(--ph-ink)]">
          SKIP TO CONTENT
        </a>
        <GlobalKeys />
        <RouteEffects />
        <Screens />
        <ShortcutsOverlay />
        <SignalOverlay />
        <Toast />
      </BrowserRouter>
    </TerminalProvider>
  )
}
