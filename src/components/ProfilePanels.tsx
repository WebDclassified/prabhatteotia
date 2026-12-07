import type { ReactNode } from 'react'

import { experience, leadership, now, profile, skills } from '../content'
import { ExternalLink } from './TLink'
import { Panel } from './Panel'
import { Tag } from './Tag'
import { Timeline } from './Timeline'

/**
 * The two-column body shared by /about and /resume: bio and roles on the left,
 * skills, status and contact on the right. Only the bio heading and an optional
 * contact footer differ between the two pages.
 */
export function ProfilePanels({ bioTitle = 'BIO', contactFooter }: { bioTitle?: string; contactFooter?: ReactNode }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex flex-col gap-5">
        <Panel className="reveal" title={bioTitle} aside={<span className="text-body text-ph-dim">01</span>}>
          <div className="flex flex-col gap-2 px-4 py-4 text-lead">
            {profile.bio.map((b) => (
              <p key={b} className="m-0 normal-case">
                {b}
              </p>
            ))}
          </div>
        </Panel>

        <Panel className="reveal" title="EXPERIENCE" aside={<span className="text-body text-ph-dim">02</span>}>
          <Timeline entries={experience} />
        </Panel>

        <Panel className="reveal" title="LEADERSHIP" aside={<span className="text-body text-ph-dim">03</span>}>
          <Timeline entries={leadership} />
        </Panel>
      </div>

      <div className="flex flex-col gap-5">
        <Panel className="reveal" title="SKILLS" aside={<span className="text-body text-ph-dim">04</span>}>
          <div className="flex flex-wrap gap-1.5 px-4 py-4">
            {skills.map((s) => (
              <Tag key={s}>{s.toUpperCase()}</Tag>
            ))}
          </div>
        </Panel>

        <Panel className="reveal" title="NOW" aside={<span className="text-body text-ph-dim">05</span>}>
          <div className="flex flex-col gap-1 px-4 py-4 text-body">
            {now.map((line) => (
              <p key={line} className="m-0">
                {line}
              </p>
            ))}
          </div>
        </Panel>

        <Panel className="reveal" title="CONTACT" aside={<span className="text-body text-ph-dim">06</span>}>
          <div className="flex flex-col gap-1 px-4 py-4 text-body">
            <ExternalLink href={`mailto:${profile.email}`}>EMAIL</ExternalLink>
            <ExternalLink href={profile.linkedin}>LINKEDIN</ExternalLink>
            <ExternalLink href={profile.github}>GITHUB</ExternalLink>
            <ExternalLink href={profile.resume}>RESUME</ExternalLink>
            <p className="m-0 mt-2 break-all text-ph-dim">{profile.email}</p>
          </div>
          {contactFooter && <div className="px-4 pb-4">{contactFooter}</div>}
        </Panel>
      </div>
    </div>
  )
}
