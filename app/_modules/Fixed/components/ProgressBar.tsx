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
    { id: 'services-section', index: 1 },
    { id: 'gallery-section', index: 2 },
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
    let scrollTarget

    if (sectionId === 'hero-section') {
      // Hero: ir al inicio absoluto de la página
      scrollTarget = 0
    } else if (sectionId === 'services-section') {
      // Services: ir exactamente donde termina hero (bottom de hero = top del viewport)
      const heroElement = document.getElementById('hero-section')
      if (heroElement) {
        const heroRect = heroElement.getBoundingClientRect()
        const heroBottom = window.scrollY + heroRect.bottom
        scrollTarget = heroBottom
      } else {
        return
      }
    } else if (sectionId === 'gallery-section') {
      // Gallery: ir al inicio de la sección
      const element = document.getElementById(sectionId)
      if (element) {
        scrollTarget = element.offsetTop
      } else {
        return
      }
    } else {
      return
    }

    // Smooth scroll hacia la posición calculada
    gsap.to(window, {
      duration: 1,
      scrollTo: scrollTarget,
      ease: 'power2.inOut',
    })
  }

  return (
    <div className="fixed top-[50%] left-[10px] translate-y-[-50%] z-50 hidden md:block">
      <div className={styles.progressBarContainer}>
        <section className={styles.progressBars}> 
        {sections.map((section, index) => (
          <div
            key={section.id}
            ref={(el) => {
              progressBarsRef.current[index] = el
            }}
            className={`${styles.progressBar} ${activeSection === index ? styles.progressBarActive : ''
              }`}
            onClick={() => scrollToSection(section.id)}
            title={`Ir a ${section.id.replace('-section', '')}`}
          />
        ))}
        </section>
      </div>
    </div>
  )
}

export default ProgressBar