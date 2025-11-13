"use client";

import GradientText from "@/components/GradientText"; 
import ShinyText from "@/components/ShinyText";
import { RippleButton } from "@/components/ui/shadcn-io/ripple-button";
import React from "react";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <>
      <div className="container mx-auto min-h-1.5 py-30 text-center ">
        <GradientText
          colors={["#005088", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
          animationSpeed={2}
          showBorder={false}
          className="custom-class  text-3xl p-5 mb-5"
        >
          <TypeAnimation
            className="font-bold text-3xl h-28"
            sequence={[
              "Talabalar uchun qulay turar joy toping",
              1200,
              "Yotoqxona va kvartiralarni oson izlang",
              1200,
              "Ishonchli uy egalaridan tekshirilgan e'lonlar",
              1200,
              "Joybor — talabalar uchun eng qulay uy topish platformasi",
              1200,
            ]}
            wrapper="span"
            speed={50}
            style={{ fontSize: "2em", display: "inline-block" }}
            repeat={Infinity}
          />
        </GradientText>

        <h1 className="backdrop-blur-2xl">
          <ShinyText
            text=" O'zbekistondagi eng yaxshi yotoqxonalar va ijara xonadonlarini bir
          joyda. Tez, oson va ishonchli"
            disabled={false}
            speed={5}
            className="custom-class text-mainColor text-2xl font-bold w-[50%] "
          />
        </h1>
        <div className="py-10 flex items-center gap-5 justify-center">
          <RippleButton variant={"outline"}>Yotoqxona Topish</RippleButton>
          <RippleButton variant={"outline"}>Ijara Topish</RippleButton>
        </div>
      </div>
    </>
  );
};

export default Hero;
