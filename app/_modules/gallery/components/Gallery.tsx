"use client";
import styles from "./Gallery.module.css";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { Share_Tech_Mono, Manrope } from "next/font/google";
import gsap from "gsap";
import { useTranslations } from "next-intl";

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-share-tech-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
  display: "swap",
});

const Gallery = () => {
  const tWebDesign = useTranslations("webDesign");
  useGSAP(() => {
    SplitText.create("#gallery-text-intro", {
      type: "words,lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true,
      onSplit: (instance) => {
        return gsap.from(instance.lines, {
          yPercent: 120,
          stagger: 0.1,
          scrollTrigger: {
            trigger: "#gallery-section",
            scrub: 1.5,
            start: "top 70%",
            end: "bottom 90%",
          },
        });
      },
    });

    // Establecer estado inicial
    gsap.set("#gallery-text-description", { opacity: 0 });

    // Animar durante el scroll
    gsap.to("#gallery-text-description", {
      opacity: 1,
      scrollTrigger: {
        trigger: "#gallery-section",
        start: "top 70%",
        end: "top 20%",
        scrub: 3,
      },
    });
  }, []);

  return (
    <section
      id="gallery-container"
      className="flex justify-center items-center bg-white h-[100svh]"
    >
      <div id="gallery-section" className="relative w-full">
        <div className="flex flex-col gap-4 justify-center items-center text-black p-[1rem] md:p-[2rem] md:w-1/2 md:mx-auto">
          <div className="flex flex-row justify-space-between w-full gap-2 mt-4">
            <span
              className={`${shareTechMono.className} w-full text-left text-sm`}
            >
              2025
            </span>
            <span
              className={`${shareTechMono.className} w-full text-right text-sm`}
            >
              Web Design
            </span>
          </div>

          <span
            id="gallery-text-intro"
            className={`${manrope.className} ${styles.galleryDescription} text-2xl font-bold md:text-2xl text-left md:text-center mt-3`}
          >
            {tWebDesign("intro")}
          </span>
          <span
            id="gallery-text-description"
            className={`${manrope.className} ${styles.galleryDescription} text-sm md:text-2xl text-left md:text-center`}
            dangerouslySetInnerHTML={{ __html: tWebDesign.raw("description") }}
          />
        </div>
      </div>
    </section>
  );
};

export default Gallery;

{
  /* <div className={`${styles.galleryContent}`}>
          <Column images={[images[6], images[0], images[5]]} columnId="column-one" />
          <Column images={[images[3], images[2], images[1]]} columnId="column-two" />
        </div> */
}

// useGSAP(() => {
//   const columnOne = document.querySelector("#column-one") as HTMLElement;
//   const columnTwo = document.querySelector("#column-two") as HTMLElement;

//   if (columnOne && columnTwo) {
//     // Calculamos la altura de cada columna para el loop perfecto
//     // Como duplicamos las imágenes 3 veces, necesitamos movernos 1/3 de la altura total
//     const columnOneHeight = columnOne.scrollHeight / 3;
//     const columnTwoHeight = columnTwo.scrollHeight / 3;

//     // Columna 1 - Movimiento continuo hacia arriba
//     gsap.set("#column-one", { y: 0 });
//     gsap.to("#column-one", {
//       y: -columnOneHeight,
//       duration: 30,
//       repeat: -1,
//       ease: "none",
//     });

//     // Columna 2 - Movimiento continuo hacia abajo (dirección opuesta)
//     gsap.set("#column-two", { y: -columnTwoHeight });
//     gsap.to("#column-two", {
//       y: 0,
//       duration: 25,
//       repeat: -1,
//       ease: "none",
//     });
//   }
// });

// const images = [
//   {
//     src: "/gallery/img-00.jpg",
//     className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
//   },
//   {
//     src: "/gallery/img-01.png",
//     className: "h-[150px] min-h-[150px] md:h-[350px] md:min-h-[350px]"
//   },
//   {
//     src: "/gallery/img-02.jpg",
//     className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
//   },
//   {
//     src: "/gallery/img-03.jpg",
//     className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
//   },
//   {
//     src: "/gallery/img-04.jpg",
//     className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
//   },
//   {
//     src: "/gallery/img-05.jpg",
//     className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
//   },
//   {
//     src: "/gallery/img-06.jpg",
//     className: "h-[150px] min-h-[150px] md:h-[350px] md:min-h-[350px]"
//   }

// ]
