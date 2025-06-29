import { supabase } from "@/lib/supabase";

export async function getCash() {
  const { data, error } = await supabase
    .from("cash")
    .select("total_cash")
    .single();
  if (error) {
    throw error;
  }
  return data;
}
