"use client";
import LogTaz from "../../../components/LogTaz";
import MenuButton from "./MenuButton";
import LanguageSelector from "./LanguageSelector";
import { useTranslations } from "next-intl";
import AnimatedNavButton from "./AnimatedNavButton";
import { Link } from "@/i18n/navigation";
import { navSections } from "../navigation";
import { useSectionNavigation } from "./useSectionNavigation";
import { site } from "@/lib/site";

const HomeLogo = () => {
  const tNav = useTranslations("nav");
  return (
    <Link
      href="/"
      aria-label={tNav("home", { name: site.name })}
      className="inline-flex p-1 -m-1 rounded-sm"
    >
      <LogTaz />
    </Link>
  );
};

const Navbar = () => {
  const tNav = useTranslations("nav");
  const sectionLink = useSectionNavigation();
  const mainSections = navSections.filter((s) => s.id !== "contact");
  const contact = sectionLink("contact");

  return (
    <header className="print:hidden">
      {/* Mobile */}
      <div className="fixed z-[200] top-0 right-0 w-full p-5 flex justify-between items-center lg:hidden">
        <HomeLogo />
        <MenuButton />
      </div>

      {/* Desktop */}
      <nav
        aria-label={tNav("primary")}
        className="fixed z-[200] top-0 right-0 w-full p-5 hidden lg:flex justify-between items-center"
      >
        <HomeLogo />
        <div className="relative flex items-center gap-6 px-6">
          {/* Pill de fondo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-secondary rounded-full h-[32px] top-1/2 -translate-y-1/2 -z-10"
          />

          <ul className="relative flex items-center gap-6">
            {mainSections.map((section) => {
              const link = sectionLink(section.id);
              return (
                <AnimatedNavButton
                  key={section.id}
                  text={tNav(section.labelKey)}
                  href={link.href}
                  onClick={link.onClick}
                />
              );
            })}
            <li>
              <Link
                href="/cv"
                className="text-neutral/70 hover:text-primary transition-colors text-sm font-space"
              >
                {tNav("cv")}
              </Link>
            </li>
          </ul>

          <Link
            href={contact.href}
            onClick={contact.onClick}
            className="relative bg-primary text-neutral px-5 py-2 rounded-full hover:bg-primary/90 transition-colors font-space text-lg whitespace-nowrap focus-visible:outline-neutral"
          >
            {tNav("contact")}
          </Link>
          <LanguageSelector />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
