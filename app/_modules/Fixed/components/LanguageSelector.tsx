"use client"

import { useLocale, useTranslations } from "next-intl"
import { routing } from "@/i18n/routing"
import { usePathname, useRouter } from "@/i18n/navigation"
import styles from "./LanguageSelector.module.css"
import { useState, useRef, useEffect, useId } from "react"

const LanguageSelector = ({ className = "" }: { className?: string }) => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const tNav = useTranslations("nav")
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation()
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    dropdownRef.current?.addEventListener("keydown", handleKeyDown)
    const node = dropdownRef.current
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      node?.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const handleLanguageChange = (language: string) => {
    setIsOpen(false)
    // Keep the current route and hash when switching locale.
    const hash = typeof window !== "undefined" ? window.location.hash : ""
    router.replace(`${pathname}${hash}`, { locale: language, scroll: false })
  }

  return (
    <div className={`${styles.selectWrapper} ${className}`} ref={dropdownRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.selectButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label={tNav("language", { locale: locale.toUpperCase() })}
      >
        {locale.toUpperCase()}
        <svg
          aria-hidden="true"
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <ul id={listId} className={styles.dropdown} hidden={!isOpen}>
        {routing.locales.map((language) => (
          <li key={language}>
            <button
              type="button"
              lang={language}
              aria-current={language === locale ? "true" : undefined}
              className={`${styles.option} ${language === locale ? styles.optionActive : ""}`}
              onClick={() => handleLanguageChange(language)}
            >
              {language.toUpperCase()}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
};

export default LanguageSelector;
