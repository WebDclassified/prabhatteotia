import type { ButtonHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  index?: number | string
  label: string
  selected?: boolean
}

const menuItemClass = (selected?: boolean) =>
  cx(
    'focus-ring flex min-h-10 w-full items-center gap-3 px-2 text-left text-lead uppercase leading-none',
    'transition-[background-color,color,scale,box-shadow] duration-[120ms] ease-[var(--ease-crt)]',
    selected
      ? 'bg-ph text-ph-ink [text-shadow:none] shadow-glow-sm active:scale-[0.99]'
      : 'text-ph hover:bg-ph/15 active:scale-[0.99] active:bg-ph/25 active:shadow-glow-sm',
  )

export function MenuItem({ index, label, selected, className, ...rest }: Props) {
  return (
    <button type="button" aria-pressed={selected} className={cx(menuItemClass(selected), className)} {...rest}>
      {index !== undefined && <span className="w-[1.5ch] shrink-0 text-right">{index}</span>}
      <span>{label}</span>
    </button>
  )
}
