import { useSplitHover } from "@/hooks/UseSplitHover";
import { Kode_Mono } from "next/font/google";
const kodeMono = Kode_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-kode-mono',
  display: 'swap',
  fallback: ['Courier New', 'Courier', 'monospace'],
});

export const HeroDesignText = () => {
  useSplitHover(".animated-hero-text");
  return (
    <div className={`
    ${kodeMono.className}
    [word-spacing:-30px] 
    text-7xl
    font-bold
    sm:text-8xl
    md:text-9xl
    tracking-tighter text-center flex flex-col items-center justify-center h-full z-[100]`}>
      <span className="animated-hero-text" data-original="I DESIGN">I DESIGN</span>
      <span className="animated-hero-text" data-original="I DEVELOP">I DEVELOP</span>
      <span className="animated-hero-text" data-original="I LOVE">I LOVE</span>
    </div>
  )
};

export const HeroDevelopmentText = () => {
  useSplitHover(".animated-hero-text");

  return (
    <div className={`${kodeMono.className} text-8xl tracking-tighter text-center flex flex-col items-center justify-center h-full z-[100]`}>
      <span className="animated-hero-text">Dev</span>
      <span className="animated-hero-text">An</span>
      <span className="animated-hero-text">Idea</span>
    </div>
  )
};
