import { brand, profile } from '../content'
import { useTerminal } from '../lib/terminal'
import { TLink } from './TLink'

export function Footer() {
  const { openOverlay } = useTerminal()
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-body print:hidden">
      <p className="m-0 tracking-[0.08em]">
        <span aria-hidden="true">{'↳'} </span>
        {brand.tagline}
      </p>
      <div className="flex flex-wrap items-center gap-x-4 text-ph-dim">
        <a
          href={`mailto:${profile.email}`}
          className="link-draw inline-flex min-h-10 items-center underline decoration-ph-faint decoration-2 underline-offset-4 hover:decoration-ph lg:min-h-7"
        >
          EMAIL
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="link-draw inline-flex min-h-10 items-center underline decoration-ph-faint decoration-2 underline-offset-4 hover:decoration-ph lg:min-h-7"
        >
          GITHUB
        </a>
        <TLink to="/resume" className="inline-flex min-h-10 items-center lg:min-h-7">
          RESUME
        </TLink>
        <button type="button" onClick={() => openOverlay('shortcuts')} className="link-draw focus-ring min-h-10 lg:min-h-7 underline decoration-ph-faint decoration-2 underline-offset-4 hover:decoration-ph">
          SHORTCUTS [?]
        </button>
      </div>
    </footer>
  )
}
