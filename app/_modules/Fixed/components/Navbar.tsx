"use client"
import { Manrope } from "next/font/google";
import ProgressBar from "./ProgressBar";
import LanguageSelector from "./LanguageSelector";

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

const Navbar = () => {
  return (
    <nav className={`fixed top-0 z-10 flex flex-row items-center text-white w-[100%] h-[100px] bg-black px-20 gap-[50px] ${manrope.className}`}>
      <ProgressBar />
      <div className="w-full h-[1px] bg-white"></div>
        <ul className="flex flex-row items-end gap-3">
            <li><a href="#hero-section">Home</a></li>
            <li><a href="#services-section">Services</a></li>
            <li><a href="#about-section">About</a></li>
            <li><a href="#gallery-section">Gallery</a></li>
        </ul>
      <div className="w-full h-[1px] bg-white"></div>
        <p className="text-sm whitespace-nowrap">Angello Zar</p>
        <LanguageSelector />
    </nav>
  )
};

export default Navbar;