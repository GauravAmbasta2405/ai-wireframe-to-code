"use client";

import React, { useState } from "react";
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
  const [imgError, setImgError] = useState(false);

  // Support all providers
  const avatar =
    user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null;

  const displayName = user?.user_metadata?.full_name || user?.email || "User";

  const userInitial = displayName.charAt(0).toUpperCase();

  const onButtonPress = async () => {
    await supabase.auth.signOut();
    router.replace("/");
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="w-9 h-9 rounded-full overflow-hidden border cursor-pointer bg-gray-200">
          {avatar && !imgError ? (
            <img
              src={avatar}
              alt="profile"
              className="w-full h-full object-cover"
              onError={() => setImgError(true)} // fallback if image breaks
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
