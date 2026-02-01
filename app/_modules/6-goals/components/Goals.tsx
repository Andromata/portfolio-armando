"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { FaChevronDown } from "react-icons/fa";

interface CredentialItem {
  id: number;
  key: string;
}

const CREDENTIAL_KEYS: CredentialItem[] = [
  { id: 1, key: "graphicDesign" },
  { id: 2, key: "webDevelopment" },
  { id: 3, key: "teamLeadership" },
  { id: 4, key: "designProjects" },
  { id: 5, key: "techExperience" },
];

const Goals = () => {
  const t = useTranslations("goals");
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(0);

  // Función para alternar el estado de la card
  const handleCardClick = (index: number) => {
    const card = cardsRef.current[index];
    if (card) {
      const cardId = card.getAttribute("id");
      if (cardId) {
        // Calcular el offset para centrar la card en la pantalla
        const viewportHeight = window.innerHeight;
        const offsetY = (viewportHeight / 2 - card.offsetHeight / 2);

        // Hacer scroll a la posición de la card centrada
        gsap.to(window, {
          duration: 1.5,
          scrollTo: { y: `#${cardId}`, offsetY },
          ease: "power2.inOut",
        });
      }
    }
    setActiveCard((prev) => (prev === index ? null : index));
  };

  // Animar las cards según el estado activo
  useGSAP(
    () => {
      if (!cardsRef.current.length) return;

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const description = card.querySelector(".description");
        const title = card.querySelector("h3");
        const number = card.querySelector(".number");
        const background = card.querySelector(".background");

        const isActive = activeCard === index;

        if (isActive) {
          // Animar a estado activo
          gsap.to(card, {
            scale: 1.02,
            duration: 0.5,
            ease: "power3.inOut",
          });
          gsap.to(background, {
            opacity: 1,
            duration: 0.5,
            ease: "power3.inOut",
          });
          gsap.to(title, {
            color: "#F2F2F2",
            duration: 0.5,
            ease: "power3.inOut",
          });
          gsap.to(description, {
            maxHeight: "50rem",
            height: "100%",
            opacity: 1,
            marginTop: "1.5rem",
            duration: 0.5,
            ease: "power3.inOut",
          });
        } else {
          // Animar a estado inactivo
          gsap.to(card, {
            scale: 1,
            duration: 0.5,
            ease: "power3.inOut",
          });
          gsap.to(background, {
            opacity: 0,
            duration: 0.5,
            ease: "power3.inOut",
          });
          gsap.to(title, {
            color: "#D9D9D9",
            duration: 0.5,
            ease: "power3.inOut",
          });
          gsap.to(description, {
            maxHeight: "0rem",
            height: "0%",
            opacity: 0,
            marginTop: "0rem",
            duration: 0.5,
            ease: "power3.inOut",
          });
        }
      });
    },
    { dependencies: [activeCard] }
  );

  useGSAP(() => {
    if (!overlayRef.current) return;

    // Estado inicial: completamente oculto abajo (igual que HomeContainer)
    gsap.set(overlayRef.current, {
      clipPath: "ellipse(150% 0% at 50% 110%)",
      opacity: 1,
    });

    ScrollTrigger.create({
      trigger: "#credentials-section",
      start: "bottom 20%",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        // Efecto similar a HomeContainer pero más pronunciado
        // El elipse crece desde abajo y se estira hacia arriba
        if (progress < 0.6) {
          // Primera fase: crece desde abajo (similar a HomeContainer)
          const phaseProgress = progress / 0.6;
          const ellipseWidth = 70 + 30 * phaseProgress;
          const ellipseHeight = 10 * phaseProgress;
          const centerY = 100 - 5 * phaseProgress;

          gsap.set(overlayRef.current, {
            clipPath: `ellipse(${ellipseWidth}% ${ellipseHeight}% at 50% ${centerY}%)`,
            opacity: 1,
          });
        } else {
          // Segunda fase: se estira más hacia arriba
          const phaseProgress = (progress - 0.6) / 0.4;
          const ellipseWidth = 100 + 50 * phaseProgress;
          const ellipseHeight = 10 + 20 * phaseProgress;
          const centerY = 95 - 20 * phaseProgress;

          gsap.set(overlayRef.current, {
            clipPath: `ellipse(${ellipseWidth}% ${ellipseHeight}% at 50% ${centerY}%)`,
            opacity: 1,
          });
        }
      },
    });
  }, [overlayRef]);

  return (
    <section
      id="goals-container"
      className="flex flex-col justify-center items-center bg-secondary px-4 py-[5rem] relative gap-16"
    >
      <div className="flex flex-col gap-4 w-full max-w-4xl">
        <span className="font-league text-5xl text-background w-full text-left">
          {t("title")}
        </span>
        <p className="font-space text-space-p text-background/80 max-w-2xl text-left">
          {t("intro")}
        </p>
      </div>
      <div className="flex flex-col gap-[3rem] min-h-[100dvh] w-full max-w-4xl" id="credentials-container">
        {CREDENTIAL_KEYS.map((item, index) => {
          return (
            <div
              key={item.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              onClick={() => handleCardClick(index)}
              className="rounded-[30px] overflow-hidden transform bg-primary py-4 px-5 cursor-pointer transition-shadow hover:shadow-lg"
              id={`credentials-card-${item.id}`}
            >
              <div className="absolute inset-0 bg-gradient-to-l from-secondary to-primary opacity-0 background"></div>
              
              {/* Icono indicador en la esquina superior derecha */}
              <div className="absolute top-4 right-5 z-10">
                <FaChevronDown 
                  className={`text-background transition-transform duration-300 ${
                    activeCard === index ? "rotate-180" : ""
                  }`}
                  size={20}
                />
              </div>

              <div className="relative flex flex-col gap-4">
                {/* Título - Space Grotesk */}
                <h3 className="font-space text-space-h3 text-background">
                  {t(`credentials.${item.key}.title`)}
                </h3>

                {/* Valor - League Spartan, black 900, tracking ajustado */}
                <span
                  className="font-league text-league-h2 font-black text-highlights number"
                  style={{ letterSpacing: "-0.06em" }}
                >
                  {t(`credentials.${item.key}.number`)}
                </span>

                {/* Descripción - Space Grotesk regular 18px (space-p) */}
                <div className="max-h-0 opacity-0 overflow-hidden description">
                  <p className="font-space text-space-p text-neutral">
                    {t(`credentials.${item.key}.description`)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Goals;
