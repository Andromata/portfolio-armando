"use client";
import LogTaz from "../../../components/LogTaz";
import MenuButton from "./MenuButton";
import LanguageSelector from "./LanguageSelector";
import Link from "next/link";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import AnimatedNavButton from "./AnimatedNavButton";
import { FaWhatsapp } from "react-icons/fa";
import { usePathname, useRouter } from "@/i18n/navigation";


const Navbar = () => {
  const tMenu = useTranslations("menu");
  const pathname = usePathname();
  const router = useRouter();

  const handleScrollTo = (sectionId: string, offsetY: number = 0) => {
    // Si estamos en la página CV, navegamos a home con hash (la página principal hará el scroll)
    if (pathname.includes("/cv")) {
      router.push(`/#${sectionId}`);
    } else {
      // Si ya estamos en home, hacemos scroll directamente
      gsap.to(window, {
        duration: 1.5,
        scrollTo: { y: `#${sectionId}`, offsetY },
        ease: "power2.inOut",
      });
    }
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
        <div className="relative flex items-center gap-6 px-6">
          {/* Pill de fondo - 2/3 del alto del botón contact me */}
          <div className="absolute inset-0 bg-secondary backdrop-blur-sm rounded-full h-[32px] top-1/2 -translate-y-1/2 -z-10" />

          {/* Contenido por encima */}
          <ul className="relative flex items-center gap-6">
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

          <button className="relative bg-primary text-background px-4 py-2 rounded-full hover:bg-primary/90 transition-colors">
            <Link
              href="https://wa.me/393447158981"
              target="_blank"
              className="whatsapp rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-space text-lg"
            >
              {tMenu("contactButton")} <FaWhatsapp />
            </Link>
          </button>
          <div className="relative">
            <LanguageSelector />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
