"use client"
import { Manrope } from "next/font/google";
import { usePathname } from "next/navigation";
import ProgressBar from "./ProgressBar";
import LanguageSelector from "./LanguageSelector";
import styles from "./Navbar.module.css";
import MenuButton from "./MenuButton";
import { useTranslations } from "next-intl";

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

const Navbar = () => {
  const tMenu = useTranslations('menu');
  const pathname = usePathname();
  const isCVPage = pathname?.includes('/cv');

  return (
    <nav className={`${styles.navbar} ${manrope.className} `}>
      {isCVPage && (
        <button onClick={() => window.print()} className="h-[35px] bg-lime-600 hover:bg-lime-600/90 text-white p-2 rounded-[50px] flex items-center gap-2 min-w-max">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Guardar como PDF
        </button>
      )}
      <div className="w-full h-[0.5px] bg-white hidden md:flex" />
      <ul className="flex flex-row items-center gap-3 hidden md:flex">
        <li><a href="#hero-section">{tMenu('sections.home')}</a></li>
        <li><a href="#services-section">{tMenu('sections.services')}</a></li>
        <li><a href="#about-section">{tMenu('sections.about')}</a></li>
        <li><a href="#gallery-section"> {tMenu('sections.gallery')}</a></li>
      </ul>
      <div className="w-full h-[0.5px] bg-white hidden md:flex" />
      <div className="flex flex-row items-center gap-3 max-h-fit">
        {!isCVPage && (
          <>
            <span className="text-white text-sm">Angelo Zar</span>
            <span className="hidden md:flex"><a href="/cv">CV</a></span>
          </>
        )}
        <LanguageSelector className="hidden md:flex" />
        <MenuButton className="flex md:hidden" />
      </div>
    </nav>
  )
};

export default Navbar;