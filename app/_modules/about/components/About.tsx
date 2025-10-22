"use client"
import { useTranslations } from "next-intl"
import AnimatedText from "../../animatedText/components/AnimatedText"

const About = () => {
const tAbout = useTranslations('default.about');

  return (
    <section id="about-section" className="relative flex items-center flex-col h-[70svh]">
      <AnimatedText containerId="#about-section">
        {tAbout('description')}
      </AnimatedText>
      <div className="w-[100%] h-[350px] md:w-[400px] md:h-[400px] absolute z-[10] rounded-[50px] bottom-[-15%] overflow-hidden"><img className="" src="profile-two.png" /></div>
    </section>
  )
};

export default About;