import { FaWhatsapp } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

/** Closing call to action, kept in the original editorial typography. */
const Contact = () => {
  const t = useTranslations("contactSection");
  const newTab = <span className="sr-only"> {t("newTab")}</span>;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="w-full min-h-[100svh] flex flex-col items-center justify-center bg-secondary text-background px-5 py-24 gap-12"
    >
      <h2 id="contact-title" className="sr-only">
        {t("title")}
      </h2>

      <p className="flex flex-col items-center text-center font-league font-bold w-full sm:w-[80%] md:w-[70%] lg:w-[60%] xl:w-[50%]">
        <span className="text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] xl:text-[7rem] leading-[0.9]">
          {t("now")}
        </span>
        <span className="text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] xl:text-[4rem] leading-[1.2]">
          {t("letsGetItDone")}
        </span>
        <span
          className="font-normal italic text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem] xl:text-[4rem] leading-[1.2]"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          {t("lead")}
        </span>
      </p>

      <a
        href={site.links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-primary text-neutral px-6 py-3 rounded-full hover:bg-primary/90 hover:text-highlights transition-colors font-league text-xl focus-visible:outline-neutral"
      >
        {t("whatsapp")} <FaWhatsapp aria-hidden="true" />
        {newTab}
      </a>

      <ul className="flex flex-col sm:flex-row items-center gap-x-10 gap-y-4 font-space text-space-p">
        <li>
          <a href={site.links.email} className="border-b border-background/40 hover:border-primary transition-colors">
            <span className="text-background/60">{t("email")} · </span>
            {site.email}
          </a>
        </li>
        <li>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-background/40 hover:border-primary transition-colors"
          >
            {t("linkedin")} <span aria-hidden="true">↗</span>
            {newTab}
          </a>
        </li>
      </ul>

      <p className="font-space text-space-p-small text-background/60">{t("location")}</p>
    </section>
  );
};

export default Contact;
