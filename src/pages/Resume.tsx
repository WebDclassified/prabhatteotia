import { Button } from '../components/Button'
import { Frame } from '../components/Frame'
import { PageHeader } from '../components/PageHeader'
import { ProfilePanels } from '../components/ProfilePanels'
import { ShareButton } from '../components/ShareButton'
import { ExternalLink } from '../components/TLink'
import { profile, resumePage } from '../content'
import { useMeta } from '../lib/useTitle'

/** The resume as a page: the same facts as /about, laid out to print or share. */
export function Resume() {
  useMeta({
    title: 'Resume',
    description: 'Print-ready resume for Prabhat Teotia — experience, skills, leadership and contact.',
  })
  return (
    <Frame wide>
      <PageHeader
        kicker={resumePage.kicker}
        title={resumePage.title}
        intro={resumePage.intro}
        aside={<span className="hidden text-body text-ph-dim sm:inline">{profile.role}</span>}
      />

      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <Button variant="fill" onClick={() => window.print()}>
            {resumePage.print}
          </Button>
          <ShareButton label="SHARE" />
          <ExternalLink href={profile.resume}>{resumePage.download}</ExternalLink>
        </div>
        <p className="m-0 text-body text-ph-dim print:hidden">{resumePage.note}</p>
      </div>

      <ProfilePanels bioTitle="SUMMARY" />
    </Frame>
  )
}
