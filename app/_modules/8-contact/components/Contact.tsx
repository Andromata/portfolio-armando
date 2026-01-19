"use client";
import { FaWhatsapp } from "react-icons/fa";

import Link from "next/link";
import { useTranslations } from "next-intl";

const Contact = () => {
  const tContact = useTranslations("contact");

  return (
    <section
      id="contact-section"
      className="w-full min-h-screen flex flex-col items-center justify-center bg-background px-4 py-20 bg-secondary md:gap-[3rem] gap-[1rem]"
    >

      <span className="font-league text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] xl:text-[7rem] font-bold text-background w-full sm:w-[80%] md:w-[70%] lg:w-[60%] xl:w-[50%] text-center leading-[0.5]">
        {tContact("now")}
      </span>
      <span className="font-league text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] xl:text-[4rem] font-bold text-background w-full sm:w-[80%] md:w-[70%] lg:w-[60%] xl:w-[50%] text-center leading-[1.2]">
        {tContact("letsGetItDone")}
        <p className="font-normal text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] xl:text-[4rem] italic" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
          {tContact("pingMeOnWhatsApp")}
        </p>
      </span>

      <button className="bg-primary text-background px-4 py-2 rounded-full rounded-full hover:bg-primary/90 transition-colors">
        <Link
          href="https://wa.me/393447158981"
          target="_blank"
          className="whatsapp rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-league font-normal text-lg"
        >
          {tContact("sayHi")} <FaWhatsapp />
        </Link>
      </button>

    </section>
  );
};

export default Contact;
