import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { useRef, type CSSProperties } from 'react'
import styles from '../../styles/Flip.module.css'
import SiteFooter from '../../components/SiteFooter'
import Magnetic from '../../components/Magnetic'
import { gsap, useGSAP, useTilt, MQ } from '../../lib/motion'
import {
  LASTSEEN_APP_STORE_URL,
  LASTSEEN_IS_LIVE,
  LASTSEEN_PRIVACY_PATH,
  LASTSEEN_SUPPORT_EMAIL,
  LASTSEEN_TERMS_PATH,
} from '../../lib/lastseen'

const order = (i: number) => ({ '--i': i } as CSSProperties)

// Honest copy only: no IQ or "smarter" claims, no ratings, no made-up numbers.
const steps = [
  { title: 'A stranger texts you', text: 'Someone is missing or dead, and they need a detective. The case plays out as a chat.' },
  { title: 'Solve the evidence', text: 'Every clue is a hands-on logic puzzle: draw a lock pattern, fill a grid, line up a shoe print, spot what changed.' },
  { title: 'Name who did it', text: 'Put the facts together and fill in the final deduction. The game only tells you how many you got right.' },
]

const free = [
  'Case 01, the whole case',
  'A new Daily Quick Case every day, in Easy, Medium and Hard',
  'The Training Room: daily logic drills',
  'Easy and Normal modes, 3 free case hints',
]

const proFeatures = ['Every case', 'Unlimited case hints', 'Hard mode', 'The Daily Quick Case archive']

const plans = [
  { name: 'Yearly', price: '$29.99', per: 'per year', note: 'Renews automatically until you cancel.' },
  { name: 'Monthly', price: '$4.99', per: 'per month', note: 'Renews automatically until you cancel.' },
  { name: 'Hint pack', price: '$0.99', per: 'one time', note: '10 case hints. Not a subscription.' },
]

const LastSeenPage: NextPage = () => {
  const root = useRef<HTMLDivElement>(null)
  useTilt(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap
          .timeline({ delay: 0.75 })
          .from('[data-line]', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.09 })
          .from('[data-hero-fade]', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, '-=0.9')
      })
    },
    { scope: root }
  )

  return (
    <div className={styles.container} ref={root}>
      <Head>
        <title>Detective Chat | puchka</title>
        <meta
          name="description"
          content="Detective Chat is a murder-mystery game told as a text chat. Solve each case with hands-on logic puzzles. A free Daily Quick Case every day, and Detective Chat Pro for every case. Pricing, support, privacy and terms."
        />
        <meta name="theme-color" content="#0a0a0c" />
      </Head>

      <nav className={styles.nav} aria-label="Detective Chat">
        <Link href="/" className={styles.back}>
          <span aria-hidden="true">&larr;</span> puchka
        </Link>
        <span className={styles.navMark} aria-hidden="true">DETECTIVE CHAT</span>
        {LASTSEEN_IS_LIVE ? (
          <a
            className={`${styles.soon} ${styles.storeLink}`}
            href={LASTSEEN_APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="get"
          >
            <span className={styles.dot} aria-hidden="true" />
            Download on the App Store
          </a>
        ) : (
          <span className={styles.soon}>
            <span className={styles.dot} aria-hidden="true" />
            Coming soon to the App Store
          </span>
        )}
      </nav>

      <main>
        {/* ---------- Hero ---------- */}
        <section className={styles.hero}>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.title}>
                <span className="sr-only">Detective Chat. A murder mystery in your messages.</span>
                <span aria-hidden="true">
                  <span className={styles.lineMask}><span data-line>Last</span></span>
                  <span className={styles.lineMask}><span data-line className={styles.hot}>seen</span></span>
                  <span className={styles.lineMask}><span data-line>at <span className={styles.cool}>11:02.</span></span></span>
                </span>
              </h1>
              <p className={styles.lede} data-hero-fade>
                A murder mystery told as a text chat. A stranger asks for your help, and every clue is a logic puzzle you
                solve with your hands.
              </p>
              <p className={styles.heroNote} data-hero-fade>
                Free to download &middot; Free Daily Quick Case &middot; iPhone
              </p>
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section className={styles.section} aria-labelledby="how-title">
          <h2 id="how-title" className={styles.h2} data-reveal>How it works</h2>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li className={styles.step} key={s.title} data-reveal style={order(i)}>
                <span className={styles.num}>0{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Free ---------- */}
        <section className={styles.section} aria-labelledby="free-title">
          <h2 id="free-title" className={styles.h2} data-reveal>Free to play</h2>
          <div className={styles.pricing}>
            <div className={styles.pro} data-reveal data-glow>
              <h3>Free</h3>
              <ul>
                {free.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </div>
          <p className={styles.body} data-reveal>
            The Daily Quick Case is a short whodunit with a new puzzle every day. Every player gets the same case on
            the same date.
          </p>
        </section>

        {/* ---------- Pricing ---------- */}
        <section className={styles.section} aria-labelledby="pricing-title">
          <h2 id="pricing-title" className={styles.h2} data-reveal>Detective Chat Pro</h2>
          <p className={styles.body} data-reveal>
            The prices below are US prices. Prices may vary by country, and the App Store shows the price in your local
            currency before you buy. There is no free trial: Case 01 is free to play in full.
          </p>
          <div className={styles.pricing}>
            <div className={styles.pro} data-reveal data-glow>
              <h3>Pro unlocks</h3>
              <ul>
                {proFeatures.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
            <ul className={styles.plans}>
              {plans.map((pl, i) => (
                <li
                  className={`${styles.plan} ${i === 0 ? styles.planFeatured : ''}`}
                  key={pl.name}
                  data-reveal
                  data-tilt
                  data-glow
                  style={order(i)}
                >
                  <strong>{pl.name}</strong>
                  <div className={styles.price}>{pl.price}<small>{pl.per}</small></div>
                  <span className={styles.planNote}>{pl.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.fine} data-reveal>
            Payment is charged to your Apple Account. A subscription renews automatically unless you cancel at
            least 24 hours before the end of the current period. Manage or cancel it in Settings &rsaquo; Apple
            Account &rsaquo; Subscriptions. See the <Link className={`${styles.link} u-link`} href={LASTSEEN_TERMS_PATH}>Terms of Use</Link>.
          </p>
        </section>

        {/* ---------- Privacy ---------- */}
        <section className={styles.section} aria-labelledby="data-title">
          <h2 id="data-title" className={styles.h2} data-reveal>Your progress stays on your iPhone</h2>
          <p className={styles.body} data-reveal>
            No account, no sign-in, no ads, no tracking. Your detective name never leaves your phone. The app sends
            anonymous usage counts (like which puzzles people solve) to TelemetryDeck, and checks purchases with
            RevenueCat. The <Link className={`${styles.link} u-link`} href={LASTSEEN_PRIVACY_PATH}>Privacy Policy</Link> lists
            exactly what they get.
          </p>
        </section>

        {/* ---------- Support ---------- */}
        <section className={styles.section} aria-labelledby="support-title">
          <h2 id="support-title" className={styles.h2} data-reveal>Support</h2>
          <p className={styles.body}>
            Questions or feedback? Email{' '}
            <a className={`${styles.link} u-link`} href={`mailto:${LASTSEEN_SUPPORT_EMAIL}`}>{LASTSEEN_SUPPORT_EMAIL}</a>.
          </p>
          <p className={styles.body}>
            <strong>Manage or cancel a subscription:</strong> Settings &rsaquo; Apple Account &rsaquo; Subscriptions.
          </p>
          <p className={styles.body}>
            <strong>Restore a purchase:</strong> Detective Chat &rsaquo; Settings &rsaquo; Restore Purchases.
          </p>

          <div className={styles.rows}>
            <Link className={styles.row} href={LASTSEEN_PRIVACY_PATH} data-cursor="read">
              <span>Privacy Policy</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link className={styles.row} href={LASTSEEN_TERMS_PATH} data-cursor="read">
              <span>Terms of Use</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </section>

        {/* ---------- Outro ---------- */}
        <section className={styles.outro} aria-label="Detective Chat">
          <p className={styles.outroWord} aria-hidden="true">
            <span className={styles.hot}>WHO</span> <span className={styles.arrow}>→</span>{' '}
            <span className={styles.cool}>DID IT?</span>
          </p>
          <Magnetic>
            <a className={styles.cta} href={`mailto:${LASTSEEN_SUPPORT_EMAIL}`} data-cursor="mail">
              Say hi to the team <span aria-hidden="true">&rarr;</span>
            </a>
          </Magnetic>
        </section>
      </main>

      <SiteFooter legal={{ privacy: LASTSEEN_PRIVACY_PATH, terms: LASTSEEN_TERMS_PATH }} />
    </div>
  )
}

export default LastSeenPage
