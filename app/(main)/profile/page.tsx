"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaUser, FaEnvelope, FaPhone, FaUniversity, FaEdit, FaSave } from "react-icons/fa";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "Aziz Rahimov",
    email: "aziz@example.com",
    phone: "+998 90 123 45 67",
    university: "Toshkent Davlat Texnika Universiteti",
    course: "3-kurs",
    bio: "Dasturlash yo&apos;nalishi talabasi",
  });

  const handleSave = () => {
    setIsEditing(false);
    // Bu yerda ma'lumotlarni saqlash logikasi bo&apos;ladi
  };

  return (
    <div className="container mx-auto py-10 px-4 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 animate-slide-in-left">
          <h1 className="text-3xl font-bold text-mainColor">Mening Profilim</h1>
          <Button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="bg-mainColor hover:bg-mainColor/80"
          >
            {isEditing ? (
              <>
                <FaSave className="mr-2" /> Saqlash
              </>
            ) : (
              <>
                <FaEdit className="mr-2" /> Tahrirlash
              </>
            )}
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profil rasmi */}
          <Card className="p-6 text-center border-mainColor/20 hover:border-mainColor/40 transition-all">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-mainColor/20 to-mainColor/40 rounded-full flex items-center justify-center mb-4">
              <FaUser className="text-6xl text-mainColor" />
            </div>
            <h3 className="font-semibold text-xl mb-2">{userData.name}</h3>
            <p className="text-muted-foreground">{userData.course}</p>
            {isEditing && (
              <Button variant="outline" className="mt-4 w-full">
                Rasm yuklash
              </Button>
            )}
          </Card>

          {/* Ma'lumotlar */}
          <Card className="p-6 md:col-span-2 border-mainColor/20 hover:border-mainColor/40 transition-all">
            <h2 className="text-xl font-semibold mb-6">Shaxsiy ma'lumotlar</h2>
            <div className="space-y-4">
              <div>
                <Label className="flex items-center gap-2 mb-2">
                  <FaUser /> To&apos;liq ism
                </Label>
                <Input
                  value={userData.name}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setUserData({ ...userData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <Label className="flex items-center gap-2 mb-2">
                  <FaEnvelope /> Email
                </Label>
                <Input
                  value={userData.email}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setUserData({ ...userData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <Label className="flex items-center gap-2 mb-2">
                  <FaPhone /> Telefon
                </Label>
                <Input
                  value={userData.phone}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setUserData({ ...userData, phone: e.target.value })
                  }
                />
              </div>

              <div>
                <Label className="flex items-center gap-2 mb-2">
                  <FaUniversity /> Universitet
                </Label>
                <Input
                  value={userData.university}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setUserData({ ...userData, university: e.target.value })
                  }
                />
              </div>

              <div>
                <Label className="mb-2 block">Kurs</Label>
                <Input
                  value={userData.course}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setUserData({ ...userData, course: e.target.value })
                  }
                />
              </div>

              <div>
                <Label className="mb-2 block">Bio</Label>
                <textarea
                  className="w-full p-2 border rounded-md min-h-[100px]"
                  value={userData.bio}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setUserData({ ...userData, bio: e.target.value })
                  }
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Statistika */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <Card className="p-6 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-gradient-to-br from-mainColor/5 to-transparent">
            <h3 className="text-3xl font-bold text-mainColor">12</h3>
            <p className="text-muted-foreground">Saqlangan e'lonlar</p>
          </Card>
          <Card className="p-6 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-gradient-to-br from-mainColor/5 to-transparent">
            <h3 className="text-3xl font-bold text-mainColor">5</h3>
            <p className="text-muted-foreground">Mening e'lonlarim</p>
          </Card>
          <Card className="p-6 text-center border-mainColor/20 hover:border-mainColor/40 hover:shadow-lg transition-all bg-gradient-to-br from-mainColor/5 to-transparent">
            <h3 className="text-3xl font-bold text-mainColor">8</h3>
            <p className="text-muted-foreground">Bildirishnomalar</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
