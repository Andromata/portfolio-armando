"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { Mail, MessageSquare, Send } from "lucide-react";
import { useTranslations } from "next-intl";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // const t = useTranslations("contact");

  useGSAP(() => {
    if (!sectionRef.current || !cardRef.current) return;

    // Estado inicial: card oculta
    gsap.set(cardRef.current, {
      opacity: 0,
      y: 100,
      scale: 0.9,
    });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 70%",
      end: "top 30%",
      scrub: 1,
      onEnter: () => {
        gsap.to(cardRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(cardRef.current, {
          opacity: 0,
          y: 100,
          scale: 0.9,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });
  }, []);

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center bg-background px-4 py-20"
    >
      <div
        ref={cardRef}
        className="w-full max-w-2xl bg-secondary rounded-3xl p-8 md:p-12 shadow-2xl border border-primary/20"
      >
        <div className="flex flex-col items-center text-center gap-6">
          {/* Icono */}
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <Mail className="w-8 h-8 text-primary" />
          </div>

          {/* Título */}
          <h2 className="font-league text-league-h2 text-highlights">
            Contact Me
          </h2>

          {/* Subtítulo */}
          <p className="font-space text-space-p text-neutral max-w-md">
            Let's work together to bring your ideas to life
          </p>

          {/* Formulario */}
          <form className="w-full flex flex-col gap-4 mt-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="font-space text-space-p text-highlights text-left"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 rounded-xl bg-background border border-primary/30 text-neutral font-space text-space-p focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="font-space text-space-p text-highlights text-left"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 rounded-xl bg-background border border-primary/30 text-neutral font-space text-space-p focus:outline-none focus:border-primary transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-space text-space-p text-highlights text-left"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-background border border-primary/30 text-neutral font-space text-space-p focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder={"Tell me about your project..."}
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-primary text-white font-space text-space-p py-4 rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
