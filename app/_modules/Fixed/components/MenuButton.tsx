"use client"
import styles from "./Navbar.module.css"
import { useMenu } from "../context";

const MenuButton = ({ className }: { className?: string }) => {
  const { toggleMenu } = useMenu();

  return (
    <button className={`${styles.sandwichMenu} ${className}`} onClick={toggleMenu}>
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  )
};

export default MenuButton;