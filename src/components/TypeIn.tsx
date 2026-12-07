import type { CSSProperties } from 'react'

import { cx } from '../lib/cx'

/**
 * A headline that types itself in, character by character, once on mount.
 * The real string stays on `aria-label` so assistive tech reads a sentence,
 * not a run of letters; reduced motion shows it whole.
 */
export function TypeIn({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cx('type-in', className)} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={`${i}-${ch}`} aria-hidden="true" style={{ '--c': i } as CSSProperties}>
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </span>
  )
}
