"use client"
import { Button } from "@/components/ui/button";
import { MenuIcon } from "lucide-react";
import { useMenu } from "../_context";
import { MenuButton } from "./MenuButton";
import { FullScreenMenu } from "./FullScreenMenu";

const Menu = ({ children }: { children: React.ReactNode }) => {

  return (
    <div className="relative w-full h-full bg-none">
      <MenuButton />
      <FullScreenMenu />
      {children}
    </div>
  )
}

export default Menu;
