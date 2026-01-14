"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CloudUpload, Loader2Icon, WandSparkles, X } from "lucide-react";
import Image from "next/image";
import React, { ChangeEvent, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { useAuthContext } from "@/app/provider";
import { useRouter } from "next/navigation";
import Constants from "@/data/constant";
import { toast } from "sonner";
import { uploadToSupabase } from "@/lib/uploadToSupabase";
import { v4 as uuidv4 } from "uuid";

function ImageUpload() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [model, setModel] = useState<string>();
  const [description, setDescription] = useState<string>();
  const { user } = useAuthContext();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Image selection
  const OnImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files[0]) {
      const imageUrl = URL.createObjectURL(files[0]);
      setFile(files[0]);
      setPreviewUrl(imageUrl);
    }
  };

  const OnConverToCodeButtonClick = async () => {
    if (!file || !model || !description) {
      toast("Please fill all fields.");
      return;
    }

    if (!user?.email) {
      toast("User not authenticated.");
      return;
    }

    try {
      setLoading(true);

      // 1. Upload to Supabase
      const imageUrl = await uploadToSupabase(file);

      const uid = uuidv4();

      // 2. Save record
      const result = await axios.post("/api/wireframe-to-code", {
        uid,
        description,
        imageUrl,
        model,
        email: user.email,
      });

      // 3. Handle credit error properly
      if (result.data?.error) {
        toast(result.data.error);
        setLoading(false);
        return;
      }

      // 4. Redirect ONLY on success
      router.push("/view-code/" + uid);
    } catch (error: any) {
      console.error("UPLOAD ERROR =>", error);

      if (error?.response?.status === 403) {
        toast("Your credit limit has been reached.");
      } else {
        toast("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {!previewUrl ? (
          <div className="p-7 border border-dashed rounded-md shadow-md flex flex-col items-center justify-center">
            <CloudUpload className="h-10 w-10 text-primary" />
            <h2 className="font-bold text-lg">Upload Image</h2>

            <p className="text-gray-400 mt-2">
              Click button to select wireframe image
            </p>

            <div className="p-5 border border-dashed w-full flex mt-4 justify-center">
              <label htmlFor="imageSelect">
                <h2 className="p-2 bg-blue-100 font-bold text-primary rounded-md px-5 cursor-pointer">
                  Select Image
                </h2>
              </label>
            </div>

            <input
              type="file"
              id="imageSelect"
              className="hidden"
              accept="image/*"
              onChange={OnImageSelect}
            />
          </div>
        ) : (
          <div className="p-5 border border-dashed">
            <Image
              src={previewUrl}
              alt="preview"
              width={500}
              height={500}
              className="w-full h-auto object-contain"
            />

            <X
              className="flex justify-end w-full cursor-pointer"
              onClick={() => {
                setPreviewUrl(null);
                setFile(null);
              }}
            />
          </div>
        )}

        <div className="p-7 border shadow-md rounded-lg">
          <h2 className="font-bold text-lg mb-3">Select AI Model</h2>

          <Select onValueChange={(value) => setModel(value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select AI Model" />
            </SelectTrigger>

            <SelectContent
              className="relative z-[9999] bg-white"
              position="popper"
              sideOffset={5}
            >
              {Constants?.AiModelList.map((model, index) => (
                <SelectItem value={model.name} key={index}>
                  <div className="flex items-center gap-2">
                    <Image
                      src={model.icon}
                      alt={model.name}
                      width={25}
                      height={25}
                    />
                    <h2>{model.name}</h2>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <h2 className="font-bold text-lg mt-10">Enter description</h2>

          <Textarea
            onChange={(event) => setDescription(event.target.value)}
            className="mt-3 h-[150px]"
            placeholder="Describe your webpage"
          />
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center">
        <Button onClick={OnConverToCodeButtonClick} disabled={loading}>
          {loading ? (
            <Loader2Icon className="animate-spin" />
          ) : (
            <WandSparkles />
          )}
          Convert to Code
        </Button>
      </div>
    </div>
  );
}

export default ImageUpload;
