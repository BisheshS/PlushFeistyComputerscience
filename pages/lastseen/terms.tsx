import type { NextPage } from 'next'
import LegalPage, { type LegalApp } from '../../components/flip/LegalPage'
import { lastseenTerms } from '../../lib/lastseenLegal'
import { LASTSEEN_PRIVACY_PATH, LASTSEEN_TERMS_PATH } from '../../lib/lastseen'

const app: LegalApp = { name: 'Detective Chat', href: '/lastseen', mark: 'DETECTIVE CHAT', privacyHref: LASTSEEN_PRIVACY_PATH, termsHref: LASTSEEN_TERMS_PATH }

const Page: NextPage = () => (
  <LegalPage
    doc={lastseenTerms}
    app={app}
    description="Detective Chat Terms of Use: the game is fiction, how Detective Chat Pro subscriptions and hint packs work, and Apple's standard EULA."
  />
)

export default Page
