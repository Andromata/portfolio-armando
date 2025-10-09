'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import styles from './ProgressBar.module.css'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const ProgressBar = () => {
  const [activeSection, setActiveSection] = useState(0)
  const progressBarsRef = useRef<(HTMLDivElement | null)[]>([])

  const sections = [
    { id: 'hero-section', index: 0 },
    { id: 'about-section', index: 1 },
    { id: 'services-section', index: 2 },
  ]

  useEffect(() => {
    // Crear ScrollTriggers para cada sección
    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (!element) return

      ScrollTrigger.create({
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(section.index),
        onEnterBack: () => setActiveSection(section.index),
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (!element) return

    // Smooth scroll hacia la sección
    gsap.to(window, {
      duration: 1,
      scrollTo: {
        y: element,
        offsetY: 0,
      },
      ease: 'power2.inOut',
    })
  }

  return (
    <section className="fixed top-10 left-5 h-20 w-[15px] z-20">
      <div className={styles.progressBars}>
        {sections.map((section, index) => (
          <div
            key={section.id}
            ref={(el) => {
              progressBarsRef.current[index] = el
            }}
            className={`${styles.progressBar} ${
              activeSection === index ? styles.progressBarActive : ''
            }`}
            onClick={() => scrollToSection(section.id)}
            title={`Ir a ${section.id.replace('-section', '')}`}
          />
        ))}
      </div>
    </section>
  )
}

export default ProgressBar