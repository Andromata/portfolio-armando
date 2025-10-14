"use client"
import { useTranslations } from "next-intl"
import AnimatedText from "../../animatedText/components/AnimatedText"
import styles from "./About.module.css"

const About = () => {
const tAbout = useTranslations('default.about');

  return (
    <section id="about-section" className="flex justify-center items-center mt-[156svh] mb-[50svh] flex-col">
      <AnimatedText containerId="#about-section">
        {tAbout('description')}
      </AnimatedText>
      <div className="rounded-2xl overflow-hidden w-[300px] h-[300px] mt-[7rem]"><img className="object-cover object-[10%_0%]" src="profile-two.png" /></div>
      <span className="text-white text-sm mt-[2rem]">
        see more v
      </span>
    </section>
  )
};

export default About;