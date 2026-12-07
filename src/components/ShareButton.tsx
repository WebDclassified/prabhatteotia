import { useTerminal } from '../lib/terminal'
import { Button } from './Button'

/**
 * Share this page: the native sheet where the browser has one, otherwise the
 * URL goes to the clipboard. Feedback is the terminal toast.
 */
export function ShareButton({ label = 'SHARE' }: { label?: string }) {
  const { notify } = useTerminal()

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url })
        return
      } catch (err) {
        // A dismissed sheet is not an error; anything else falls back to a copy.
        if (err instanceof DOMException && err.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      notify('LINK COPIED')
    } catch {
      notify('COULD NOT COPY')
    }
  }

  return (
    <Button size="sm" onClick={share}>
      {label}
    </Button>
  )
}
