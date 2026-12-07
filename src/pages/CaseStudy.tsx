import { useParams } from 'react-router'

import { Frame } from '../components/Frame'
import { PageHeader } from '../components/PageHeader'
import { Panel } from '../components/Panel'
import { ProjectRecord } from '../components/ProjectRecord'
import { ShareButton } from '../components/ShareButton'
import { Tag } from '../components/Tag'
import { TLink } from '../components/TLink'
import { caseStudy, projects, statusLabels } from '../content'
import { useMeta } from '../lib/useTitle'
import { NotFoundBody } from './NotFound'

/** One project as a standalone, shareable case file. */
export function CaseStudy() {
  const { id } = useParams()
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]
  const total = String(projects.length).padStart(2, '0')

  useMeta({
    title: project ? `${project.title} — case file` : '404',
    description: project?.summary,
    index: Boolean(project),
  })

  if (!project) {
    return (
      <Frame>
        <NotFoundBody />
      </Frame>
    )
  }

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const build = [...project.highlights, ...(project.notes ?? [])]

  return (
    <Frame wide>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-body">
        <TLink to="/projects">{caseStudy.allProjects}</TLink>
        <div className="flex items-center gap-3">
          <span className="text-ph-dim">
            {caseStudy.kicker} / {project.number} OF {total}
          </span>
          <ShareButton />
        </div>
      </div>

      <PageHeader
        kicker={project.category}
        title={project.title.toUpperCase()}
        intro={project.summary}
        aside={
          <span className="text-body text-ph-dim">
            {project.year} · {statusLabels[project.status]}
          </span>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-5">
          <Panel className="reveal" title={caseStudy.build} aside={<span className="text-body text-ph-dim">01</span>}>
            <ul className="m-0 flex list-none flex-col gap-1 px-4 py-4 text-body">
              {build.map((item) => (
                <li key={item} className="m-0 flex gap-2">
                  <span aria-hidden="true" className="text-ph">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="reveal" title={caseStudy.stack} aside={<span className="text-body text-ph-dim">02</span>}>
            <div className="flex flex-wrap gap-1.5 px-4 py-4">
              {project.stack.map((s) => (
                <Tag key={s}>{s.toUpperCase()}</Tag>
              ))}
            </div>
          </Panel>
        </div>

        <div className="flex flex-col gap-5">
          <Panel className="reveal" title={caseStudy.record} aside={<span className="text-body text-ph-dim">03</span>}>
            <div className="px-4 py-4">
              <ProjectRecord project={project} showStatus />
            </div>
          </Panel>

          <Panel className="reveal" title={caseStudy.next} aside={<span className="text-body text-ph-dim">04</span>}>
            <div className="flex flex-col px-4 py-3 text-body">
              <TLink to={`/projects/${prev.id}`} className="min-h-10">
                {'< '}
                {prev.number} {prev.title.toUpperCase()}
              </TLink>
              <TLink to={`/projects/${next.id}`} className="min-h-10">
                {'> '}
                {next.number} {next.title.toUpperCase()}
              </TLink>
            </div>
          </Panel>
        </div>
      </div>
    </Frame>
  )
}
