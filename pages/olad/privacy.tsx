import type { NextPage } from 'next'
import LegalPage, { type LegalApp } from '../../components/flip/LegalPage'
import { oladPrivacy } from '../../lib/oladLegal'
import { OLAD_PRIVACY_PATH, OLAD_TERMS_PATH } from '../../lib/olad'

const app: LegalApp = { name: 'OLAD', href: '/olad', mark: 'OLAD', privacyHref: OLAD_PRIVACY_PATH, termsHref: OLAD_TERMS_PATH }

const Page: NextPage = () => (
  <LegalPage
    doc={oladPrivacy}
    app={app}
    description="OLAD Privacy Policy: no account, no server, nothing collected. Your lines stay on your iPhone."
  />
)

export default Page
