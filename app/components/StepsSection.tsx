"use client";
import { motion } from "framer-motion";
import { Search, MessageCircle, Home } from "lucide-react";

const steps = [
  {
    id: 1,
    icon: <Search size={32} />,
    title: "1. Qidiring",
    desc: "O'zingizga mos yotoqxona yoki kvartira toping",
    color: "bg-green-100 text-green-600",
  },
  {
    id: 2,
    icon: <MessageCircle size={32} />,
    title: "2. Ariza Yuboring",
    desc: "Tanlagan joyingizga onlayn ariza yuboring",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 3,
    icon: <Home size={32} />,
    title: "3. Ko'chib O'ting",
    desc: "Tasdiqlangandan so'ng yangi uyingizga ko'chib o'ting",
    color: "bg-indigo-100 text-indigo-600",
  },
];

export default function StepsSection() {
  return (
    <section className="py-20 ">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="text-center relative"
            >
              {/* Chiziq */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-20 right-[-82px] w-[150px] h-[3px] bg-emerald-100"></div>
              )}

              <div
                className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${step.color} mb-4 shadow-md`}
              >
                {step.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
