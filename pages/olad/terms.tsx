import type { NextPage } from 'next'
import LegalPage, { type LegalApp } from '../../components/flip/LegalPage'
import { oladTerms } from '../../lib/oladLegal'
import { OLAD_PRIVACY_PATH, OLAD_TERMS_PATH } from '../../lib/olad'

const app: LegalApp = { name: 'OLAD', href: '/olad', mark: 'OLAD', privacyHref: OLAD_PRIVACY_PATH, termsHref: OLAD_TERMS_PATH }

const Page: NextPage = () => (
  <LegalPage
    doc={oladTerms}
    app={app}
    description="OLAD Terms of Use: a free journal app by puchka. Your writing is yours."
  />
)

export default Page
