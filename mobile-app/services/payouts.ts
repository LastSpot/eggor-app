import { supabase } from "@/lib/supabase";
import { Payout } from "@/types/Payout";

export async function getPayouts() {
  const { data, error } = await supabase.from("payouts").select("*");
  if (error) {
    throw error;
  }
  return data;
}

export async function getPayoutById(id: string) {
  const { data, error } = await supabase
    .from("payouts")
    .select("*")
    .eq("id", id);
  if (error) {
    throw error;
  }
  return data;
}

export async function insertPayout(payout: Payout) {
  const { data, error } = await supabase.from("payouts").insert(payout);
  if (error) {
    throw error;
  }
  return data;
}

export async function updatePayout(id: string, payout: Payout) {
  const { data, error } = await supabase
    .from("payouts")
    .update(payout)
    .eq("id", id);
  if (error) {
    throw error;
  }
  return data;
}
