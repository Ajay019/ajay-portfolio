'use client'
import React, { useRef } from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'
import DecoCircle from '@/components/DecoCircle/DecoCircle'
import styles from './Hero.module.css'

export default function Hero() {
  const ctaRef = useRef<HTMLAnchorElement>(null)
  useMagnetic(ctaRef)

  return (
    <section className={styles.hero} id="hero">
      <DecoCircle variant="ghost"   size={300} top={-80}  right={-40} />
      <DecoCircle variant="outline" size={60}  bottom={32} right={280} />
      <DecoCircle variant="dot"     size={8}   top={64}   right={260} />

      <div className={styles.text}>
        <div className={styles.pre}>Hi, my name is</div>
        <div className={styles.name}>M. Ajay.</div>
        <div className={styles.sub}>I build things for the web.</div>
        <div className={styles.desc}>
          Software Engineer at <span>Kriyadocs</span> —
          React, Node.js, automation pipelines, and XML workflows.
          Passionate about scalable software and machine learning.
        </div>
        <a ref={ctaRef as React.RefObject<HTMLAnchorElement>} href="#projects" className={styles.cta} data-hoverable>View My Projects →</a>
      </div>

      <div className={styles.avatarWrap} aria-hidden="true">
        <div className={styles.avatarRing} />
        <div className={styles.avatar} data-hoverable>
          <div className={styles.avatarInner}>
            <div className={styles.silhouette}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="12" r="7" fill="rgba(100,255,218,0.6)" />
                <path d="M4 34c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="rgba(100,255,218,0.6)" strokeWidth="2" fill="none" />
              </svg>
            </div>
            <div className={styles.avatarLabel}>your photo here</div>
          </div>
        </div>
      </div>
    </section>
  )
}
