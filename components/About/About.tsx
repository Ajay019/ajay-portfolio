import DecoCircle from '@/components/DecoCircle/DecoCircle'
import styles from './About.module.css'

const SKILLS = ['React.js', 'Node.js', 'JavaScript', 'Python', 'Docker', 'Machine Learning', 'XML / XSLT', 'Playwright', 'REST APIs']

export default function About() {
  return (
    <section className={styles.section} id="about">
      <DecoCircle variant="outline" size={90} top={24} left={28} />
      <DecoCircle variant="dot"     size={7}  bottom={24} left={148} />

      <div className={styles.label}>
        <div className={styles.labelText}>About</div>
        <div className={styles.labelLine} />
      </div>

      <div className={styles.content}>
        <DecoCircle variant="mixed" size={64} top={12}  right={40} />
        <DecoCircle variant="dot"   size={6}  bottom={20} right={120} />

        <div className={styles.body}>
          <div className={styles.text}>
            I&apos;m a Software Engineer with 2+ years at{' '}
            <a href="https://kriyadocs.com" target="_blank" rel="noopener noreferrer">Kriyadocs</a>, building document automation,
            content processing systems, and internal tooling across the full stack.
            I work across React, Node.js, XML/XSLT pipelines, and Docker day-to-day.
            <br /><br />
            Outside work I&apos;m drawn to machine learning — I&apos;ve built computer vision
            systems and image classifiers, and I&apos;m actively exploring where ML meets
            real-world engineering problems.
          </div>
          <div className={styles.aside}>
            {SKILLS.map(skill => (
              <span key={skill} className={styles.tag}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
