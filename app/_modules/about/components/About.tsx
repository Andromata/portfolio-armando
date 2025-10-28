"use client"
import { useTranslations } from "next-intl"
import AnimatedText from "../../animatedText/components/AnimatedText"

const About = () => {
const tAbout = useTranslations('default.about');

  return (
    <section id="about-section" className="relative flex items-center flex-col">
      <AnimatedText containerId="#about-section">
        {tAbout('description')}
      </AnimatedText>
      <div className="w-full h-full bg-white"><img className="h-full w-full object-cover rounded-[50px] rounded-t-[0px]" src="profile-two.png" /></div>
    </section>
  )
};

export default About;