import { Frame } from '../components/Frame'
import { PageHeader } from '../components/PageHeader'
import { Panel } from '../components/Panel'
import { ProjectRecord } from '../components/ProjectRecord'
import { Tag } from '../components/Tag'
import { TLink } from '../components/TLink'
import { projects, statusLabels } from '../content'
import { useMeta } from '../lib/useTitle'

export function Projects() {
  useMeta({
    title: 'Projects',
    description:
      'Six builds and their case files: Vizquo, Qupay, Hilo, Medium Blog, Block Swap and Wallet App — repositories and live demos included.',
  })
  return (
    <Frame wide>
      <PageHeader
        kicker="ARCHIVE / 06 ENTRIES"
        title="PROJECTS."
        intro="From a blank repo to production. Every entry links to its own case file and live repository."
        aside={<span className="hidden text-body text-ph-dim sm:inline">BUILD / BREAK / REBUILD</span>}
      />

      <div className="flex flex-col gap-5">
        {projects.map((p) => (
          <Panel
            as="article"
            key={p.id}
            className="reveal"
            title={
              <>
                <span className="text-ph-dim">{p.number} /</span>{' '}
                <TLink to={`/projects/${p.id}`}>{p.title.toUpperCase()}</TLink>
              </>
            }
            aside={
              <span className="text-body text-ph-dim">
                {p.year} · {statusLabels[p.status]}
              </span>
            }
          >
            <div className="grid gap-4 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_264px] sm:gap-6">
              <div className="flex min-w-0 flex-col gap-3">
                <p className="m-0 text-lead">{p.summary}</p>
                <ul className="m-0 flex list-none flex-col gap-1 p-0 text-body text-ph-dim">
                  {p.highlights.map((h) => (
                    <li key={h} className="m-0 flex gap-2">
                      <span aria-hidden="true" className="text-ph">
                        +
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <Tag key={s}>{s.toUpperCase()}</Tag>
                  ))}
                </div>
              </div>

              <div className="border-t-2 border-dotted border-ph-faint pt-3 sm:border-l-2 sm:border-t-0 sm:pl-4 sm:pt-0">
                <ProjectRecord project={p} showCaseFile />
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </Frame>
  )
}
