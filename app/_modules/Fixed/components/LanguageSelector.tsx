"use client"

import { useLocale } from "next-intl"
import { routing } from "@/i18n/routing"
import { useRouter } from "next/navigation"
import styles from "./LanguageSelector.module.css"
import { useState, useRef, useEffect } from "react"

const LanguageSelector = ({ className }: { className?: string }) => {
  const locale = useLocale()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLanguageChange = (language: string) => {
    router.push(`/${language}`)
    setIsOpen(false)
  }

  return (
    <div className={`${styles.selectWrapper} ${className}`} ref={dropdownRef}>
      <button 
        className={styles.selectButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        {locale.toUpperCase()}
        <svg 
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      
      {isOpen && (
        <div className={styles.dropdown}>
          {routing.locales.map((language) => (
            <button
              key={language}
              className={`${styles.option} ${language === locale ? styles.optionActive : ''}`}
              onClick={() => handleLanguageChange(language)}
            >
              {language.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  )
};

export default LanguageSelector;