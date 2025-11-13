"use client";

import Card from "../components/Card";
import Hero from "../components/Hero";
import PixelBlast from "../components/Particles";
import Stats from "../components/Stats";
import { RippleButton } from "@/components/ui/shadcn-io/ripple-button";
import StepsSection from "../components/StepsSection";

const HomePage = () => {
  return (
    <div className="relative w-full ">
      {/* Particles background */}
      <div
        style={{
          width: "100%",
          height: 600,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <PixelBlast
          variant="circle"
          pixelSize={6}
          color="#005088"
          patternScale={3}
          patternDensity={1.2}
          pixelSizeJitter={0.5}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.6}
          edgeFade={0.25}
          transparent
        />
        <div className="absolute w-full left-1 top-0 z-2">
          <Hero />
        </div>
      </div>

      <section className="container mx-auto animate-fade-in">
        <Stats />
      </section>
      
      <section className="py-16 bg-gradient-to-b from-transparent via-mainColor/5 to-transparent">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 animate-fade-in text-mainColor">
            So&apos;nggi E&apos;lonlar
          </h2>
          <div className="flex items-center flex-wrap justify-between gap-5">
            <Card
              title="TATU Yotoqxonasi"
              location="Mustaqillik 165, Toshkent"
              availableSpots={30}
              amenities={["wifi", "kir yuvish", "darsxona"]}
              description="Talabalar uchun qulay va arzon yotoqxona. Barcha qulayliklar mavjud."
              price="300,000 so'm/oy"
              rating={4.5}
              type="hostel"
            />
            <Card
              title="Zamonaviy 2 xonali kvartira"
              location="Yunusobod, Toshkent"
              availableSpots={1}
              amenities={["wifi", "mebel", "konditsioner"]}
              description="Talabalar uchun qulay 2 xonali kvartira. Metro yaqinida."
              price="2,500,000 so'm/oy"
              rating={4.8}
              type="apartment"
            />
            <Card
              title="TDTU Yotoqxonasi"
              location="Amir Temur, Toshkent"
              availableSpots={25}
              amenities={["wifi", "oshxona", "sport zali"]}
              description="TDTU talabalariga maxsus yotoqxona. Universitet yaqinida."
              price="350,000 so'm/oy"
              rating={4.6}
              type="hostel"
            />
            <Card
              title="Qulay 1 xonali kvartira"
              location="Sergeli, Toshkent"
              availableSpots={1}
              amenities={["wifi", "mebel", "issiq suv"]}
              description="Talabalar uchun arzon 1 xonali kvartira. Barcha qulayliklar bor."
              price="1,800,000 so'm/oy"
              rating={4.3}
              type="apartment"
            />
          </div>
          <RippleButton 
            variant={"outline"} 
            className="mx-auto block my-8 border-mainColor text-mainColor hover:bg-mainColor hover:text-white transition-all px-8 py-3 text-lg font-medium"
          >
            Barcha E&apos;lonlarni Ko&apos;rish
          </RippleButton>
        </div>
      </section>
      
      <section className="text-center py-16 container mx-auto">
        <h1 className="mb-5 text-4xl font-bold text-mainColor animate-fade-in">
          Qanday Ishlaydi?
        </h1>
        <h4 className="text-xl text-muted-foreground mb-10">
          Uch oddiy qadamda o&apos;zingizga mos yashash joyini toping
        </h4>
        <StepsSection />
      </section>
      
      <section className="text-center py-20 bg-gradient-to-br from-mainColor/10 via-mainColor/5 to-transparent">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-mainColor animate-fade-in">
            Bugun O&apos;z Uyingizni Toping!
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Minglab talabalar bizning platformamiz orqali o&apos;zlariga mos yashash
            joyini topdilar. Endi sizning navbatingiz!
          </p>
          <div className="py-10 flex items-center gap-5 justify-center flex-wrap">
            <RippleButton 
              variant={"outline"}
              className="bg-mainColor text-white hover:bg-mainColor/90 border-mainColor px-8 py-6 text-lg"
            >
              Ro&apos;yxatdan o&apos;tish
            </RippleButton>
            <RippleButton 
              variant={"outline"}
              className="border-mainColor text-mainColor hover:bg-mainColor hover:text-white px-8 py-6 text-lg"
            >
              Batafsil ma&apos;lumotlar
            </RippleButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
