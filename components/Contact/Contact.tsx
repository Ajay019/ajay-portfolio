'use client'
import { useRef } from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'
import DecoCircle from '@/components/DecoCircle/DecoCircle'
import styles from './Contact.module.css'

export default function Contact() {
  const btnRef = useRef<HTMLAnchorElement>(null)
  useMagnetic(btnRef)

  return (
    <section className={styles.section} id="contact">
      <DecoCircle variant="mixed" size={88} top={50} left={24} transform="translateY(-50%)" />
      <DecoCircle variant="dot"   size={7}  bottom={24} left={148} />

      <div className={styles.label}>
        <div className={styles.labelText}>Contact</div>
        <div className={styles.labelLine} />
      </div>

      <div className={styles.content}>
        <DecoCircle variant="outline" size={80} top={20}   right={44} />
        <DecoCircle variant="dot"     size={8}  bottom={32} right={136} />

        <div className={styles.body}>
          <div className={styles.left}>
            <div className={styles.title}>Get In Touch.</div>
            <div className={styles.desc}>
              Open to product company roles, remote opportunities, and interesting freelance work.
              My inbox is always open.
            </div>
          </div>
          <div className={styles.right}>
            <a ref={btnRef} href="mailto:ajay333mal@gmail.com" className={styles.btn} data-hoverable>
              Say Hello →
            </a>
            <div className={styles.links}>
              <a href="mailto:ajay333mal@gmail.com" className={styles.link} data-hoverable>ajay333mal@gmail.com</a>
              <a href="https://linkedin.com/in/ajaym3002" target="_blank" rel="noopener noreferrer" className={styles.link} data-hoverable>linkedin.com/in/ajaym3002</a>
              <a href="https://github.com/Ajay019" target="_blank" rel="noopener noreferrer" className={styles.link} data-hoverable>github.com/Ajay019</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
