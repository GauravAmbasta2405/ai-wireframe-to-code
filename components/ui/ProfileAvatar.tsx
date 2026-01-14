"use client";

import React from "react";
import { useAuthContext } from "@/app/provider";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supasbase";

function ProfileAvatar() {
  const { user } = useAuthContext();
  const router = useRouter();

  // handle all providers
  const avatar =
    user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null;

  const userInitial = user?.email?.charAt(0).toUpperCase() || "U";

  const onButtonPress = async () => {
    await supabase.auth.signOut();
    router.replace("/");
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="w-9 h-9 rounded-full overflow-hidden border cursor-pointer bg-gray-200">
          {avatar ? (
            <img
              src={avatar}
              alt="profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-gray-700">
              {userInitial}
            </div>
          )}
        </div>
      </PopoverTrigger>

      <PopoverContent className="w-[120px] p-2">
        <Button variant="ghost" onClick={onButtonPress} className="w-full">
          Logout
        </Button>
      </PopoverContent>
    </Popover>
  );
}

export default ProfileAvatar;
