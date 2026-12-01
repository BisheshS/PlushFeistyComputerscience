import Link from 'next/link'
import styles from '../styles/SiteFooter.module.css'

type Props = {
  /** Show the Flip legal links (Flip pages only). */
  flip?: boolean
  /** Show these app legal links instead (any app page). Wins over `flip`. */
  legal?: { privacy: string; terms: string }
}

const SiteFooter = ({ flip = false, legal }: Props) => {
  const links = legal ?? (flip ? { privacy: '/flip/privacy', terms: '/flip/terms' } : undefined)
  return (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <p className={styles.mark}>
        <span aria-hidden="true">©</span>
        <span className="sr-only">Copyright</span> 2026{' '}
        <Link href="/" className="u-link">puchka</Link>
      </p>
      <nav className={styles.links} aria-label="Footer">
        {links ? (
          <>
            <Link className="u-link" href={links.privacy}>Privacy Policy</Link>
            <Link className="u-link" href={links.terms}>Terms of Use</Link>
          </>
        ) : (
          <>
            <Link className="u-link" href="/flip">Flip</Link>
            <a className="u-link" href="https://fleetapp.in/">Fleet</a>
            <Link className="u-link" href="/contact">Contact</Link>
          </>
        )}
      </nav>
    </div>
  </footer>
  )
}

export default SiteFooter
