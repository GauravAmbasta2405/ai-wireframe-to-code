import { SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";
import ProfileAvatar from "./ProfileAvatar";
import Image from "next/image";

function AppHeader({ hideSidebar = false }) {
  return (
    <header className="w-full border-b bg-white">
      <div
        className="
        max-w-[85rem] 
        mx-auto 
        px-4 
        py-3 
        flex 
        items-center 
        justify-between
      "
      >
        {/* LEFT */}
        {!hideSidebar ? (
          <SidebarTrigger />
        ) : (
          <div className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="logo"
              width={40}
              height={40}
              className="rounded"
            />
            <h2 className="font-bold text-lg">
              Wireframe<span className="text-blue-600">2</span>Code
            </h2>
          </div>
        )}

        {/* RIGHT */}
        <ProfileAvatar />
      </div>
    </header>
  );
}

export default AppHeader;
