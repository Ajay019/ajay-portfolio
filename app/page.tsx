'use client'
import { useRef } from 'react'
import { useMouseTracker } from '@/hooks/useMouseTracker'
import Nav from '@/components/Nav/Nav'
import Hero from '@/components/Hero/Hero'
import About from '@/components/About/About'
import Experience from '@/components/Experience/Experience'
import Projects from '@/components/Projects/Projects'
import Education from '@/components/Education/Education'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

export default function Page() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useMouseTracker(dotRef, ringRef, spotlightRef)

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <div className="spotlight" ref={spotlightRef} aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
