"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import Link from "next/link";
import { useState } from "react";
// import { Link } from "lucide-react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const RegisterPage = () => {
  const [password, setPassword] = useState(true);

  return (
    <div className="w-full h-screen fixed top-0 left-0 backdrop-blur-3xl bg-white dark:bg-gray-800 from-mainColor/10 via-mainColor/5 to-transparent dark:from-mainColor/20 dark:via-mainColor/10 flex items-center justify-center z-50">
      <Card className="w-full max-w-sm animate-scale-in shadow-2xl border-mainColor/20 hover:border-mainColor/40 transition-all">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl text-mainColor">
            Ro&apos;yxatdan O&apos;tish
          </CardTitle>
          <CardDescription className="text-base">
            Hisobingizni yarating va yashash joyingizni toping
          </CardDescription>
          <CardAction>
            <Link href={"/login"}>
              <Button
                variant="link"
                className="cursor-pointer text-mainColor hover:text-mainColor/80"
              >
                Kirish
              </Button>
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-mainColor font-medium">
                  Ism
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Ismingiz"
                  required
                  className="border-mainColor/30 focus:border-mainColor transition-all"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="surname" className="text-mainColor font-medium">
                  Familiya
                </Label>
                <Input
                  id="surname"
                  type="text"
                  placeholder="Familiyangiz"
                  required
                  className="border-mainColor/30 focus:border-mainColor transition-all"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="text-mainColor font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="text@gmail.com"
                  required
                  className="border-mainColor/30 focus:border-mainColor transition-all"
                />
              </div>
              <div className="grid gap-2">
                <Label
                  htmlFor="password"
                  className="text-mainColor font-medium"
                >
                  Parol
                </Label>
                <div className="flex items-center relative">
                  <Input
                    id="password"
                    type={password ? "password" : "text"}
                    required
                    placeholder="Parolingiz"
                    className="border-mainColor/30 focus:border-mainColor transition-all"
                  />
                  <span
                    className="absolute right-3 cursor-pointer text-xl text-mainColor hover:text-mainColor/70 transition-colors"
                    onClick={() => {
                      setPassword(!password);
                    }}
                  >
                    {password ? <FaRegEye /> : <FaRegEyeSlash />}
                  </span>
                </div>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Button
            type="submit"
            className="w-full cursor-pointer bg-mainColor hover:bg-mainColor/90 text-white shadow-lg hover:shadow-xl transition-all"
          >
            Ro&apos;yxatdan o&apos;tish
          </Button>
          <Button
            variant="outline"
            className="w-full cursor-pointer border-mainColor text-mainColor hover:bg-mainColor hover:text-white transition-all"
          >
            Google orqali ro&apos;yxatdan o&apos;tish
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default RegisterPage;
