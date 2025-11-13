"use client";

import Link from "next/link";
import { FaFacebook, FaInstagram, FaTelegram, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-white mt-20 border-t border-mainColor/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo va tavsif */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 hover:scale-105 transition-transform">
              <img src="/imgs/darklogo.svg" alt="JoyBor" className="w-10 h-10 bg-mainColor rounded-full p-1" />
              <span className="text-2xl font-bold text-mainColor">JoyBor</span>
            </Link>
            <p className="text-gray-300 mb-4 max-w-xs">
              Talabalar uchun qulay va arzon turar joylarni topishda ishonchli hamkoringiz
            </p>
            <div className="flex gap-3">
              <a
                href="https://t.me/joybor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-mainColor/20 hover:bg-mainColor hover:scale-110 rounded-full flex items-center justify-center transition-all"
              >
                <FaTelegram size={20} />
              </a>
              <a
                href="https://instagram.com/joybor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-mainColor/20 hover:bg-mainColor hover:scale-110 rounded-full flex items-center justify-center transition-all"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://facebook.com/joybor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-mainColor/20 hover:bg-mainColor hover:scale-110 rounded-full flex items-center justify-center transition-all"
              >
                <FaFacebook size={20} />
              </a>
            </div>
          </div>

          {/* Tezkor havolalar */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-mainColor">Tezkor havolalar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link href="/hostels" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Yotoqxonalar
                </Link>
              </li>
              <li>
                <Link href="/apartments" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Kvartiralar
                </Link>
              </li>
              <li>
                <Link href="/saved" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Saqlangan
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Yordam
                </Link>
              </li>
            </ul>
          </div>

          {/* Foydalanuvchi */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-mainColor">Foydalanuvchi</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/profile" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Profil
                </Link>
              </li>
              <li>
                <Link href="/notifications" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Bildirishnomalar
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Kirish
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-300 hover:text-mainColor transition-colors hover:translate-x-1 inline-block">
                  Ro&apos;yxatdan o&apos;tish
                </Link>
              </li>
            </ul>
          </div>

          {/* Bog'lanish */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-mainColor">Bog'lanish</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300 hover:text-mainColor transition-colors">
                <FaPhone className="mt-1 flex-shrink-0 text-mainColor" />
                <span>+998 71 123 45 67</span>
              </li>
              <li className="flex items-start gap-2 text-gray-300 hover:text-mainColor transition-colors">
                <FaEnvelope className="mt-1 flex-shrink-0 text-mainColor" />
                <span>support@joybor.uz</span>
              </li>
              <li className="flex items-start gap-2 text-gray-300 hover:text-mainColor transition-colors">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0 text-mainColor" />
                <span>Toshkent, o&apos;zbekiston</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="border-t border-mainColor/20 mt-8 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
            © 2024 <span className="text-mainColor font-semibold">JoyBor</span>. Barcha huquqlar himoyalangan. 
            <span className="flex items-center gap-1">
              Ishlab chiqildi <FaHeart className="text-red-500 animate-pulse" /> bilan
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
