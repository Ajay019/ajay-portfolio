import styles from './Nav.module.css'

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Education', 'Contact']

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>&lt;Ajay /&gt;</div>
      <div className={styles.links}>
        {NAV_LINKS.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} className={styles.link} data-hoverable>
            {link}
          </a>
        ))}
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.resumeBtn} data-hoverable>
          Resume
        </a>
      </div>
    </nav>
  )
}
