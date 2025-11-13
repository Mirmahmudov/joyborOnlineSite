"use client";

import { RippleButton } from "@/components/ui/shadcn-io/ripple-button";
import React, { useState } from "react";
import { FaLocationDot, FaHeart, FaRegHeart } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { MdDoneAll } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import Images from "./Images";

interface CardProps {
  title?: string;
  location?: string;
  availableSpots?: number;
  amenities?: string[];
  description?: string;
  price?: string;
  rating?: number;
  type?: "hostel" | "apartment";
}

const Card = ({
  title = "TATU Yotoqxonasi",
  location = "Mustaqillik 165, Toshkent",
  availableSpots = 30,
  amenities = ["wifi", "kir yuvish", "darsxona"],
  description = "Talabalar uchun qulay va arzon talabalar turar joyi.",
  price = "300,000 so&apos;m/oy",
  rating = 4.5,
  type = "hostel",
}: CardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="card w-full md:w-[48%] lg:w-[30%] border border-mainColor/20 rounded-2xl overflow-hidden shadow-xl hover-lift hover:border-mainColor/40 transition-all animate-scale-in bg-white dark:bg-gray-900">
      <div className="relative">
        <Images />
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white hover:scale-110 transition-all shadow-lg z-10"
        >
          {isLiked ? (
            <FaHeart className="text-red-500 text-xl" />
          ) : (
            <FaRegHeart className="text-gray-600 text-xl" />
          )}
        </button>
        <div className="absolute top-3 left-3 bg-mainColor text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
          {type === "hostel" ? "Yotoqxona" : "Kvartira"}
        </div>
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <FaStar className="text-yellow-500" />
          <span className="font-semibold text-sm">{rating}</span>
        </div>
      </div>
      <div className="p-4">
        <h2 className="mb-2 font-bold text-mainColor text-xl">{title}</h2>
        <h4 className="flex items-center gap-2 mb-2 text-green-600 font-medium">
          <FaLocationDot /> {location}
        </h4>
        <h4 className="flex items-center gap-2 mb-2 text-muted-foreground">
          <FiUsers />
          bo&apos;sh joylar {availableSpots}+
        </h4>
        <div className="flex items-center flex-wrap gap-2 mb-3">
          {amenities.map((amenity, index) => (
            <span
              key={index}
              className="flex items-center gap-1 text-[14px] bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full font-medium"
            >
              <MdDoneAll className="text-green-600" /> {amenity}
            </span>
          ))}
        </div>
        <p className="text-[15px] mb-3 text-muted-foreground line-clamp-2">
          {description}
        </p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-mainColor font-bold text-lg">{price}</span>
        </div>
        <div className="flex items-center gap-3">
          <RippleButton
            variant={"outline"}
            className="flex-1 border-mainColor text-mainColor hover:bg-mainColor hover:text-white"
          >
            Ko&apos;rish
          </RippleButton>
          <RippleButton
            variant={"outline"}
            className="flex-1 bg-mainColor text-white hover:bg-mainColor/90 border-mainColor"
          >
            Ariza
          </RippleButton>
        </div>
      </div>
    </div>
  );
};

export default Card;
