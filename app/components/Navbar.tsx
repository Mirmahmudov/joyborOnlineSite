"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import Link from "next/link";
import ThemeToggle from "./ui/ThemeToggle";
import { RippleButton } from "@/components/ui/shadcn-io/ripple-button";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  return (
    <>
      <div className="border-b border-mainColor/10 bg-white/80 dark:bg-gray-900/80 fixed w-full top-0 z-10 backdrop-blur-xl shadow-sm">
        <div className="container mx-auto flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center text-mainColor font-bold text-xl hover:scale-105 transition-transform"
          >
            <img src="/imgs/darklogo.svg" alt="" className="w-10 animate-pulse" />
            JoyBor
          </Link>

          {/* Menu */}
          <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
            <Link href="/" className="hover:text-mainColor dark:text-white transition-all hover:scale-110">
              Bosh sahifa
            </Link>
            <Link
              href="/hostels"
              className="hover:text-mainColor dark:text-white transition-all hover:scale-110"
            >
              Yotoqxonalar
            </Link>
            <Link
              href="/apartments"
              className="hover:text-mainColor dark:text-white transition-all hover:scale-110"
            >
              Ijara xonadonlar
            </Link>
            <Link
              href="/saved"
              className="hover:text-mainColor dark:text-white transition-all hover:scale-110"
            >
              Saqlangan
            </Link>
            <Link
              href="/notifications"
              className="hover:text-mainColor dark:text-white transition-all hover:scale-110"
            >
              Bildirishnomalar
            </Link>
            <Link
              href="/profile"
              className="hover:text-mainColor dark:text-white transition-all hover:scale-110"
            >
              Profil
            </Link>
            <Link href="/help" className="hover:text-mainColor dark:text-white transition-all hover:scale-110">
              Yordam
            </Link>
          </nav>
          <div className="flex gap-3 items-center">
            <ThemeToggle />

            <div className="hidden md:flex gap-3">
              <Link href="/login">
                <RippleButton variant="outline" className="cursor-pointer">
                  Kirish
                </RippleButton>
              </Link>
              <Link href="/register">
                <RippleButton className="bg-mainColor hover:bg-mainColor hover:opacity-80 dark:text-white">
                  Ro&apos;yxatdan o&apos;tish
                </RippleButton>
              </Link>
            </div>

            <MobileMenu />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
