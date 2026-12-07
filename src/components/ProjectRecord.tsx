import { statusLabels, type Project } from '../content'
import { Leader } from './Leader'
import { ExternalLink, TLink } from './TLink'

/**
 * The metadata block for a project: role, type, year (and status on its own
 * page), then the links. Shared by the archive and the case files.
 */
export function ProjectRecord({
  project,
  showStatus = false,
  showCaseFile = false,
}: {
  project: Project
  showStatus?: boolean
  showCaseFile?: boolean
}) {
  return (
    <div className="flex flex-col gap-1 text-body">
      <Leader right={<span className="shrink-0 whitespace-nowrap text-right">{project.role}</span>}>ROLE</Leader>
      <Leader right={<span className="shrink-0 whitespace-nowrap text-right">{project.category.split(' · ')[0]}</span>}>
        TYPE
      </Leader>
      <Leader right={<span className="shrink-0">{project.year}</span>}>YEAR</Leader>
      {showStatus && <Leader right={<span className="shrink-0">{statusLabels[project.status]}</span>}>STATUS</Leader>}
      <div className="mt-2 flex flex-col items-start">
        {showCaseFile && <TLink to={`/projects/${project.id}`}>CASE FILE</TLink>}
        <ExternalLink href={project.repository}>REPOSITORY</ExternalLink>
        {project.demo && <ExternalLink href={project.demo}>LIVE DEMO</ExternalLink>}
      </div>
    </div>
  )
}
