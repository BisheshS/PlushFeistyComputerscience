import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { useRef, type CSSProperties } from 'react'
import styles from '../../styles/Flip.module.css'
import SiteFooter from '../../components/SiteFooter'
import Magnetic from '../../components/Magnetic'
import { gsap, useGSAP, MQ } from '../../lib/motion'
import {
  OLAD_APP_STORE_URL,
  OLAD_IS_LIVE,
  OLAD_PRIVACY_PATH,
  OLAD_SUPPORT_EMAIL,
  OLAD_TERMS_PATH,
} from '../../lib/olad'

const order = (i: number) => ({ '--i': i } as CSSProperties)

// Honest copy only: no ratings, no made-up numbers.
const steps = [
  { title: 'Write one line', text: 'Every evening OLAD asks one thing: how was today? Answer in a sentence and you are done.' },
  { title: 'Add who, where, how it felt', text: 'If you like. Add as many people and places as you want. Nothing is required.' },
  { title: 'Read your life back', text: 'Search every page, see what you wrote on this day in other years, and watch your year fill with dots.' },
]

const OladPage: NextPage = () => {
  const root = useRef<HTMLDivElement>(null)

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
        <title>OLAD | puchka</title>
        <meta
          name="description"
          content="OLAD is a private one-line-a-day journal for iPhone. No account, no ads, no tracking. Support, privacy and terms."
        />
        <meta name="theme-color" content="#0a0a0c" />
      </Head>

      <nav className={styles.nav} aria-label="OLAD">
        <Link href="/" className={styles.back}>
          <span aria-hidden="true">&larr;</span> puchka
        </Link>
        <span className={styles.navMark} aria-hidden="true">OLAD</span>
        {OLAD_IS_LIVE ? (
          <a
            className={`${styles.soon} ${styles.storeLink}`}
            href={OLAD_APP_STORE_URL}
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
        <section className={styles.hero}>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.title}>
                <span className="sr-only">OLAD. One line a day.</span>
                <span aria-hidden="true">
                  <span className={styles.lineMask}><span data-line>One line</span></span>
                  <span className={styles.lineMask}><span data-line className={styles.hot}>a day.</span></span>
                </span>
              </h1>
              <p className={styles.lede} data-hero-fade>
                A quiet journal for people who do not have time for a journal. Write one line about your day. In a
                month, a year, read your life back.
              </p>
              <p className={styles.heroNote} data-hero-fade>
                Free &middot; Private &middot; No account &middot; iPhone
              </p>
            </div>
          </div>
        </section>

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

        <section className={styles.section} aria-labelledby="data-title">
          <h2 id="data-title" className={styles.h2} data-reveal>Your lines stay on your iPhone</h2>
          <p className={styles.body} data-reveal>
            No account, no server, no ads, no tracking, nothing collected. OLAD is free, with no in-app purchases.
            You can export everything as a file at any time. The{' '}
            <Link className={`${styles.link} u-link`} href={OLAD_PRIVACY_PATH}>Privacy Policy</Link> has the details.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="support-title">
          <h2 id="support-title" className={styles.h2} data-reveal>Support</h2>
          <p className={styles.body}>
            Questions or feedback? Email{' '}
            <a className={`${styles.link} u-link`} href={`mailto:${OLAD_SUPPORT_EMAIL}`}>{OLAD_SUPPORT_EMAIL}</a>.
          </p>
          <p className={styles.body}>
            <strong>Changing phones?</strong> Before you switch, open OLAD &rsaquo; Settings &rsaquo; Export and save
            the file. Import it on the new phone. Your iPhone backup also carries the app&rsquo;s data over.
          </p>
          <p className={styles.body}>
            <strong>No reminder?</strong> Check OLAD &rsaquo; Settings, and iOS Settings &rsaquo; Notifications &rsaquo;
            OLAD. The reminder stays quiet on days you already wrote.
          </p>
          <p className={styles.body}>
            <strong>Write for a past day:</strong> open the Year tab and tap the day.
          </p>

          <div className={styles.rows}>
            <Link className={styles.row} href={OLAD_PRIVACY_PATH} data-cursor="read">
              <span>Privacy Policy</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link className={styles.row} href={OLAD_TERMS_PATH} data-cursor="read">
              <span>Terms of Use</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </section>

        <section className={styles.outro} aria-label="OLAD">
          <Magnetic>
            <a className={styles.cta} href={`mailto:${OLAD_SUPPORT_EMAIL}`} data-cursor="mail">
              Say hi to the team <span aria-hidden="true">&rarr;</span>
            </a>
          </Magnetic>
        </section>
      </main>

      <SiteFooter legal={{ privacy: OLAD_PRIVACY_PATH, terms: OLAD_TERMS_PATH }} />
    </div>
  )
}

export default OladPage
