import Column from "@/app/components/Column";
import styles from "./Gallery.module.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Gallery = () => {
  const images = [
    {
      src: "/gallery/img-00.jpg",
      className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
    },
    {
      src: "/gallery/img-01.png",
      className: "h-[150px] min-h-[150px] md:h-[350px] md:min-h-[350px]"
    },
    {
      src: "/gallery/img-02.jpg",
      className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
    },
    {
      src: "/gallery/img-03.jpg",
      className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
    },
    {
      src: "/gallery/img-04.jpg",
      className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
    },
    {
      src: "/gallery/img-05.jpg",
      className: "h-[290px] min-h-[290px] md:h-[700px] md:min-h-[700px]"
    },
    {
      src: "/gallery/img-06.jpg",
      className: "h-[150px] min-h-[150px] md:h-[350px] md:min-h-[350px]"
    }

  ]

  useGSAP(() => {
    const columnOne = document.querySelector("#column-one") as HTMLElement;
    const columnTwo = document.querySelector("#column-two") as HTMLElement;

    if (columnOne && columnTwo) {
      // Calculamos la altura de cada columna para el loop perfecto
      // Como duplicamos las imágenes 3 veces, necesitamos movernos 1/3 de la altura total
      const columnOneHeight = columnOne.scrollHeight / 3;
      const columnTwoHeight = columnTwo.scrollHeight / 3;

      // Columna 1 - Movimiento continuo hacia arriba
      gsap.set("#column-one", { y: 0 });
      gsap.to("#column-one", {
        y: -columnOneHeight,
        duration: 30,
        repeat: -1,
        ease: "none",
      });

      // Columna 2 - Movimiento continuo hacia abajo (dirección opuesta)
      gsap.set("#column-two", { y: -columnTwoHeight });
      gsap.to("#column-two", {
        y: 0,
        duration: 25,
        repeat: -1,
        ease: "none",
      });
    }
  });


  return (
    <section id="gallery-container" className="flex justify-center items-center md:p-[3rem]">
      <div id="gallery-section" className={styles.gallery}>
        <div className="flex flex-col gap-4 justify-center items-center md:w-[50%] text-black p-[1rem] md:p-[2rem]">
          <h2 className="text-sm text-left md:text-6xl font-bold mb-[1rem] md:mb-[3rem] md:text-center">Web Design</h2>
          <span className="text-sm md:text-2xl text-left md:text-center">
            For the past 5 years, I’ve been crafting digital experiences as a <strong>Frontend Developer</strong> — specializing in <strong>React and Next.js</strong>.
            I love turning ideas into smooth, fast, and visually engaging interfaces.

            I’ve had the chance to work with amazing teams and lead projects for multiple companies — <strong>including Mercado Libre</strong> and <strong>DuxSoftware</strong>.
            Whether it’s building scalable web platforms or refining user journeys, I focus on creating products that feel as good as they look.

            My work often blends design and technology, combining my background in graphic design with advanced frontend techniques and motion design.
            I bring interfaces to life using tools like <strong>Framer Motion, GSAP, and Lottie</strong>, crafting animations that enhance storytelling without slowing things down.

            I believe every interaction should be meaningful — and that’s the energy I bring into every project.
          </span>
        </div>
        <div className="flex flex-row w-full gap-[2vw] overflow-hidden h-[100svh] md:h-[100svh] rounded-[50px]">
          <Column images={[images[6], images[0], images[5]]} columnId="column-one" />
          <Column images={[images[3], images[2], images[1]]} columnId="column-two" />
        </div>
      </div>
    </section>
  )

};

export default Gallery;