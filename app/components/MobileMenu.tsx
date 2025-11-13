"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaHome, FaBed, FaBuilding, FaHeart, FaBell, FaUser, FaQuestionCircle } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { href: "/", icon: FaHome, label: "Bosh sahifa" },
    { href: "/hostels", icon: FaBed, label: "Yotoqxonalar" },
    { href: "/apartments", icon: FaBuilding, label: "Kvartiralar" },
    { href: "/saved", icon: FaHeart, label: "Saqlangan" },
    { href: "/notifications", icon: FaBell, label: "Bildirishnomalar" },
    { href: "/profile", icon: FaUser, label: "Profil" },
    { href: "/help", icon: FaQuestionCircle, label: "Yordam" },
  ];

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50"
      >
        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-20 left-0 right-0 bg-background border-b shadow-lg z-40 p-4">
            <nav className="flex flex-col gap-3">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-mainColor/10 transition-colors"
                >
                  <item.icon className="text-mainColor" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
              <div className="border-t pt-3 mt-2 flex gap-2">
                <Link href="/login" className="flex-1" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Kirish
                  </Button>
                </Link>
                <Link href="/register" className="flex-1" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-mainColor hover:bg-mainColor/80">
                    Ro&apos;yxatdan o&apos;tish
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
};

export default MobileMenu;
