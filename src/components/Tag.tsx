import { cx } from '../lib/cx'

export function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cx('inline-flex h-6 items-center border-2 border-ph-dim px-1.5 text-micro leading-none text-ph', className)}>
      {children}
    </span>
  )
}
