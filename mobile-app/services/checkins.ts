import { supabase } from "@/lib/supabase";
import { Checkin } from "@/types/Checkin";

export const insertCheckin = async (checkin: Checkin) => {
  const { error } = await supabase.rpc("insert_checkin", {
    p_user_id: checkin.user_id,
    p_checkin_location: checkin.checkin_location,
    p_actual_estimate_location: checkin.actual_estimate_location,
    p_cooldown_minutes: 5,
  });
  if (error) {
    throw error;
  }
};
