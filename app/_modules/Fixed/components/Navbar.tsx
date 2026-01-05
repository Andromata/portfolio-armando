"use client";
import LogTaz from "../../../components/LogTaz";
import MenuButton from "./MenuButton";

const Navbar = () => {
  return (
    <nav className="fixed z-[200] top-0 right-0 flex flex-row w-full p-5 justify-between items-center">
      <LogTaz />
      <MenuButton />
    </nav>
  );
};

export default Navbar;
