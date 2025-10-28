"use client"
import styles from "./Menu.module.css"
import { useMenu } from "../context";
import { useTranslations } from "next-intl";
import LanguageSelector from "./LanguageSelector";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useRef } from "react";
import Linkedin from "@/app/components/icons/Linkedin";
import Whatsapp from "@/app/components/icons/Whatsapp";
import Mail from "@/app/components/icons/Mail";

const Menu = () => {
  const { isMenuOpen, closeMenu } = useMenu();
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const tMenu = useTranslations('menu');

  useGSAP(() => {
    if (!isMenuOpen || !menuItemsRef.current || !nameRef.current) return;

    const menuItems = menuItemsRef.current.querySelectorAll('li a');

    // Animar el nombre
    gsap.fromTo(nameRef.current, {
      y: 100,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
    });

    // Animar los items del menú
    menuItems.forEach((item, index) => {
      const splitText = new SplitText(item, {
        type: "chars,words",
        charsClass: "char",
        wordsClass: "word",
      });

      gsap.from(splitText.chars, {
        yPercent: 100,
        opacity: 0,
        duration: 0.5,
        stagger: 0.02,
        delay: 0.2 + (index * 0.1),
        ease: "power2.out",
      });
    });

  }, { dependencies: [isMenuOpen], revertOnUpdate: true });

  return (
    <div
      className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''} fixed inset-0 bg-black z-50 flex flex-col p-8 justify-center items-start transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
    >
      {/* Botón de cerrar */}
      <button
        onClick={closeMenu}
        className="absolute top-6 right-6 text-white hover:text-lime-600 transition-colors"
        aria-label="Cerrar menú"
      >
        <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="overflow-hidden border-b border-white mb-8 pb-3 w-[70%] gap-3 flex flex-col">
        <span ref={nameRef} className="text-white text-4xl font-light inline-block">Angelo Zar</span>
        <div className="flex flex-row items-center gap-1">
          <button className="linkedin hover:bg-lime-600 rounded-lgtransition-colors">
            <Linkedin width={24} height={24} color="#5A9B7C" />
          </button>
          <Whatsapp width={24} height={24} color="#5A9B7C" />
          <Mail width={24} height={24} color="#5A9B7C" />
        </div>
      </div>

      {/* Contenido del menú */}
      <ul ref={menuItemsRef} className="flex flex-col gap-6 text-3xl font-bold text-left border-b border-white pb-8 mb-8 w-[70%]">
        <li className="overflow-hidden">
          <Link href="/#hero-section" onClick={closeMenu} className="hover:text-lime-600 transition-colors inline-block">
            {tMenu('sections.home')}
          </Link>
        </li>
        <li className="overflow-hidden">
          <Link href="/#services-section" onClick={closeMenu} className="hover:text-lime-600 transition-colors inline-block">
            {tMenu('sections.services')}
          </Link>
        </li>
        <li className="overflow-hidden">
          <Link href="/#about-section" onClick={closeMenu} className="hover:text-lime-600 transition-colors inline-block">
            {tMenu('sections.about')}
          </Link>
        </li>
        <li className="overflow-hidden">
          <Link href="/#gallery-section" onClick={closeMenu} className="hover:text-lime-600 transition-colors inline-block">
            {tMenu('sections.gallery')}
          </Link>
        </li>
        <li className="overflow-hidden">
          <Link href="/cv" onClick={closeMenu} className="hover:text-lime-600 transition-colors inline-block">
            {tMenu('sections.cv')}
          </Link>
        </li>
      </ul>
      <div className="flex flex-row items-center gap-4 border-b border-white pb-8 mb-8 w-[70%]">
        <span className="text-white text-sm">{tMenu('sections.language')}:</span>
        <LanguageSelector />
      </div>
    </div>
  )
};

export default Menu;