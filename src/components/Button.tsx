import type { ButtonHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

export type ButtonVariant = 'fill' | 'line' | 'ghost'

const buttonClass = (variant: ButtonVariant = 'line', size: 'sm' | 'md' = 'md') =>
  cx(
    'focus-ring inline-flex items-center justify-center gap-2 uppercase leading-none select-none',
    'transition-[background-color,color,box-shadow,transform,scale,filter] duration-[120ms] ease-[var(--ease-crt)]',
    'disabled:cursor-not-allowed disabled:opacity-50',
    size === 'md' ? 'min-h-10 px-3 text-lead' : 'min-h-10 px-2.5 text-body',
    variant === 'fill' &&
      'bg-ph text-ph-ink [text-shadow:none] shadow-glow-sm enabled:hover:shadow-glow enabled:active:translate-y-px enabled:active:scale-[0.985] enabled:active:brightness-90',
    variant === 'line' &&
      'border-2 border-ph text-ph enabled:hover:bg-ph enabled:hover:text-ph-ink enabled:hover:[text-shadow:none] enabled:active:translate-y-px enabled:active:scale-[0.985]',
    variant === 'ghost' && 'text-ph enabled:hover:bg-ph/15 enabled:active:scale-[0.985] enabled:active:bg-ph/25',
  )

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: 'sm' | 'md'
}

export function Button({ variant = 'line', size = 'md', className, children, disabled, type = 'button', ...rest }: Props) {
  return (
    <button type={type} disabled={disabled} className={cx(buttonClass(variant, size), className)} {...rest}>
      {children}
    </button>
  )
}
