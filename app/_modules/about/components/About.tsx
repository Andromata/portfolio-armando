"use client"
import { useTranslations } from "next-intl"
import AnimatedText from "../../animatedText/components/AnimatedText"
import styles from "./About.module.css"

const About = () => {
  const tAbout = useTranslations('default.about')

  return (
    <div id="about-section" className={styles.about}>
      <AnimatedText containerId="#about-section">
        {tAbout('description')}
      </AnimatedText>
    </div>
  )
};

export default About;