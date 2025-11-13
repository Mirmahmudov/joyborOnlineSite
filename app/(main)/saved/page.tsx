"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaHeart, FaMapMarkerAlt, FaBed, FaDollarSign, FaTrash } from "react-icons/fa";

interface SavedItem {
  id: number;
  title: string;
  location: string;
  price: string;
  rooms: number;
  image: string;
  type: "hostel" | "apartment";
  savedDate: string;
}

const SavedPage = () => {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([
    {
      id: 1,
      title: "TATU yotoqxonasi",
      location: "Toshkent, Chilonzor",
      price: "300,000 so&apos;m/oy",
      rooms: 4,
      image: "/imgs/hostel1.jpg",
      type: "hostel",
      savedDate: "2024-01-15",
    },
    {
      id: 2,
      title: "Zamonaviy 2 xonali kvartira",
      location: "Toshkent, Yunusobod",
      price: "2,500,000 so&apos;m/oy",
      rooms: 2,
      image: "/imgs/apartment1.jpg",
      type: "apartment",
      savedDate: "2024-01-14",
    },
    {
      id: 3,
      title: "Talabalar uchun yotoqxona",
      location: "Toshkent, Sergeli",
      price: "250,000 so&apos;m/oy",
      rooms: 6,
      image: "/imgs/hostel2.jpg",
      type: "hostel",
      savedDate: "2024-01-13",
    },
  ]);

  const [filter, setFilter] = useState<"all" | "hostel" | "apartment">("all");

  const removeFromSaved = (id: number) => {
    setSavedItems(savedItems.filter((item) => item.id !== id));
  };

  const filteredItems =
    filter === "all"
      ? savedItems
      : savedItems.filter((item) => item.type === filter);

  return (
    <div className="container mx-auto py-10 px-4 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 animate-slide-in-left">
          <h1 className="text-3xl font-bold flex items-center gap-3 mb-4 text-mainColor">
            <FaHeart className="text-red-500 animate-pulse" />
            Saqlangan e'lonlar
          </h1>
          <p className="text-muted-foreground text-lg">
            Sizga yoqqan e'lonlar bu yerda saqlanadi
          </p>
        </div>

        {/* Filter */}
        <div className="flex gap-3 mb-6 flex-wrap animate-slide-in-right">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className={filter === "all" ? "bg-mainColor hover:bg-mainColor/80 shadow-lg" : "border-mainColor/30 hover:border-mainColor"}
          >
            Barchasi ({savedItems.length})
          </Button>
          <Button
            variant={filter === "hostel" ? "default" : "outline"}
            onClick={() => setFilter("hostel")}
            className={filter === "hostel" ? "bg-mainColor hover:bg-mainColor/80 shadow-lg" : "border-mainColor/30 hover:border-mainColor"}
          >
            Yotoqxonalar ({savedItems.filter((i) => i.type === "hostel").length})
          </Button>
          <Button
            variant={filter === "apartment" ? "default" : "outline"}
            onClick={() => setFilter("apartment")}
            className={
              filter === "apartment" ? "bg-mainColor hover:bg-mainColor/80 shadow-lg" : "border-mainColor/30 hover:border-mainColor"
            }
          >
            Kvartiralar ({savedItems.filter((i) => i.type === "apartment").length})
          </Button>
        </div>

        {/* Saved Items */}
        {filteredItems.length === 0 ? (
          <Card className="p-10 text-center border-mainColor/20">
            <FaHeart className="text-6xl text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Saqlangan e'lonlar yo&apos;q
            </h3>
            <p className="text-muted-foreground">
              E&apos;lonlarni saqlash uchun yurak belgisini bosing
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all border-mainColor/10 hover:border-mainColor/30">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-mainColor/20 to-mainColor/50 flex items-center justify-center">
                    <FaHeart className="text-6xl text-mainColor/40" />
                  </div>
                  <div className="absolute top-3 right-3 bg-mainColor text-white px-3 py-1 rounded-full text-sm font-medium">
                    {item.type === "hostel" ? "Yotoqxona" : "Kvartira"}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <p className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-mainColor" />
                      {item.location}
                    </p>
                    <p className="flex items-center gap-2">
                      <FaBed className="text-mainColor" />
                      {item.rooms} xonali
                    </p>
                    <p className="flex items-center gap-2 font-semibold text-mainColor">
                      <FaDollarSign />
                      {item.price}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-mainColor hover:bg-mainColor/80">
                      Ko&apos;rish
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => removeFromSaved(item.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 border-red-200"
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedPage;
