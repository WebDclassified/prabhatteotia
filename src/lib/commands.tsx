import type { ReactNode } from 'react'

import { Leader } from '../components/Leader'
import { TLink } from '../components/TLink'
import { commands, experience, leadership, now, phosphors, profile, projects, skills, type Phosphor } from '../content'

// The shell behind the home-page prompt. `parse` names what a line is;
// `effect` (run once, on submit) changes settings or navigates; `Output` is
// pure, so a saved session re-renders the same after a reload.

export type Parsed =
  | { kind: 'command'; name: string; arg: string }
  | { kind: 'unknown'; name: string }

const NAMES = new Set(commands.map((c) => c.name))
const PAGES = ['home', 'projects', 'about', 'resume'] as const
const PROJECT_IDS = projects.map((p) => p.id)

const COPY: Record<string, { label: string; value: string }> = {
  email: { label: 'EMAIL', value: profile.email },
  github: { label: 'GITHUB', value: profile.github },
  linkedin: { label: 'LINKEDIN', value: profile.linkedin },
}

export function parse(input: string): Parsed {
  const text = input.trim()
  const [head = '', ...rest] = text.split(/\s+/)
  const name = head.toLowerCase()
  if (NAMES.has(name)) return { kind: 'command', name, arg: rest.join(' ').toLowerCase() }
  return { kind: 'unknown', name: head }
}

export type Completion = { base: string; token: string; options: string[] }

/** Tab completion: command names, `open` targets, and `color`/`fx` values. */
export function completions(input: string): Completion | null {
  const trailing = /\s$/.test(input)
  const words = input.replace(/\s+$/, '').split(/\s+/).filter(Boolean)
  const token = trailing ? '' : (words.pop() ?? '')
  const base = words.length ? `${words.join(' ')} ` : ''
  const head = words[0]?.toLowerCase()
  let options: string[]
  if (!head) options = commands.map((c) => c.name)
  else if (head === 'open') options = [...PAGES, ...PROJECT_IDS]
  else if (head === 'color') options = phosphors.map((p) => p.id)
  else if (head === 'fx') options = ['on', 'off']
  else if (head === 'copy') options = Object.keys(COPY)
  else return null
  const lower = token.toLowerCase()
  return { base, token, options: options.filter((o) => o.startsWith(lower)) }
}

export type Effects = {
  setPhosphor: (p: Phosphor) => void
  setFx: (on: boolean) => void
  navigate: (to: string) => void
  clear: () => void
  openShortcuts: () => void
  openSignal: () => void
  notify: (text: string) => void
}

/** Side effect for a line. Returns false when the line should not be logged. */
export function effect(p: Parsed, fx: Effects): boolean {
  if (p.kind !== 'command') return true
  switch (p.name) {
    case 'color':
      if (phosphors.some((x) => x.id === p.arg)) fx.setPhosphor(p.arg as Phosphor)
      return true
    case 'fx':
      if (p.arg === 'on' || p.arg === 'off') fx.setFx(p.arg === 'on')
      return true
    case 'open': {
      const page = p.arg as (typeof PAGES)[number]
      if (PAGES.includes(page)) {
        fx.navigate(page === 'home' ? '/' : `/${page}`)
        return false
      }
      if (PROJECT_IDS.includes(p.arg)) {
        fx.navigate(`/projects/${p.arg}`)
        return false
      }
      return true
    }
    case 'resume':
      fx.navigate('/resume')
      return false
    case 'copy': {
      const target = COPY[p.arg]
      if (!target) return true
      navigator.clipboard.writeText(target.value).then(
        () => fx.notify(`${target.label} COPIED`),
        () => fx.notify('CLIPBOARD BLOCKED'),
      )
      return true
    }
    case 'clear':
      fx.clear()
      return false
    case 'shortcuts':
      fx.openShortcuts()
      return true
    case 'signal':
      fx.openSignal()
      return true
    default:
      return true
  }
}

const Err = ({ children }: { children: ReactNode }) => <p className="m-0">! {children}</p>
const Dim = ({ children }: { children: ReactNode }) => <p className="m-0 text-ph-dim">{children}</p>

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="focus-ring underline decoration-ph-faint decoration-2 underline-offset-4 hover:decoration-ph"
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  )
}

export function Output({ input }: { input: string }) {
  const p = parse(input)
  if (p.kind === 'unknown') {
    return (
      <Err>
        COMMAND NOT FOUND: {p.name.toLowerCase()}. TYPE HELP FOR THE LIST.
      </Err>
    )
  }
  switch (p.name) {
    case 'help':
      return (
        <div className="grid gap-x-6 sm:grid-cols-2">
          {commands.map((c) => (
            <Leader key={c.name} right={<span className="text-ph-dim">{c.text}</span>}>
              {c.usage ?? c.name}
            </Leader>
          ))}
        </div>
      )
    case 'whoami':
      return (
        <div className="flex flex-col gap-1">
          <p className="m-0">{profile.name} / {profile.role}</p>
          {profile.bio.map((l) => (
            <Dim key={l}>{l}</Dim>
          ))}
        </div>
      )
    case 'projects':
      return (
        <div className="flex flex-col gap-0.5">
          {projects.map((pr) => (
            <Leader key={pr.id} right={<span className="text-ph-dim">{pr.year} · {pr.stack[0]}</span>}>
              {pr.number} {pr.title.toUpperCase()} <span className="text-ph-dim">/ {pr.category.split(' · ')[0]}</span>
            </Leader>
          ))}
          <Dim>
            FULL RECORD: <TLink to="/projects">OPEN PROJECTS [P]</TLink>
          </Dim>
        </div>
      )
    case 'experience':
      return (
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            {experience.map((e) => (
              <Leader key={e.title} right={<span className="text-ph-dim">{e.period}</span>}>
                {e.title.toUpperCase()} <span className="text-ph-dim">/ {e.org}</span>
              </Leader>
            ))}
          </div>
          <Dim>LEADERSHIP</Dim>
          <div className="flex flex-col gap-0.5">
            {leadership.map((e) => (
              <Leader key={e.title} right={<span className="text-ph-dim">{e.period}</span>}>
                {e.title.toUpperCase()} <span className="text-ph-dim">/ {e.org}</span>
              </Leader>
            ))}
          </div>
          <Dim>
            DETAIL: <TLink to="/about">OPEN ABOUT [A]</TLink>
          </Dim>
        </div>
      )
    case 'skills':
      return (
        <div className="flex flex-col gap-2">
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 p-0 sm:grid-cols-3">
            {skills.map((s) => (
              <li key={s} className="m-0">
                [ {s.toUpperCase()} ]
              </li>
            ))}
          </ul>
          <Dim>PRIMARY, REPEATED TECHNOLOGIES — NOT A PROFICIENCY LADDER.</Dim>
        </div>
      )
    case 'contact':
      return (
        <div className="flex flex-col gap-0.5">
          <Leader right={<Ext href={`mailto:${profile.email}`}>MAIL</Ext>}>EMAIL</Leader>
          <Leader right={<Ext href={profile.linkedin}>OPEN</Ext>}>LINKEDIN</Leader>
          <Leader right={<Ext href={profile.github}>OPEN</Ext>}>GITHUB / WEBDCLASSIFIED</Leader>
          <Leader right={<Ext href={profile.resume}>OPEN</Ext>}>RESUME</Leader>
        </div>
      )
    case 'resume':
      return (
        <p className="m-0">
          RESUME: <TLink to="/resume">OPEN IN THIS TERMINAL</TLink>{' '}
          <span className="text-ph-dim">/</span> <Ext href={profile.resume}>DRIVE COPY</Ext>
        </p>
      )
    case 'now':
      return (
        <div className="flex flex-col gap-0.5">
          <Dim>STATUS / AS OF 2026</Dim>
          {now.map((line) => (
            <p key={line} className="m-0">
              {line}
            </p>
          ))}
        </div>
      )
    case 'copy':
      if (COPY[p.arg]) return <p className="m-0">{COPY[p.arg].label} COPIED TO THE CLIPBOARD.</p>
      return <Err>USAGE: copy [{Object.keys(COPY).join('|')}]</Err>
    case 'color':
      if (phosphors.some((x) => x.id === p.arg)) return <p className="m-0">COLOR SET TO {p.arg.toUpperCase()}.</p>
      return <Err>USAGE: color [{phosphors.map((x) => x.id).join('|')}]</Err>
    case 'fx':
      if (p.arg === 'on' || p.arg === 'off') return <p className="m-0">SCANLINES AND FLICKER {p.arg.toUpperCase()}.</p>
      return <Err>USAGE: fx [on|off]</Err>
    case 'open':
      return <Err>USAGE: open [{PAGES.join('|')}|&lt;project&gt;]</Err>
    case 'shortcuts':
      return <Dim>SHORTCUT LIST OPENED. PRESS ESC TO CLOSE IT.</Dim>
    case 'signal':
      return <Dim>SIGNAL RECEIVED.</Dim>
    default:
      return null
  }
}
