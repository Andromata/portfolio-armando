"use client";
import { useRef, useState } from "react";
import { Kode_Mono } from "next/font/google";
import styles from "./ProfileTabs.module.css";
import Link from "next/link";
import { useTranslations } from "next-intl";
import gsap from "gsap";

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-kode-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

interface ProfileTabsProps {
  aboutText?: string;
  closeMenu: () => void;
  menuItemsRef: React.RefObject<HTMLUListElement | null>;
}

const ProfileTabs = ({
  menuItemsRef,
  aboutText = "We take pride in offering our valued customers a diverse collection of T-shirts, meticulously curated for exceptional quality and uniqueness. Our designs not only keep up with the latest fashion trends but also showcase global trending events across sports, music, and film.",
  closeMenu,
}: ProfileTabsProps) => {
  const [activeTab, setActiveTab] = useState<"navigation" | "information">(
    "information"
  );

  const tMenu = useTranslations("menu");

  const handleScrollTo = (sectionId: string, offsetY: number = 0) => {
    closeMenu(); // Cerrar el menú primero
    setTimeout(() => {
      gsap.to(window, {
        duration: 1.5,
        scrollTo: { y: `#${sectionId}`, offsetY: offsetY },
        ease: "power2.inOut",
      });
    }, 300); // Pequeño delay para que el menú se cierre primero
  };

  return (
    <div className={styles.profileTabs}>
      {/* Pestañas */}
      <div className={styles.tabsContainer}>
        <button
          className={`${styles.tab} ${activeTab === "navigation" ? styles.tabActive : ""
            }`}
          onClick={() => setActiveTab("navigation")}
        >
          {tMenu("tabs.navigation")}
        </button>
        <button
          className={`${styles.tab} ${activeTab === "information" ? styles.tabActive : ""
            }`}
          onClick={() => setActiveTab("information")}
        >
          {tMenu("tabs.information")}
        </button>
      </div>

      {/* Contenido de las pestañas */}
      <div className={styles.tabContent}>
        {activeTab === "information" && (
          <>
            {/* Estadísticas */}
            <div className={styles.statsContainer}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>{tMenu("stats.yearsDeveloper")}</span>
                <span className={styles.statValue}>5+</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>{tMenu("stats.yearsDesigner")}</span>
                <span className={styles.statValue}>8+</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>{tMenu("stats.clients")}</span>
                <span className={styles.statValue}>+25</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>{tMenu("stats.companies")}</span>
                <span className={styles.statValue}>+5</span>
              </div>
            </div>

            {/* ABOUT ME */}
            <div className={styles.aboutSection}>
              <h2 className={`${kodeMono.className} ${styles.aboutTitle}`}>
                {tMenu("tabs.aboutMe")}
              </h2>
              <p className={styles.aboutText}>{aboutText}</p>
            </div>
          </>
        )}

        {activeTab === "navigation" && (
          <div className={styles.navigationContent}>
            <ul
              ref={menuItemsRef}
              className="flex flex-col gap-3 text-lg font-light text-left border-b border-white pb-8 mb-8 w-[70%]"
            >
              <li className="overflow-hidden">
                <button
                  onClick={() => handleScrollTo("home-container")}
                  className="hover:text-lime-600 transition-colors inline-block text-left"
                >
                  {tMenu("sections.home")}
                </button>
              </li>
              <li className="overflow-hidden">
                <button
                  onClick={() => handleScrollTo("profile-container", 500)}
                  className="hover:text-lime-600 transition-colors inline-block text-left"
                >
                  {tMenu("sections.profile")}
                </button>
              </li>
              <li className="overflow-hidden">
                <button
                  onClick={() => handleScrollTo("about-container")}
                  className="hover:text-lime-600 transition-colors inline-block text-left"
                >
                  {tMenu("sections.about")}
                </button>
              </li>
              <li className="overflow-hidden">
                <button
                  onClick={() => handleScrollTo("goals-container")}
                  className="hover:text-lime-600 transition-colors inline-block text-left"
                >
                  {tMenu("sections.experience")}
                </button>
              </li>
              <li className="overflow-hidden">
                <Link
                  href="/cv"
                  onClick={closeMenu}
                  className="hover:text-lime-600 transition-colors inline-block"
                >
                  {tMenu("sections.cv")}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileTabs;
