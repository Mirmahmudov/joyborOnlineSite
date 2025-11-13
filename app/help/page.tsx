"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaQuestionCircle, FaEnvelope, FaPhone, FaSearch, FaChevronDown, FaChevronUp } from "react-icons/fa";

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const HelpPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "Qanday qilib ro&apos;yxatdan o&apos;taman?",
      answer: "Ro&apos;yxatdan o&apos;tish uchun yuqori o&apos;ng burchakdagi 'Ro&apos;yxatdan o&apos;tish' tugmasini bosing va kerakli ma'lumotlarni kiriting.",
      category: "Umumiy",
    },
    {
      id: 2,
      question: "Yotoqxona narxlari qancha?",
      answer: "Yotoqxona narxlari 250,000 so&apos;mdan 500,000 so&apos;mgacha o&apos;zgaradi. Aniq narxlar har bir yotoqxona sahifasida ko&apos;rsatilgan.",
      category: "Narxlar",
    },
    {
      id: 3,
      question: "E'lonni qanday saqlash mumkin?",
      answer: "E'lon kartochkasidagi yurak belgisini bosing va u avtomatik ravishda 'Saqlangan' bo&apos;limiga qo&apos;shiladi.",
      category: "Funksiyalar",
    },
    {
      id: 4,
      question: "To&apos;lovni qanday amalga oshiraman?",
      answer: "To&apos;lovni naqd yoki bank kartasi orqali amalga oshirishingiz mumkin. Batafsil ma'lumot uchun yotoqxona bilan bog'laning.",
      category: "To&apos;lov",
    },
    {
      id: 5,
      question: "Yotoqxonada internet bormi?",
      answer: "Ko&apos;pchilik yotoqxonalarda bepul Wi-Fi mavjud. Aniq ma'lumot uchun yotoqxona tavsifini o&apos;qing.",
      category: "Xizmatlar",
    },
    {
      id: 6,
      question: "Shartnomani qanday bekor qilaman?",
      answer: "Shartnomani bekor qilish uchun kamida 1 oy oldin xabar berish kerak. Batafsil shartlar shartnomada ko&apos;rsatilgan.",
      category: "Shartnoma",
    },
  ];

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="container mx-auto py-10 px-4 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 animate-slide-in-left">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3 text-mainColor">
            <FaQuestionCircle className="text-mainColor animate-bounce" />
            Yordam Markazi
          </h1>
          <p className="text-muted-foreground text-lg">
            Sizga qanday yordam bera olamiz?
          </p>
        </div>

        {/* Qidiruv */}
        <div className="mb-10 animate-scale-in">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-mainColor" />
            <Input
              type="text"
              placeholder="Savol qidiring..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-6 text-lg border-mainColor/30 focus:border-mainColor shadow-lg"
            />
          </div>
        </div>

        {/* Tez yordam */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <Card className="p-6 hover:shadow-xl transition-all border-mainColor/20 hover:border-mainColor/40 bg-gradient-to-br from-mainColor/5 to-transparent">
            <FaEnvelope className="text-4xl text-mainColor mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email orqali</h3>
            <p className="text-muted-foreground mb-4">
              Bizga email yuboring va 24 soat ichida javob olamiz
            </p>
            <p className="text-mainColor font-semibold">support@joybor.uz</p>
          </Card>

          <Card className="p-6 hover:shadow-xl transition-all border-mainColor/20 hover:border-mainColor/40 bg-gradient-to-br from-mainColor/5 to-transparent">
            <FaPhone className="text-4xl text-mainColor mb-4" />
            <h3 className="text-xl font-semibold mb-2">Telefon orqali</h3>
            <p className="text-muted-foreground mb-4">
              Dushanba-Juma: 9:00 - 18:00
            </p>
            <p className="text-mainColor font-semibold">+998 71 123 45 67</p>
          </Card>
        </div>

        {/* Ko&apos;p so&apos;raladigan savollar */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Ko&apos;p so&apos;raladigan savollar</h2>
          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <Card key={faq.id} className="overflow-hidden border-mainColor/10 hover:border-mainColor/30 hover:shadow-lg transition-all">
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-4 flex items-center justify-between hover:bg-mainColor/5 transition-all"
                >
                  <div className="flex items-start gap-3 text-left">
                    <FaQuestionCircle className="text-mainColor mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg">{faq.question}</h3>
                      <span className="text-sm text-muted-foreground">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                  {openFAQ === faq.id ? (
                    <FaChevronUp className="text-mainColor flex-shrink-0" />
                  ) : (
                    <FaChevronDown className="text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {openFAQ === faq.id && (
                  <div className="p-4 pt-0 border-t">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <Card className="p-10 text-center border-mainColor/20">
              <p className="text-muted-foreground">
                Qidiruv bo&apos;yicha natija topilmadi
              </p>
            </Card>
          )}
        </div>

        {/* Qo&apos;shimcha yordam */}
        <Card className="mt-10 p-8 text-center bg-gradient-to-br from-mainColor/10 to-mainColor/5 border-mainColor/30 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 text-mainColor">Javob topa olmadingizmi?</h3>
          <p className="text-muted-foreground mb-6">
            Bizning yordam markazimiz bilan bog'laning va biz sizga yordam beramiz
          </p>
          <Button className="bg-mainColor hover:bg-mainColor/90 shadow-lg hover:shadow-xl transition-all">
            Bog'lanish
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default HelpPage;
