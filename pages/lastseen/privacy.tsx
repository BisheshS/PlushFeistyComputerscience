import type { NextPage } from 'next'
import LegalPage, { type LegalApp } from '../../components/flip/LegalPage'
import { lastseenPrivacy } from '../../lib/lastseenLegal'
import { LASTSEEN_PRIVACY_PATH, LASTSEEN_TERMS_PATH } from '../../lib/lastseen'

const app: LegalApp = { name: 'Last Seen', href: '/lastseen', mark: 'LAST SEEN', privacyHref: LASTSEEN_PRIVACY_PATH, termsHref: LASTSEEN_TERMS_PATH }

const Page: NextPage = () => (
  <LegalPage
    doc={lastseenPrivacy}
    app={app}
    description="Last Seen Privacy Policy: no account, no ads, no tracking. Progress stays on your iPhone; anonymous usage counts go to TelemetryDeck and purchase checks to RevenueCat."
  />
)

export default Page
