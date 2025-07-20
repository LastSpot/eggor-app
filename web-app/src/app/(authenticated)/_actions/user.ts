"use server";

import { createClient } from "@/lib/supabase/server";

export async function getUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    console.error(error);
    return {
      id: null,
      email: null,
      name: null,
      avatar: null,
      provider: null,
    };
  }
  return {
    id: data.user?.id,
    email: data.user?.email,
    name: data.user?.user_metadata.display_name,
    avatar: data.user?.user_metadata.avatar_url,
    provider: data.user?.app_metadata.provider,
  };
}
