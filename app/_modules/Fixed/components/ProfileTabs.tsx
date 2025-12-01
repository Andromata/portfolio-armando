"use client";
import { useRef, useState } from "react";
import { Kode_Mono } from "next/font/google";
import styles from "./ProfileTabs.module.css";
import Link from "next/link";
import { useTranslations } from "next-intl";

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
  return (
    <div className={styles.profileTabs}>
      {/* Pestañas */}
      <div className={styles.tabsContainer}>
        <button
          className={`${styles.tab} ${
            activeTab === "navigation" ? styles.tabActive : ""
          }`}
          onClick={() => setActiveTab("navigation")}
        >
          Navegación
        </button>
        <button
          className={`${styles.tab} ${
            activeTab === "information" ? styles.tabActive : ""
          }`}
          onClick={() => setActiveTab("information")}
        >
          Información
        </button>
      </div>

      {/* Contenido de las pestañas */}
      <div className={styles.tabContent}>
        {activeTab === "information" && (
          <>
            {/* Estadísticas */}
            <div className={styles.statsContainer}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Years as developer</span>
                <span className={styles.statValue}>5+</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Years as designer</span>
                <span className={styles.statValue}>8+</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>My Clients</span>
                <span className={styles.statValue}>+25</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Companies I worked for</span>
                <span className={styles.statValue}>+5</span>
              </div>
            </div>

            {/* ABOUT ME */}
            <div className={styles.aboutSection}>
              <h2 className={`${kodeMono.className} ${styles.aboutTitle}`}>
                ABOUT ME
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
                <Link
                  href="/#hero-section"
                  onClick={closeMenu}
                  className="hover:text-lime-600 transition-colors inline-block"
                >
                  {tMenu("sections.home")}
                </Link>
              </li>
              <li className="overflow-hidden">
                <Link
                  href="/#services-section"
                  onClick={closeMenu}
                  className="hover:text-lime-600 transition-colors inline-block"
                >
                  {tMenu("sections.services")}
                </Link>
              </li>
              <li className="overflow-hidden">
                <Link
                  href="/#about-section"
                  onClick={closeMenu}
                  className="hover:text-lime-600 transition-colors inline-block"
                >
                  {tMenu("sections.about")}
                </Link>
              </li>
              <li className="overflow-hidden">
                <Link
                  href="/#gallery-section"
                  onClick={closeMenu}
                  className="hover:text-lime-600 transition-colors inline-block"
                >
                  {tMenu("sections.gallery")}
                </Link>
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
