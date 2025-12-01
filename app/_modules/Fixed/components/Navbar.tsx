"use client";
import { Share_Tech_Mono } from "next/font/google";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import MenuButton from "./MenuButton";
import { useTranslations } from "next-intl";
import Print from "@/app/components/icons/Print";
import Link from "next/link";
import { Linkedin, MessageCircle, Mail } from "lucide-react";
import clsx from "clsx";

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-share-tech-mono",
  display: "swap",
  fallback: ['Courier New', 'Courier', 'monospace'],
});

const Navbar = () => {
  const tMenu = useTranslations("menu");
  const pathname = usePathname();
  const isCVPage = pathname?.includes("/cv");

  return (
    <nav className={clsx(
      shareTechMono.className,
      "fixed z-[15] top-3 right-3 flex flex-row w-auto p-1 items-center rounded-[50px] justify-end text-white text-sm",
      "bg-gradient-to-br from-black/70 to-black/50 backdrop-blur-[20px] backdrop-saturate-[180%] shadow-[0_8px_32px_rgba(0,0,0,0.37),_0_4px_16px_rgba(0,0,0,0.2),_inset_0_1px_0_rgba(255,255,255,0.1)] border border-white/10",
      "md:gap-[50px] md:p-[2vw] md:top-0 md:w-full md:h-[60px] md:rounded-[0px] justify-between md:right-0"
      )}>
      <span className="text-white hidden md:flex md:text-3xl whitespace-nowrap relative z-10">
        ANGELO ZAR
      </span>
      {isCVPage && (
        <button
          onClick={() => window.print()}
          className={`${styles.printButton} ${shareTechMono.className} relative z-10`}
        >
          <Print width={24} height={24} color="#FFFFFF" />
          {tMenu("printButton")}
        </button>
      )}
      <div className="flex flex-row items-center gap-3 max-h-fit relative z-10">
        <div className="flex flex-row items-center gap-3 hidden md:flex">
          <Link
            href="https://www.linkedin.com/in/aazarate/"
            target="_blank"
            className="linkedin rounded-lg transition-colors"
          >
            <Linkedin
              width={20}
              height={20}
            />
          </Link>
          <Link
            href="https://wa.me/393447158981"
            target="_blank"
            className="whatsapp rounded-lg transition-colors"
          >
            <MessageCircle width={20} height={20} />
          </Link>
          <Link
            href="mailto:angelo.zar@gmail.com"
            target="_blank"
            className="mail rounded-lg transition-colors"
          >
            <Mail width={20} height={20} />
          </Link>
        </div>
        <MenuButton className="flex" />
      </div>
    </nav>
  );
};

export default Navbar;
