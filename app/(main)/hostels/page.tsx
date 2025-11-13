"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaSearch, FaMapMarkerAlt, FaBed, FaHeart, FaStar } from "react-icons/fa";
import { Card } from "@/components/ui/card";

interface Hostel {
  id: number;
  name: string;
  university: string;
  location: string;
  price: string;
  rooms: number;
  rating: number;
  available: boolean;
  image: string;
}

const HostelsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [hostels] = useState<Hostel[]>([
    {
      id: 1,
      name: "TATU yotoqxonasi",
      university: "Toshkent Axborot Texnologiyalari Universiteti",
      location: "Toshkent, Chilonzor",
      price: "300,000 so&apos;m/oy",
      rooms: 4,
      rating: 4.5,
      available: true,
      image: "/imgs/hostel1.jpg",
    },
    {
      id: 2,
      name: "TDTU talabalar turar joyi",
      university: "Toshkent Davlat Texnika Universiteti",
      location: "Toshkent, Yunusobod",
      price: "350,000 so&apos;m/oy",
      rooms: 3,
      rating: 4.8,
      available: true,
      image: "/imgs/hostel2.jpg",
    },
    {
      id: 3,
      name: "o&apos;zMU yotoqxonasi",
      university: "o&apos;zbekiston Milliy Universiteti",
      location: "Toshkent, Olmazor",
      price: "280,000 so&apos;m/oy",
      rooms: 6,
      rating: 4.2,
      available: false,
      image: "/imgs/hostel3.jpg",
    },
    {
      id: 4,
      name: "TATU Farg'ona filiali",
      university: "TATU Farg'ona filiali",
      location: "Farg'ona",
      price: "250,000 so&apos;m/oy",
      rooms: 4,
      rating: 4.6,
      available: true,
      image: "/imgs/hostel4.jpg",
    },
  ]);

  const filteredHostels = hostels.filter(
    (hostel) =>
      hostel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hostel.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hostel.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-10 px-4 animate-fade-in">
      <div className="text-center mb-10 animate-slide-in-left">
        <h1 className="text-4xl font-bold mb-4 text-mainColor">Yotoqxonalar</h1>
        <p className="text-muted-foreground text-lg">
          O&apos;zbekiston universitetlarining eng yaxshi yotoqxonalarini toping
        </p>
      </div>

      {/* Qidiruv */}
      <div className="max-w-2xl mx-auto mb-10 animate-scale-in">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-mainColor" />
          <Input
            type="text"
            placeholder="Yotoqxona, universitet yoki shahar bo&apos;yicha qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 py-6 text-lg border-mainColor/30 focus:border-mainColor shadow-lg"
          />
        </div>
      </div>

      {/* Statistika */}
      <div className="grid md:grid-cols-4 gap-4 mb-10">
        <Card className="p-4 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-linear-to-br from-mainColor/5 to-transparent">
          <h3 className="text-2xl font-bold text-mainColor">{hostels.length}</h3>
          <p className="text-muted-foreground">Jami yotoqxonalar</p>
        </Card>
        <Card className="p-4 text-center border-green-200 hover:border-green-400 hover:shadow-lg transition-all bg-linear-to-br from-green-50 to-transparent">
          <h3 className="text-2xl font-bold text-green-600">
            {hostels.filter((h) => h.available).length}
          </h3>
          <p className="text-muted-foreground">Mavjud joylar</p>
        </Card>
        <Card className="p-4 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-linear-to-br from-mainColor/5 to-transparent">
          <h3 className="text-2xl font-bold text-mainColor">15+</h3>
          <p className="text-muted-foreground">Shaharlar</p>
        </Card>
        <Card className="p-4 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-linear-to-br from-mainColor/5 to-transparent">
          <h3 className="text-2xl font-bold text-mainColor">50+</h3>
          <p className="text-muted-foreground">Universitetlar</p>
        </Card>
      </div>

      {/* Yotoqxonalar ro&apos;yxati */}
      <div className="flex items-center flex-wrap justify-between gap-6">
        {filteredHostels.map((hostel) => (
          <div key={hostel.id} className="w-full md:w-[48%] lg:w-[30%]">
            <div className="border border-mainColor/20 rounded-2xl overflow-hidden shadow-xl hover-lift hover:border-mainColor/40 transition-all bg-white dark:bg-gray-900">
              <div className="relative">
                <div className="h-48 bg-linear-to-br from-mainColor/20 to-mainColor/50 flex items-center justify-center">
                  <FaBed className="text-6xl text-mainColor/40" />
                </div>
                <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white hover:scale-110 transition-all shadow-lg">
                  <FaHeart className="text-red-500" />
                </button>
                {hostel.available ? (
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
                  <span className="font-semibold text-sm">{hostel.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-xl mb-2 text-mainColor">{hostel.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {hostel.university}
                </p>
                <div className="space-y-2 text-sm mb-4">
                  <p className="flex items-center gap-2 text-green-600 font-medium">
                    <FaMapMarkerAlt />
                    {hostel.location}
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <FaBed />
                    {hostel.rooms} xonali
                  </p>
                  <p className="flex items-center gap-2 font-bold text-mainColor text-lg">
                    {hostel.price}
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

      {filteredHostels.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted-foreground text-lg">
            Qidiruv bo&apos;yicha natija topilmadi
          </p>
        </div>
      )}
    </div>
  );
};

export default HostelsPage;
