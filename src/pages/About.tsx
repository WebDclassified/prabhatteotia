import { Button } from '../components/Button'
import { Frame } from '../components/Frame'
import { PageHeader } from '../components/PageHeader'
import { ProfilePanels } from '../components/ProfilePanels'
import { profile } from '../content'
import { useMeta } from '../lib/useTitle'

export function About() {
  useMeta({
    title: 'About',
    description:
      'About Prabhat Teotia — software developer and creator of Vizquo. IBM GenAI internship, full-stack project work, and leadership at HexClan, LIET.',
  })
  return (
    <Frame wide>
      <PageHeader
        kicker="FILE / PRABHAT TEOTIA"
        title="BUILD / BREAK / REBUILD."
        intro={profile.heroStatement}
        aside={<span className="text-body text-ph-dim">{profile.status}</span>}
      />
      <ProfilePanels
        contactFooter={
          <Button
            variant="fill"
            className="w-full"
            onClick={() => {
              window.location.href = `mailto:${profile.email}`
            }}
          >
            SAY HELLO
          </Button>
        }
      />
    </Frame>
  )
}
