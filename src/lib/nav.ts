import { useCallback } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate, type NavigateOptions, type To } from 'react-router'

import { prefersReducedMotion } from './motion'

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown
}

type NavigateFn = ReturnType<typeof useNavigate>

/**
 * `useNavigate`, but the glass cross-fades between screens where the browser
 * supports View Transitions. Motion-reduced visitors get a plain navigation,
 * and the build's fallback (`route-in`) covers browsers without support.
 */
export function useAppNavigate(): NavigateFn {
  const navigate = useNavigate()
  const go = useCallback(
    (to: To | number, options?: NavigateOptions) => {
      const doc = document as ViewTransitionDocument
      if (typeof doc.startViewTransition !== 'function' || prefersReducedMotion()) {
        navigate(to as To, options)
        return
      }
      doc.startViewTransition(() => {
        flushSync(() => navigate(to as To, options))
      })
    },
    [navigate],
  )
  return go as NavigateFn
}
