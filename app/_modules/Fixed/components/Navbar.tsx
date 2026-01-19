"use client";
import LogTaz from "../../../components/LogTaz";
import MenuButton from "./MenuButton";
import LanguageSelector from "./LanguageSelector";
import Link from "next/link";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import AnimatedNavButton from "./AnimatedNavButton";
import { FaWhatsapp } from "react-icons/fa";


const Navbar = () => {
  const tMenu = useTranslations("menu");

  const handleScrollTo = (sectionId: string, offsetY: number = 0) => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: { y: `#${sectionId}`, offsetY: offsetY },
      ease: "power2.inOut",
    });
  };


  return (
    <>
      {/* Mobile */}
      <nav className="fixed z-[200] top-0 right-0 w-full p-5 flex justify-between items-center lg:hidden">
        <LogTaz />
        <MenuButton />
      </nav>

      {/* Desktop */}
      <nav className="fixed z-[200] top-0 right-0 w-full p-5 hidden lg:flex justify-between items-center">
        <LogTaz />
        <div className="flex items-center gap-6">
          <ul className="flex items-center gap-6">
            <AnimatedNavButton
              text={tMenu("sections.home")}
              onClick={() => handleScrollTo("home-container")}
            />

            <AnimatedNavButton
              text={tMenu("sections.profile")}
              onClick={() => handleScrollTo("profile-container", 500)}
            />
            <AnimatedNavButton
              text={tMenu("sections.about")}
              onClick={() => handleScrollTo("about-container")}
            />
            <AnimatedNavButton
              text={tMenu("sections.experience")}
              onClick={() => handleScrollTo("goals-container")}
            />
            <li>
              <Link
                href="/cv"
                className="text-white hover:text-primary transition-colors text-sm font-space"
              >
                {tMenu("sections.cv")}
              </Link>
            </li>
          </ul>

          <button className="bg-primary text-background px-4 py-2 rounded-full rounded-full hover:bg-primary/90 transition-colors">
            <Link
              href="https://wa.me/393447158981"
              target="_blank"
              className="whatsapp rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-space text-lg"
            >
              {tMenu("contactButton")} <FaWhatsapp />
            </Link>
          </button>
          <LanguageSelector />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
