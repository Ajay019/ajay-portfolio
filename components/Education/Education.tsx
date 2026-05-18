import DecoCircle from '@/components/DecoCircle/DecoCircle'
import styles from './Education.module.css'

const CERTS = [
  { name: 'Google Cloud Foundations', org: 'NPTEL' },
  { name: 'Introduction to AI', org: 'Infosys Springboard' },
  { name: 'Python Fundamentals', org: 'Infosys Springboard' },
  { name: 'Data Science Math Skills', org: 'Coursera' },
]

export default function Education() {
  return (
    <section className={styles.section} id="education">
      <DecoCircle variant="filled"  size={56} top={28} left={36} opacity={0.5} />
      <DecoCircle variant="dot"     size={7}  bottom={28} left={140} />

      <div className={styles.label}>
        <div className={styles.labelText}>Education</div>
        <div className={styles.labelLine} />
      </div>

      <div className={styles.content}>
        <DecoCircle variant="outline" size={68} top={16}   right={44} />
        <DecoCircle variant="dot"     size={6}  bottom={20} right={120} />

        <div className={styles.body}>
          <div className={styles.left}>
            <div className={styles.degree}>B.E. Computer Science</div>
            <div className={styles.school}>KCG College of Technology · 2025</div>
            <div className={styles.spec}>Full Stack Specialization</div>
          </div>
          <div className={styles.right}>
            <div className={styles.certList}>
              {CERTS.map(c => (
                <div key={c.name} className={styles.cert}>
                  {c.name} <span className={styles.certOrg}>— {c.org}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
