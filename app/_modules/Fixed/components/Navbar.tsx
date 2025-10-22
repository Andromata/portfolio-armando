"use client"
import { Manrope } from "next/font/google";
import ProgressBar from "./ProgressBar";
import LanguageSelector from "./LanguageSelector";
import styles from "./Navbar.module.css";

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

const Navbar = () => {
  return (
    <nav className={`${styles.navbar} ${manrope.className} text-sm bg-black justify-end h-[80svh]`}>
      <div className="w-full h-[1px] bg-white hidden md:flex"></div>
      <ul className="flex flex-row items-center gap-3 hidden md:flex">
        <li><a href="#hero-section">Home</a></li>
        <li><a href="#services-section">Services</a></li>
        <li><a href="#about-section">About</a></li>
        <li><a href="#gallery-section">Gallery</a></li>
      </ul>
      <div className="w-full h-[1px] bg-white hidden md:flex"></div>
      <div className="flex flex-row items-center gap-3 max-h-fit">
        <ul className="flex flex-row gap-3 w-auto whitespace-nowrap">
          <li>Angelo Zar</li>
          <li><a href="/cv">CV</a></li>
        </ul>
        <LanguageSelector />
      </div>
    </nav>
  )
};

export default Navbar;