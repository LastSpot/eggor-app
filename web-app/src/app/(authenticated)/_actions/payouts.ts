"use server";

import { createClient } from "@/lib/supabase/server";
import { PayoutWithLocation } from "@/types/Payout";

export async function getPayouts(payoutLimit?: number) {
  const supabase = await createClient();
  const { data, error } = payoutLimit
    ? await supabase
        .from("payouts")
        .select("*, locations(name, logo_url)")
        .order("payout_date", { ascending: false })
        .limit(payoutLimit)
    : await supabase
        .from("payouts")
        .select("*, locations(name, logo_url)")
        .order("payout_date", { ascending: false });
  if (error) {
    console.error(error);
    return [];
  }
  return data as PayoutWithLocation[];
}

export async function getPayout(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("payouts")
    .select("*")
    .eq("id", id)
    .single();
  if (error) {
    console.error(error);
    return null;
  }
  return data;
}
