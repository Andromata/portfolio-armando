"use client"
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useTranslations } from "next-intl"
import { useRef } from "react"

const Nav = ({ navSelected, setNavSelected }: { navSelected: number, setNavSelected: (nav: number) => void }) => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const t = useTranslations('nav')

  const titles = [
    t('development'),
    t('design'),
    t('branding')
  ];

  const classNameSelected = 'text-white text-lg cursor-pointer'
  const classNameNotSelected = 'text-gray-500 text-lgcursor-pointer'
  const className = (nav: number) => nav === navSelected ? classNameSelected : classNameNotSelected

  useGSAP(() => {
    if (!titleRef.current) return;

    const el = titleRef.current;

    const split = SplitText.create(el, {
      type: "chars",
      mask: "chars",
    });

    gsap.set(split.chars, { y: "0%" });

    gsap.fromTo(
      split.chars,
      { y: "125%" },
      {
        y: "0%",
        ease: "power2.out", // suaviza el movimiento
        duration: 0.4,      // más rápido
        stagger: 0.03,      // retardo entre letras
      }
    );

  }, [navSelected]);

  return (
    <div className="absolute top-20 left-20 z-10 flex flex-row items-end">
      <ul>
        <li onClick={() => setNavSelected(0)} className={className(0)}>{t('development')}</li>
        <li onClick={() => setNavSelected(1)} className={className(1)}>{t('design')}</li>
        <li onClick={() => setNavSelected(2)} className={className(2)}>{t('branding')}</li>
      </ul>
      <h1 ref={titleRef} className="ml-3 text-white text-8xl leading-[0.8] font-bold uppercase">{titles[navSelected]}</h1>
    </div>
  )
};

export default Nav;