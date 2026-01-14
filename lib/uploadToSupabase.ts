import { supabase } from "./supasbase";

export const uploadToSupabase = async (file: File) => {
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("File size must be less than 10MB");
  }

  const filePath = `uploads/${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("FrameCraftAI")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error(error);
    throw error;
  }

  const { data } = supabase.storage.from("FrameCraftAI").getPublicUrl(filePath);

  return data.publicUrl;
};
