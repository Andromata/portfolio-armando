"use client"

import gsap from "gsap"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"


export default function Introduction() {
  const titleRef = useRef<HTMLDivElement>(null);
  const text1ref = useRef<HTMLDivElement>(null);
  const text2ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);


  useGSAP(() => {
    if (!titleRef.current || !text1ref.current || !text2ref.current ) return;

    const titleElement = titleRef.current;
    const text1Element = text1ref.current;
    const text2Element = text2ref.current;
    
    // 1. Configurar posiciones iniciales
    gsap.set([titleElement, text1Element, text2Element], {
      y: 1000,
      opacity: 0,
    });

    // 3. Animación principal activada por scroll
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "top 20%",
        scrub: 0.5,
      }
    });

    scrollTimeline

    // Textos emergen desde abajo
    .to(titleElement, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
    }, 0.2)
    .to(text1Element, {
      y: 0,
      opacity: 1,
      duration: 1.3,
      ease: "power3.out",
    }, 0.4)
    .to(text2Element, {
      y: 0,
      opacity: 1,
      duration: 1.1,
      ease: "power3.out",
    }, 0.6);

    // 4. Efecto de paralaje sutil para el fondo
    const backgroundElements = containerRef.current?.querySelectorAll('.absolute:not(.arrow)');
    if (backgroundElements) {
      backgroundElements.forEach((element, index) => {
        gsap.to(element, {
          y: (index + 1) * -30,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="relative flex flex-col justify-center items-center p-[100px] h-[100dvh] gap-10 bg-none" >
      {/* Flecha parpadeante */}

      <div className="flex flex-col justify-center items-center max-w-4xl text-center">
        <h1 ref={titleRef} className="gap-2 text-9xl font-thin ">
          Hola, soy{" "}
          <span className="text-indigo-400">
            Angel
          </span>
        </h1>

        <p ref={text1ref} className="text-xl md:text-4xl text-zinc-300 mb-8 leading-relaxed">
          Senior Frontend Developer & Tech Lead con 5+ años de experiencia especializado en React y Next.js.
        </p>

        <p ref={text2ref} className="text-4xl text-zinc-400 max-w-3xl text-center">
          Enfocado en construir interfaces escalables, de alto rendimiento y accesibles.
          Experiencia en arquitectura frontend, SSR y estado; también manejo backend con Node.js, Express y PostgreSQL.
        </p>
      </div>
    

      <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-xl" />
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-lime-500/20 to-indigo-500/20 rounded-full blur-xl" />
    </div>
  )
}



      {/* <div ref={lottieContainerRef} className="absolute bottom-10 right-10 flex flex-row justify-around w-[10%]">
        <Lottie
          animationData={loveAnimation}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '80%' }}
        />
        <Lottie
          animationData={plantAnimation}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '80%' }}
        />
        <Lottie
          animationData={mateAnimation}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '80%' }}
        />
        <Lottie
          animationData={musicAnimation}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '80%' }}
        />
        <Lottie
          animationData={pencilAnimation}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '80%' }}
        />
      </div> */}