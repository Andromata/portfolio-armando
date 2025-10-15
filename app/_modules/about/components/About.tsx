"use client"
import { useTranslations } from "next-intl"
import AnimatedText from "../../animatedText/components/AnimatedText"
import styles from "./About.module.css"

const About = () => {
const tAbout = useTranslations('default.about');

  return (
    <section id="about-section" className="flex justify-center items-center flex-col">
      <AnimatedText containerId="#about-section">
        {tAbout('description')}
      </AnimatedText>
      <div className="rounded-2xl overflow-hidden w-[100%] h-[300px] mt-[7rem] md:w-[400px] md:h-[400px]"><img className="object-cover object-[10%_0%]" src="profile-two.png" /></div>
    </section>
  )
};

export default About;