"use client";
import { FaWhatsapp } from "react-icons/fa";

import Link from "next/link";
import { useTranslations } from "next-intl";

const Contact = () => {
  const t = useTranslations("hero");

  return (
    <section
      id="contact-section"
      className="w-full min-h-screen flex flex-col items-center justify-center bg-background px-4 py-20 bg-secondary gap-[3rem]"
    >

      <span className="font-league text-[7rem] font-bold text-background w-[50%] text-center leading-[0.5]">
        Now,
      </span>
      <span className="font-league text-[4rem] font-bold text-background w-[50%] text-center leading-[1.2]">
        let’s get it done!<p className="font-normal text-[4rem] italic" style={{ fontFamily: 'Times New Roman, Times, serif' }}>Ping me on WhatsApp</p>
      </span>

      <button className="bg-primary text-background px-4 py-2 rounded-full rounded-full hover:bg-primary/90 transition-colors">
        <Link
          href="https://wa.me/393447158981"
          target="_blank"
          className="whatsapp rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap text-neutral hover:text-highlights font-space text-lg"
        >
          {t("contactButton")} <FaWhatsapp />
        </Link>
      </button>

    </section>
  );
};

export default Contact;
