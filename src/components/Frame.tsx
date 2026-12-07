import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Footer } from './Footer'
import { TopBar } from './TopBar'
import { Tube } from './Tube'

/** Page shell: black room, one tube, status line on top, footer below. */
export function Frame({ children, nav = true, wide, className }: { children: ReactNode; nav?: boolean; wide?: boolean; className?: string }) {
  return (
    <div className="flex min-h-svh flex-col justify-center bg-void px-2 py-3 sm:px-6 lg:p-0">
      <Tube
        className={cx(
          // Phone and tablet: a tube sitting in a black room.
          'mx-auto flex w-full flex-col !rounded-[var(--radius-tube-sm)] sm:!rounded-[var(--radius-tube)]',
          wide ? 'max-w-[1180px]' : 'max-w-[1000px]',
          // Laptop and up: the glass is the whole screen.
          'lg:min-h-svh lg:max-w-none lg:!rounded-none',
        )}
        contentClassName="flex min-h-0 flex-1 flex-col gap-3 px-4 py-4 sm:px-10 sm:py-4 lg:px-14"
      >
        <TopBar showNav={nav} />
        <main id="main" tabIndex={-1} className={cx('flex min-w-0 flex-1 flex-col gap-5 outline-none', className)}>
          {children}
        </main>
        <Footer />
      </Tube>
    </div>
  )
}
