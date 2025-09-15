import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
} from "@heroui/navbar";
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
        </NavbarItem>
      </NavbarContent>
    </HeroUINavbar>
  );
};
