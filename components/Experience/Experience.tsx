import DecoCircle from '@/components/DecoCircle/DecoCircle'
import styles from './Experience.module.css'

const JOBS = [
  {
    period: 'Jun 2025 – Present\nChennai, India',
    role: 'Software Development Engineer',
    company: 'Kriyadocs',
    bullets: [
      'SSO login with Redis session caching and secure authentication validation',
      'Structured data extraction into XML workflows — 90% processing efficiency gain',
      'React.js components for internal tools — 70% increase in dev speed',
      'Resolved production issues across frontend, backend, and XML rendering layers',
    ],
  },
  {
    period: 'Apr 2024 – May 2025\nChennai, India',
    role: 'Software Engineering Intern',
    company: 'Kriyadocs',
    bullets: [
      'Frontend modules in React.js for production tools',
      'XML-to-JSON converter for structured data processing',
      'Automated regression workflows using Playwright',
      'Docker-based dev and testing environments',
    ],
  },
]

export default function Experience() {
  return (
    <section className={styles.section} id="experience">
      <DecoCircle variant="mixed" size={80} top={24}   left={32} />
      <DecoCircle variant="dot"   size={8}  bottom={32} left={130} />

      <div className={styles.label}>
        <div className={styles.labelText}>Experience</div>
        <div className={styles.labelLine} />
      </div>

      <div className={styles.content}>
        <DecoCircle variant="outline" size={72} top={16}   right={40} />
        <DecoCircle variant="dot"     size={7}  bottom={28} right={128} />

        {JOBS.map(job => (
          <div key={job.role} className={styles.item}>
            <div className={styles.period}>
              <div className={styles.periodText}>{job.period}</div>
            </div>
            <div className={styles.detail}>
              <div className={styles.role}>
                <span className={styles.roleTitle}>{job.role}</span>
                {' — '}
                <span>{job.company}</span>
              </div>
              <div className={styles.bullets}>
                {job.bullets.map(b => (
                  <div key={b} className={styles.bullet}>{b}</div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
