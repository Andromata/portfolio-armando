"use client"
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import styles from "./WhatIDo.module.css";

const WhatIDo = () => {


  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top bottom",
      end: "top top",
      scrub: 1,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".service-header");
        gsap.set(headers[0], { x: `${100 - self.progress * 100}%` })
        gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` })
        gsap.set(headers[2], { x: `${100 - self.progress * 100}%` })
      }
    });

    ScrollTrigger.create({
      trigger: "#services-section",
      start: "top top",
      end: `+=${window.innerHeight * 0.7}`,
      pin: true,
      scrub: 1,
      pinSpacing: true,
      onUpdate: (self) => {
        const headers = document.querySelectorAll(".service-header");

        if (self.progress < 0.5) {
          const yProgress = self.progress / 0.5;
          gsap.set(headers[0], { y: `${yProgress * 100}%`, opacity: 1 });
          gsap.set(headers[1], { y: "0%", opacity: 1 });
          gsap.set(headers[2], { y: `${yProgress * -100}%`, opacity: 1 });
        } else {
          gsap.set(headers[0], { y: "100%", opacity: 0 });
          gsap.set(headers[1], { y: "0%", opacity: 0 });

          const scaleProgress = (self.progress - 0.5) / 0.5;
          const minScale = window.innerWidth < 900 ? 0.3 : 0.2;
          const scale = 1 - scaleProgress * (1 - minScale);
          const yOrigin = window.innerWidth < 900 ? -100 : -50;
          const moveDown = `${yOrigin + scaleProgress * 100}%`;
          gsap.set(headers[2], { scale, y: moveDown });
        }
      }
    });

  }, []);

  return (
    <section id="services-section" className={styles.services}>
      <div className={`service-header ${styles.servicesHeader}`}><img src="whatido.svg" /></div>
      <div className={`service-header ${styles.servicesHeader}`}><img src="whatido.svg" /></div>
      <div className={`service-header ${styles.servicesHeader}`}><img src="whatido.svg" /></div>
    </section>
  );
};

export default WhatIDo;