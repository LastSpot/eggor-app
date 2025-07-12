"use server";

import { createClient } from "@/lib/supabase/server";

export async function getCash() {
  const supabase = await createClient();

  const { data, error } = await supabase.from("cash").select("*").single();

  if (error) {
    throw new Error(error.message);
  }

  return data.cash;
}
