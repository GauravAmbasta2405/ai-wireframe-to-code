"use client";
import React from "react";
import { supabase } from "@/lib/supasbase";

function Authentication({ children }: { children: React.ReactNode }) {
  const onButtonPress = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (error) {
      console.error("Login error:", error.message);
    }
  };

  return (
    <div onClick={onButtonPress} className="cursor-pointer">
      {children}
    </div>
  );
}

export default Authentication;
