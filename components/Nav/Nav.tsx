'use client'
import { useState } from 'react'
import styles from './Nav.module.css'

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Education', 'Contact']

export default function Nav() {
  const [open, setOpen] = useState(false)

  const handleLinkClick = () => setOpen(false)

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Ajay</div>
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
      <button
        className={`${styles.hamburger} ${open ? styles.open : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>
      <div className={`${styles.mobileMenu} ${open ? '' : styles.hidden}`}>
        {NAV_LINKS.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={styles.mobileLink}
            onClick={handleLinkClick}
          >
            {link}
          </a>
        ))}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileLink}
          onClick={handleLinkClick}
        >
          Resume ↗
        </a>
      </div>
    </nav>
  )
}
