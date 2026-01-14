"use client";
import { useEffect } from "react";
import { supabase } from "@/lib/supasbase";

import Image from "next/image";
import Authentication from "@/components/ui/Authentication";
import { Button } from "@/components/ui/button";
import ProfileAvatar from "@/components/ui/ProfileAvatar";
import { useAuthContext } from "./provider";

export default function Home() {
  const { user } = useAuthContext();

  useEffect(() => {
    supabase.auth.getSession().then((res) => {
      console.log("SESSION =>", res.data.session);
    });
  }, []);

  console.log("CTX USER =>", user);

  return (
    <div>
      {/* HEADER */}
      <header className="flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full bg-white border-b border-gray-200 text-sm py-3 sm:py-0">
        <nav
          className="relative max-w-[85rem] w-full mx-auto px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8"
          aria-label="Global"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src={"/logo.svg"}
                alt="logo"
                width={100}
                height={100}
                className="w-[40px] h-[40px]"
              />
              <h2 className="font-bold text-lg text-gray-900">
                Wireframe2Code
              </h2>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end sm:ps-7">
            {!user?.email ? (
              <Authentication>
                <div className="flex items-center gap-x-2 font-medium text-gray-600 hover:text-indigo-600 sm:border-s sm:border-gray-300 py-2 sm:py-0 sm:ms-4 sm:my-6 sm:ps-6 cursor-pointer">
                  Get Started
                </div>
              </Authentication>
            ) : (
              <ProfileAvatar />
            )}
          </div>
        </nav>
      </header>

      {/* HERO */}
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 text-center">
        <h1 className="font-bold text-gray-900 text-4xl md:text-5xl lg:text-6xl">
          Convert Wireframe{" "}
          <span className="bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent">
            To Code
          </span>
        </h1>

        <p className="mt-5 text-lg text-gray-500">
          Instantly transform your UI wireframes into clean, production-ready
          React code using AI.
        </p>

        <div className="mt-8 flex justify-center">
          {user?.email ? (
            <a
              className="inline-flex justify-center items-center gap-x-3 
              bg-gradient-to-r from-indigo-600 to-purple-600 
              hover:opacity-90
              text-white text-sm font-medium rounded-md py-3 px-4"
              href="/dashboard"
            >
              Go to Dashboard →
            </a>
          ) : (
            <Authentication>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white">
                Get Started
              </Button>
            </Authentication>
          )}
        </div>
      </div>

      {/* IMAGE */}
      <div>
        <Image
          src={"/Wireframetocode.png"}
          alt="image"
          width={800}
          height={900}
          className="w-full h-[300px] object-contain"
          priority
        />
      </div>
    </div>
  );
}
