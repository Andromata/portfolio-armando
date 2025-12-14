"use client";
import styles from "./Menu.module.css";
import { useMenu } from "../context";
import { useTranslations } from "next-intl";
import LanguageSelector from "./LanguageSelector";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useRef } from "react";
import Image from "next/image";
import {
  Mail,
  BriefcaseBusiness,
  Earth,
  ExternalLink,
  Download,
  MessageCircle,
} from "lucide-react";

import { Kode_Mono } from "next/font/google";
import ProfileTabs from "./ProfileTabs";
import CardWithShape from "@/app/components/CardWithShape";

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-kode-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

const Menu = () => {
  const { isMenuOpen, closeMenu } = useMenu();
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const tMenu = useTranslations("menu");

  useGSAP(
    () => {
      if (!isMenuOpen) return;

      const tl = gsap.timeline();

      // Animar el cover image
      tl.fromTo(
        "#menu-cover-image",
        {
          height: 0,
          opacity: 0,
        },
        {
          height: "300px",
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }
      );

      // Animar la imagen de perfil después con efecto explosivo
      tl.fromTo(
        "#profile-image-content",
        {
          scale: 0,
          opacity: 1,
          rotation: -180,
        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.4)",
        },
        "-=0.2" // Empieza 0.2s antes de que termine la animación anterior
      );
    },
    { dependencies: [isMenuOpen], revertOnUpdate: true }
  );

  useGSAP(
    () => {
      if (!isMenuOpen || !menuItemsRef.current || !nameRef.current) return;

      const menuItems = menuItemsRef.current.querySelectorAll("li a");

      // Animar el nombre
      gsap.fromTo(
        nameRef.current,
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        }
      );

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
          delay: 0.2 + index * 0.1,
          ease: "power2.out",
        });
      });
    },
    { dependencies: [isMenuOpen], revertOnUpdate: true }
  );

  return (
    <>
      {/* Overlay para cerrar el menú al hacer click fuera (solo desktop) */}
      {isMenuOpen && (
        <div
          className="hidden md:block fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={closeMenu}
        />
      )}

      {/* Menú */}
      <div
        className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""} 
          fixed inset-0 md:inset-y-0 md:right-0 md:left-auto 
          w-full md:w-1/3 md:max-w-md md:h-full
          bg-black z-50 
          flex flex-col justify-start md:items-center items-start 
          transition-transform duration-300 ease-in-out 
          ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Botón de cerrar */}
        <button
          onClick={closeMenu}
          className="absolute top-6 right-6 text-white hover:text-orange-600 transition-colors z-[60]"
          aria-label="Cerrar menú"
        >
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="w-full h-[300px] relative">
          <CardWithShape
            id="menu-cover-image"
            className="relative bg-white overflow-hidden w-full absolute bottom-0"
          >
            <Image
              src="/gradient-green.jpg"
              alt="Profile"
              width={200}
              height={300}
              className="w-full h-full object-cover"
            />
          </CardWithShape>
        </div>

        <div className="w-full flex justify-center items-center h-[50px]">
          <div
            id="profile-image-content"
            className="rounded-[100%] p-2 bg-white w-[120px] h-[120px] translate-y-[-30%]"
          >
            <Image
              src="/profile-two.png"
              alt="Profile"
              width={80}
              height={80}
              className="w-full h-full object-cover rounded-[100%]"
            />
          </div>
        </div>
        <div className="p-8 pt-0 w-full">
          <div className="flex flex-col mb-[1rem]">
            <div className="flex flex-row justify-between items-center">
              <span
                ref={nameRef}
                className={`${kodeMono.className} text-white text-2xl leading-[3] md:text-3xl/8 font-light inline-block`}
              >
                Angelo Zar
              </span>
              <LanguageSelector />
            </div>

            <div className="flex items-center gap-[0.5rem]">
              <BriefcaseBusiness
                width={15}
                height={15}
                color="#b5b5b5"
                strokeWidth={1.5}
              />
              <span className="text-white text-sm font-light leading-[1.4]">
                Reactjs & Nextjs Expert
              </span>
            </div>

            <div className="flex items-center gap-[0.5rem] font-light">
              <Earth width={15} height={15} color="#b5b5b5" strokeWidth={1.5} />
              <span className="text-white text-sm font-light leading-[1.4]">
                (Currently in) Serbia, Belgrado
              </span>
            </div>

            <div className="flex items-center gap-[0.5rem] font-light">
              <ExternalLink
                width={15}
                height={15}
                color="#b5b5b5"
                strokeWidth={1.5}
              />
              <Link
                href="https://www.linkedin.com/in/aazarate/"
                target="_blank"
                className="text-white text-sm font-light border-b border-white leading-[1.4]"
              >
                https://www.linkedin.com/in/aazarate
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[0.5rem] my-[1rem] w-full">
            <button className="w-full rounded-3xl bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 flex flex-row items-center justify-center gap-2">
              <Download width={20} height={20} color="#ffffff" fill="#ffffff" />
              <span className="text-sm font-semibold">Download CV</span>
            </button>
            <button
              className="w-full rounded-3xl bg-blue-100 border border-blue-600 text-blue-600 py-2 px-4 flex flex-row items-center justify-center gap-2"
              onClick={() => {
                window.open("https://wa.me/393447158981", "_blank");
              }}
            >
              <MessageCircle
                width={20}
                height={20}
                color="#2563eb"
                fill="#2563eb"
              />{" "}
              <span className="text-sm font-semibold">Contact Me</span>
            </button>
          </div>

          <ProfileTabs
            aboutText="I am a software engineer with a passion for building web applications. I am currently working as a software engineer at a startup in Serbia."
            closeMenu={closeMenu}
            menuItemsRef={menuItemsRef}
          />
        </div>
      </div>
    </>
  );
};

export default Menu;
