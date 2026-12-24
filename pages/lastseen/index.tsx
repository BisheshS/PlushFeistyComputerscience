import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { Cormorant_Garamond } from 'next/font/google'
import { useRef } from 'react'
import styles from '../../styles/Detective.module.css'
import SiteFooter from '../../components/SiteFooter'
import { gsap, useGSAP, MQ } from '../../lib/motion'
import {
  LASTSEEN_APP_STORE_URL,
  LASTSEEN_PRIVACY_PATH,
  LASTSEEN_SUPPORT_EMAIL,
  LASTSEEN_TERMS_PATH,
} from '../../lib/lastseen'

// Same title type as the App Store pictures.
const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'], display: 'swap' })

// Copy rules (owner): never say what is free, paid or Pro. No IQ or "smarter" claims, no ratings, no counts of
// cases or puzzles, no answers and no culprit.
const puzzles = [
  'Draw the pattern that opens a phone',
  'Fill a sudoku whose row is a password',
  'Find what changed between two photos',
  'Match a muddy shoe print to a sole',
  'Decode a diary with a cipher wheel',
  'Catch the two messages that can’t both be true',
]

const cases = [
  { n: '01', title: 'The Cellar Door', line: 'Theo was three years sober. Why was there alcohol and a sleeping pill in his blood?', alt: 'Cellar stairs with a pool of light at the bottom' },
  { n: '02', title: 'The Cat in the Window', line: 'A woman “moved to Lyon” nine days ago. Her cat is still fed every night.', alt: 'A cat on the sill of a lit window' },
  { n: '03', title: 'The 11:40 Ferry', line: 'A man drove onto the last ferry. Nobody got off with him.', alt: 'A ferry light far out on dark water, seen from a jetty' },
  { n: '04', title: 'Read at 2:03', line: 'Her husband went for a run at 6. His phone says he never left home.', alt: 'An empty, unmade bed in lamp light' },
]

const StoreButton = () => (
  <a className={styles.cta} href={LASTSEEN_APP_STORE_URL} target="_blank" rel="noopener noreferrer" data-cursor="get">
    Download on the App Store <span aria-hidden="true">&rarr;</span>
  </a>
)

const DetectivePage: NextPage = () => {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap
          .timeline({ delay: 0.75 })
          .from('[data-line]', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.12 })
          .from('[data-hero-fade]', { y: 24, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, '-=0.9')
          .from('[data-hero-art]', { y: 60, autoAlpha: 0, duration: 1.4, ease: 'expo.out' }, 0.1)
        gsap.to('[data-hero-art] img', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: root }
  )

  return (
    <div className={styles.container} style={{ '--serif': serif.style.fontFamily } as React.CSSProperties} ref={root}>
      <Head>
        <title>Detective Chat: Murder Mystery | puchka</title>
        <meta
          name="description"
          content="A murder mystery told as a text chat. Read the messages, solve the clues with brain teasers and logic puzzles, and name the killer. For iPhone."
        />
        <meta name="theme-color" content="#15110e" />
        <meta name="apple-itunes-app" content="app-id=6838623537" />
        <link rel="canonical" href="https://puchka.in/lastseen" />
        <meta property="og:title" content="Detective Chat: Murder Mystery" />
        <meta property="og:description" content="A stranger texts you at 2 AM. Every text is a clue. Every clue is a puzzle." />
        <meta property="og:url" content="https://puchka.in/lastseen" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://puchka.in/detective/og.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://puchka.in/detective/og.jpg" />
      </Head>

      <nav className={styles.nav} aria-label="Detective Chat">
        <Link href="/" className={styles.back}>
          <span aria-hidden="true">&larr;</span> puchka
        </Link>
        <a className={styles.navStore} href={LASTSEEN_APP_STORE_URL} target="_blank" rel="noopener noreferrer" data-cursor="get">
          App Store
        </a>
      </nav>

      <main>
        <section className={styles.hero} data-hero>
          <div className={styles.heroCopy}>
            <p className={styles.kicker} data-hero-fade>Detective Chat</p>
            <h1 className={styles.title}>
              <span className="sr-only">Murder mystery</span>
              <span className={styles.mask} aria-hidden="true"><span className={styles.caps} data-line>Murder</span></span>
              <span className={styles.mask} aria-hidden="true"><em data-line>mystery</em></span>
            </h1>
            <p className={styles.lede} data-hero-fade>
              A stranger texts you at 2 AM. Her brother is dead, and the police call it an accident. Read the messages,
              solve the clues, name the killer.
            </p>
            <div data-hero-fade>
              <StoreButton />
            </div>
          </div>
          <div className={styles.heroArt} data-hero-art>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/detective/chat.webp" alt="A phone at 2:14 AM with two messages from an unknown number, in front of a wall of case photos" width={1000} height={1642} />
          </div>
        </section>

        <section className={styles.split} aria-labelledby="puzzles-title">
          <div className={styles.art} data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/detective/puzzles.webp" alt="Three phones with a lock pattern, an alibi clock and a spot-the-change puzzle" width={1000} height={1597} loading="lazy" />
          </div>
          <div className={styles.copy}>
            <h2 id="puzzles-title" className={styles.h2} data-reveal>
              <span className={styles.caps}>Brain</span> <em>teasers</em>
            </h2>
            <p className={styles.body} data-reveal>
              Every text is a clue, and every clue is a puzzle. You work the evidence with your own hands.
            </p>
            <ul className={styles.list} data-reveal>
              {puzzles.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="cases-title">
          <h2 id="cases-title" className={`${styles.h2} ${styles.center}`} data-reveal>
            <span className={styles.caps}>The case</span> <em>files</em>
          </h2>
          <ol className={styles.cases}>
            {cases.map((c) => (
              <li key={c.n} className={styles.case} data-reveal>
                <div className={styles.print}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/detective/case-${c.n}.webp`} alt={c.alt} width={800} height={583} loading="lazy" />
                </div>
                <p className={styles.caseNo}>Case {c.n}</p>
                <h3>{c.title}</h3>
                <p>{c.line}</p>
              </li>
            ))}
          </ol>
          <p className={styles.note} data-reveal>More cases are coming.</p>
        </section>

        <section className={styles.section} aria-labelledby="daily-title">
          <h2 id="daily-title" className={`${styles.h2} ${styles.center}`} data-reveal>
            <span className={styles.caps}>New</span> <em>every day</em>
          </h2>
          <div className={styles.daily}>
            <article className={styles.card} data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/detective/quick-case.webp" alt="A Quick Case on a phone, next to a clock and a calendar" width={900} height={1159} loading="lazy" />
              <div>
                <h3>The Quick Case</h3>
                <p>Three short whodunits a day: easy, medium and hard. Everyone gets the same ones, so you can race a friend.</p>
              </div>
            </article>
            <article className={styles.card} data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/detective/puzzle-gym.webp" alt="The Training Room on two phones, with a brass dumbbell" width={900} height={1159} loading="lazy" />
              <div>
                <h3>The puzzle gym</h3>
                <p>Three short drills a day: sudoku, number sequences, turning patterns and quick math.</p>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.split} aria-labelledby="killer-title">
          <div className={styles.copy}>
            <h2 id="killer-title" className={styles.h2} data-reveal>
              <span className={styles.caps}>Name</span> <em className={styles.red}>the killer</em>
            </h2>
            <p className={styles.body} data-reveal>Weigh the evidence. Make the call. Then see if you were right.</p>
            <div data-reveal>
              <StoreButton />
            </div>
          </div>
          <div className={styles.art} data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/detective/board.webp" alt="The evidence board on a phone, in front of four dark portraits joined by red string" width={1000} height={1597} loading="lazy" />
          </div>
        </section>

        <section className={styles.help} aria-labelledby="help-title">
          <h2 id="help-title" className={styles.h2Small} data-reveal>Help and privacy</h2>
          <dl>
            <div>
              <dt>Questions</dt>
              <dd>
                Email <a href={`mailto:${LASTSEEN_SUPPORT_EMAIL}`}>{LASTSEEN_SUPPORT_EMAIL}</a>.
              </dd>
            </div>
            <div>
              <dt>Your data</dt>
              <dd>
                No account, no ads, no tracking. Your detective name stays on your iPhone. The{' '}
                <Link href={LASTSEEN_PRIVACY_PATH}>Privacy Policy</Link> lists the anonymous data the app sends.
              </dd>
            </div>
            <div>
              <dt>Purchases</dt>
              <dd>
                New iPhone? In the app, open Settings and tap Restore Purchases. To cancel a subscription, open iPhone
                Settings, your name, then Subscriptions. See the <Link href={LASTSEEN_TERMS_PATH}>Terms of Use</Link>.
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <SiteFooter legal={{ privacy: LASTSEEN_PRIVACY_PATH, terms: LASTSEEN_TERMS_PATH }} />
    </div>
  )
}

export default DetectivePage
