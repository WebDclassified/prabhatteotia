import type { ExperienceEntry } from '../content'

/** Roles in date order, with a dotted rule between title and period. */
export function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      {entries.map((e) => (
        <div key={e.title} className="flex flex-col gap-1">
          <div className="flex flex-col sm:flex-row sm:items-end sm:gap-2">
            <span className="text-lead">{e.title.toUpperCase()}</span>
            <span className="leader hidden sm:block" aria-hidden="true" />
            <span className="shrink-0 text-body text-ph-dim">{e.period}</span>
          </div>
          <p className="m-0 text-body text-ph-dim">{e.org}</p>
          <ul className="m-0 mt-1 flex list-none flex-col gap-0.5 p-0 text-body">
            {e.points.map((pt) => (
              <li key={pt} className="m-0 flex gap-2">
                <span aria-hidden="true" className="text-ph-dim">
                  &gt;
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
