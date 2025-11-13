"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaSearch, FaMapMarkerAlt, FaBed, FaHeart, FaStar, FaBath } from "react-icons/fa";
import { Card } from "@/components/ui/card";

interface Apartment {
  id: number;
  title: string;
  location: string;
  price: string;
  rooms: number;
  bathrooms: number;
  area: number;
  rating: number;
  available: boolean;
  image: string;
}

const ApartmentsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [apartments] = useState<Apartment[]>([
    {
      id: 1,
      title: "Zamonaviy 2 xonali kvartira",
      location: "Toshkent, Yunusobod",
      price: "2,500,000 so&apos;m/oy",
      rooms: 2,
      bathrooms: 1,
      area: 65,
      rating: 4.7,
      available: true,
      image: "/imgs/apt1.jpg",
    },
    {
      id: 2,
      title: "Talabalar uchun 3 xonali",
      location: "Toshkent, Chilonzor",
      price: "3,000,000 so&apos;m/oy",
      rooms: 3,
      bathrooms: 2,
      area: 80,
      rating: 4.5,
      available: true,
      image: "/imgs/apt2.jpg",
    },
    {
      id: 3,
      title: "Qulay 1 xonali kvartira",
      location: "Toshkent, Sergeli",
      price: "1,800,000 so&apos;m/oy",
      rooms: 1,
      bathrooms: 1,
      area: 45,
      rating: 4.3,
      available: false,
      image: "/imgs/apt3.jpg",
    },
    {
      id: 4,
      title: "Keng 4 xonali kvartira",
      location: "Toshkent, Mirzo Ulug'bek",
      price: "4,000,000 so&apos;m/oy",
      rooms: 4,
      bathrooms: 2,
      area: 120,
      rating: 4.9,
      available: true,
      image: "/imgs/apt4.jpg",
    },
  ]);

  const filteredApartments = apartments.filter(
    (apt) =>
      apt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-10 px-4 animate-fade-in">
      <div className="text-center mb-10 animate-slide-in-left">
        <h1 className="text-4xl font-bold mb-4 text-mainColor">Ijara xonadonlar</h1>
        <p className="text-muted-foreground text-lg">
          Talabalar uchun qulay va arzon kvartiralar
        </p>
      </div>

      {/* Qidiruv */}
      <div className="max-w-2xl mx-auto mb-10 animate-scale-in">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-mainColor" />
          <Input
            type="text"
            placeholder="Kvartira yoki hudud bo&apos;yicha qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 py-6 text-lg border-mainColor/30 focus:border-mainColor shadow-lg"
          />
        </div>
      </div>

      {/* Statistika */}
      <div className="grid md:grid-cols-4 gap-4 mb-10">
        <Card className="p-4 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-linear-to-br from-mainColor/5 to-transparent">
          <h3 className="text-2xl font-bold text-mainColor">{apartments.length}</h3>
          <p className="text-muted-foreground">Jami kvartiralar</p>
        </Card>
        <Card className="p-4 text-center border-green-200 hover:border-green-400 hover:shadow-lg transition-all bg-linear-to-br from-green-50 to-transparent">
          <h3 className="text-2xl font-bold text-green-600">
            {apartments.filter((a) => a.available).length}
          </h3>
          <p className="text-muted-foreground">Mavjud</p>
        </Card>
        <Card className="p-4 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-linear-to-br from-mainColor/5 to-transparent">
          <h3 className="text-2xl font-bold text-mainColor">1.8M</h3>
          <p className="text-muted-foreground">O&apos;rtacha narx</p>
        </Card>
        <Card className="p-4 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-linear-to-br from-mainColor/5 to-transparent">
          <h3 className="text-2xl font-bold text-mainColor">4.6</h3>
          <p className="text-muted-foreground">O&apos;rtacha reyting</p>
        </Card>
      </div>

      {/* Kvartiralar ro&apos;yxati */}
      <div className="flex items-center flex-wrap justify-between gap-6">
        {filteredApartments.map((apartment) => (
          <div key={apartment.id} className="w-full md:w-[48%] lg:w-[30%]">
            <div className="border border-mainColor/20 rounded-2xl overflow-hidden shadow-xl hover-lift hover:border-mainColor/40 transition-all bg-white dark:bg-gray-900">
              <div className="relative">
                <div className="h-48 bg-linear-to-br from-mainColor/20 to-mainColor/50 flex items-center justify-center">
                  <FaBed className="text-6xl text-mainColor/40" />
                </div>
                <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white hover:scale-110 transition-all shadow-lg">
                  <FaHeart className="text-red-500" />
                </button>
                {apartment.available ? (
                  <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                    Mavjud
                  </div>
                ) : (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                    Band
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <FaStar className="text-yellow-500" />
                  <span className="font-semibold text-sm">{apartment.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-xl mb-2 text-mainColor">{apartment.title}</h3>
                <div className="space-y-2 text-sm mb-4">
                  <p className="flex items-center gap-2 text-green-600 font-medium">
                    <FaMapMarkerAlt />
                    {apartment.location}
                  </p>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <FaBed />
                      {apartment.rooms} xona
                    </p>
                    <p className="flex items-center gap-2">
                      <FaBath />
                      {apartment.bathrooms} hammom
                    </p>
                  </div>
                  <p className="text-muted-foreground">
                    Maydon: {apartment.area} m²
                  </p>
                  <p className="flex items-center gap-2 font-bold text-mainColor text-lg">
                    {apartment.price}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button className="flex-1 border-mainColor text-mainColor hover:bg-mainColor hover:text-white" variant="outline">
                    Ko&apos;rish
                  </Button>
                  <Button className="flex-1 bg-mainColor hover:bg-mainColor/90 text-white">
                    Ariza
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApartments.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted-foreground text-lg">
            Qidiruv bo&apos;yicha natija topilmadi
          </p>
        </div>
      )}
    </div>
  );
};

export default ApartmentsPage;
