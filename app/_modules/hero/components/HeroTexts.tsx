import TextWithSvgCutout from "@/app/components/TextWithSvgCutout";
import FancyOutlinedText from "@/app/components/TextWithSvgCutout";
import { useSplitHover } from "@/hooks/UseSplitHover";
import { Kode_Mono } from "next/font/google";
const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kode-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

export const HeroDesignText = () => {
  useSplitHover(".animated-hero-text");
  return (
    <div
      className={`
    ${kodeMono.className}
    text-7xl
    font-bold
    sm:text-8xl
    md:text-9xl
   text-center  h-full`}
    >
      {/* <span className="animated-hero-text" data-original="I DESIGN">I DESIGN</span>
      <span className="animated-hero-text" data-original="I DEVELOP">I DEVELOP</span>
      <span className="animated-hero-text" data-original="I LOVE">I LOVE</span> */}
      <div className="w-full h-full flex flex-col items-center justify-center">
        <TextWithSvgCutout
          text={["I LOVE", "DESIGN,", "DEVELOP", "AND FLY"]}
          fontSize={150}
          lineHeight={1.1}
          fillColor="red"
          fontFamily={kodeMono.style.fontFamily}
          fontOutsideColor="black"
          fontInsideColor="none"
          fontInsideStrokeColor="black"
          strokeWidth={2}
          fontWeight={700}
          shapeOffsetY={-10}
          shapeSize={3}
          shape={
            // Corazón
            <path d="M50,90 C20,60 0,40 0,25 C0,12 10,0 25,0 C35,0 45,5 50,15 C55,5 65,0 75,0 C90,0 100,12 100,25 C100,40 80,60 50,90 Z" />
          }
          morphShapes={[
            // Calavera
            <path
              d="M50,5 
     C30,5 15,20 15,35 
     C15,45 20,55 30,60 
     L28,75 C28,78 32,80 35,80 
     L45,80 L45,85 
     C45,88 50,90 50,90 
     C50,90 55,88 55,85 
     L55,80 L65,80 
     C68,80 72,78 72,75 
     L70,60 
     C80,55 85,45 85,35 
     C85,20 70,5 50,5 
     Z
     
     M35,30 
     C35,28 38,25 42,25 
     C46,25 49,28 49,30 
     C49,32 46,35 42,35 
     C38,35 35,32 35,30 
     Z
     
     M51,30 
     C51,28 54,25 58,25 
     C62,25 65,28 65,30 
     C65,32 62,35 58,35 
     C54,35 51,32 51,30 
     Z
     
     M37,50 L63,50 L63,52 L37,52 Z
     
     M40,55 L60,55 L60,57 L40,57 Z
     "
              fill="none"
              stroke="black"
              strokeWidth={1}
            />,
            // Cruz
            <path
              key="cross"
              d="M40,10 L60,10 L60,35 L85,35 L85,55 L60,55 L60,95 L40,95 L40,55 L15,55 L15,35 L40,35 Z"
            />,
          ]}
          morphConfig={{
            duration: 2.5,
            ease: "expo.inOut",
            repeat: -1,
            yoyo: true,
          }}
        />
      </div>
    </div>
  );
};

export const HeroDevelopmentText = () => {
  useSplitHover(".animated-hero-text");

  return (
    <div
      className={`${kodeMono.className} text-8xl tracking-tighter text-center flex flex-col items-center justify-center h-full z-[100]`}
    >
      <span className="animated-hero-text">Dev</span>
      <span className="animated-hero-text">An</span>
      <span className="animated-hero-text">Idea</span>
    </div>
  );
};
