import type { HTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/cx'

type Props = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title?: ReactNode
  aside?: ReactNode
  as?: 'section' | 'div' | 'article'
}

/** A bordered region of the screen with an optional title bar. */
export function Panel({ title, aside, as: As = 'section', className, children, ...rest }: Props) {
  return (
    <As className={cx('relative border-2 border-ph-faint', className)} {...rest}>
      {(title || aside) && (
        <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-b-2 border-ph-faint px-3 py-1 text-body">
          <span className="min-w-0">{title}</span>
          {aside && <span className="shrink-0">{aside}</span>}
        </header>
      )}
      {children}
    </As>
  )
}
