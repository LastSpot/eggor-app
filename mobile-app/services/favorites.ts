import { supabase } from "@/lib/supabase";

export const getFavorites = async (user_id: string) => {
  const { data, error } = await supabase
    .from("favorites")
    .select("location_id, locations (*)")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false });
  if (error) {
    throw error;
  }
  return data;
};

export const modifyFavorite = async (user_id: string, location_id: string) => {
  const { data, error } = await supabase
    .from("favorites")
    .select("*")
    .eq("user_id", user_id)
    .eq("location_id", location_id);

  if (error) {
    throw error;
  }

  if (data) {
    await supabase.from("favorites").delete().eq("user_id", user_id).eq("location_id", location_id);
  } else {
    const { error } = await supabase.from("favorites").insert({ user_id, location_id }).select();
    if (error) {
      throw error;
    }
  }
  return;
};
