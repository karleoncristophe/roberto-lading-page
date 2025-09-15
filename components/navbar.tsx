import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import NextLink from "next/link";
import Image from "next/image";

export const Navbar = () => {
  return (
    <HeroUINavbar 
      maxWidth="xl" 
      position="sticky" 
      className="bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 backdrop-blur-sm border-b border-purple-500/20"
    >
      <NavbarContent justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-3" href="/">
            <Image
              src="/logo.jpeg"
              alt="Roberto GameDev Logo"
              width={60}
              height={60}
              className="rounded-lg"
            />
            <p className="font-bold text-white">Roberto GameDev</p>
          </NextLink>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem>
          <Button
            as="a"
            href="https://wa.me/5538933006918?text=Olá! Gostaria de conversar sobre um projeto."
            target="_blank"
            rel="noopener noreferrer"
            color="success"
            variant="flat"
            size="sm"
            startContent={<span className="text-lg">💬</span>}
            className="bg-green-500/20 text-green-300 border border-green-400/30 hover:bg-green-500/30"
            aria-label="Entrar em contato via WhatsApp"
          >
            WhatsApp
          </Button>
        </NavbarItem>
      </NavbarContent>
    </HeroUINavbar>
  );
};
