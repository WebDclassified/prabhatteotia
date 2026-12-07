import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

/** In-app link drawn as terminal text: underline on hover, glow ring on focus. */
export function TLink({ className, children, ...rest }: LinkProps & { children: ReactNode }) {
  return (
    <Link
      viewTransition
      className={cx('link-draw focus-ring underline decoration-ph-faint decoration-2 underline-offset-4 hover:decoration-ph', className)}
      {...rest}
    >
      {children}
    </Link>
  )
}

/** Outbound link; always opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cx(
        'link-draw focus-ring inline-flex min-h-10 items-center underline decoration-ph-faint decoration-2 underline-offset-4 hover:decoration-ph',
        className,
      )}
    >
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
