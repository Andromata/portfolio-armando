"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface MenuContextType {
  isMenuOpen: boolean;
  buttonPosition: { x: number; y: number } | null;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: (position?: { x: number; y: number }) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [buttonPosition, setButtonPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = (position?: { x: number; y: number }) => {
    if (position) {
      setButtonPosition(position);
    }
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <MenuContext.Provider
      value={{ isMenuOpen, buttonPosition, openMenu, closeMenu, toggleMenu }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error("useMenu debe ser usado dentro de un MenuProvider");
  }
  return context;
};
