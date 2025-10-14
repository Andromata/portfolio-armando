"use client";
import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Rubik_Glitch } from "next/font/google";
import styles from "./HerosContent.module.css";
import { useGLTF, OrbitControls, PerspectiveCamera, Environment } from "@react-three/drei";
import Lottie from "lottie-react";
import coding from "../../../../public/coding.json";
import * as THREE from "three";
import { createDesignParallaxAnimation } from "../utils/heroAnimations";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const rubikGlitch = Rubik_Glitch({
  subsets: ['latin'],
  weight: ['400'],
})

export const HeroDesign = () => {

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "#hero-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      animation: createDesignParallaxAnimation("#design-img"),
  });
  }, []);
  
  return (
    <div id="design-img" className={`${styles.heroContent}`}>
      <img 
        width={300} 
        height={300} 
        className={`${styles.designHeroImg} md:static md:w-[60%] md:h-[80%] md:right-0`} 
        src="/mq.svg" 
        alt="hero" 
      />
    </div>
  )
};

export const HeroDevelopment = () => {
  return (
    <div id="development-img" className={`${styles.heroContent}`}>
      <Lottie className={`${styles.developmentHeroLottie} md:pl-[10rem] md:w-[60%] md:h-[80%]`} animationData={coding} />
    </div>
  )
};

// Componente para renderizar el modelo 3D de las gafas
const GlassesModel = () => {
  const { scene } = useGLTF("/glasses-square-black.glb");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detectar si es mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // 768px es el breakpoint md de Tailwind
    };

    // Verificar al montar
    checkMobile();

    // Escuchar cambios de tamaño de ventana
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  useEffect(() => {
    // Aplicar material metálico y reflectante a todas las meshes
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: child.material.color || new THREE.Color(0x000000),
          metalness: 0.9,
          roughness: 0.1,
          envMapIntensity: 1.5,
        });
      }
    });
  }, [scene]);
  
  // Valores responsivos
  const scale = isMobile ? 1.5 : 2.5;
  const position: [number, number, number] = isMobile ? [0, 0.5, 0] : [0, 0, 0];
  
  return <primitive object={scene} scale={scale} position={position} />;
};

export const HeroBranding = () => {
  
  return (
    <div id="branding-img" className={`${styles.heroContent} md:pr-[5rem]`}>
      <h1 className={`${styles.brandingHeroTitle} ${rubikGlitch.className}`}>IDENTITY</h1>
      <div className={`${styles.brandingHeroCanvas} md:w-[60%] md:h-[80%]`}>
        <Canvas>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            
            {/* Luz ambiente base */}
            <ambientLight intensity={0.5} color="#ffffff" />
            
            {/* LUZ TIPO TUBO - Rosa (luz rectangular vertical) */}
            <rectAreaLight
              color="#ff1493"
              intensity={5}
              width={0.5}
              height={3}
              position={[1.5, 0, 2]}
              rotation={[0, -Math.PI / 4, 0]}
            />
            
            {/* LUZ TIPO PANTALLA - Violeta (luz rectangular horizontal grande) */}
            <rectAreaLight
              color="#9370db"
              intensity={4}
              width={3}
              height={2}
              position={[-1.5, 1, 2]}
              rotation={[0, Math.PI / 4, 0]}
            />
            
            {/* LUZ TIPO PARAGUAS - Verde Cian (spotlight muy suave y amplio) */}
            <spotLight
              color="#00ffcc"
              position={[0, -1.5, 2.5]}
              angle={Math.PI / 3}
              penumbra={1}
              intensity={8}
              distance={10}
              decay={1}
            />
            
            {/* Luces de relleno suaves */}
            <directionalLight position={[2, 2, 3]} intensity={1} color="#ff1493" />
            <directionalLight position={[-2, 1, 3]} intensity={1} color="#9370db" />
            
            {/* Environment para reflejos */}
            <Environment preset="city" />
            
            <GlassesModel />
            <OrbitControls 
              enableZoom={false} 
              autoRotate 
              autoRotateSpeed={2}
            />
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
};
