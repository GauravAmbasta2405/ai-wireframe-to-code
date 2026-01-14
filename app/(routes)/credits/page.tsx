"use client";
import { useAuthContext } from "@/app/provider";
import axios from "axios";
import React, { useEffect, useState } from "react";

function Credits() {
  const { user } = useAuthContext();
  const [userData, setUserData] = useState<any>();

  useEffect(() => {
    if (user?.email) {
      GetUserCredits();
    }
  }, [user]);

  const GetUserCredits = async () => {
    try {
      const result = await axios.get("/api/user?email=" + user?.email);
      setUserData(result.data);
    } catch (error) {
      console.error("Failed to fetch credits", error);
    }
  };

  return (
    <div>
      <h2 className="font-bold text-2xl">Credits</h2>

      <div
        className="p-5 bg-slate-50 rounded-xl border
        flex justify-between items-center mt-6"
      >
        <div>
          <h2 className="font-bold text-xl">Available Credits</h2>

          <p className="text-lg text-gray-500 mt-1">
            {userData?.credits ?? 0} credits remaining
          </p>
        </div>
      </div>
    </div>
  );
}

export default Credits;
