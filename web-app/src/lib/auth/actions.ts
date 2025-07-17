"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getURL } from "@/lib/utils";
import { capitalizeFirst } from "@/lib/utils";

export async function register(data: {
  email: string;
  password: string;
  name: string;
}): Promise<{ success: boolean; error?: string }> {
  const { email, password, name } = data;
  const supabase = await createClient();
  const { data: userData, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      emailRedirectTo: `${getURL()}/signin`,
      data: {
        display_name: capitalizeFirst(name),
      },
    },
  });

  if (error) {
    return { success: false, error: error.message };
  }
  if (userData?.user?.identities?.length === 0) {
    return { success: false, error: "Account already exists" };
  }
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function login(data: { email: string; password: string }) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(data);
  if (error) {
    throw new Error(error.message);
  }
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateEmail(newEmail: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    email: newEmail,
  });
  if (error) {
    throw new Error(error.message);
  }
}

export async function forgotPassword(email: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getURL()}/api/auth/callback?next=/reset-password`,
  });
  if (error) {
    throw new Error(error.message);
  }
}

export async function resetPassword(newPassword: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  if (error) {
    throw new Error(error.message);
  }
}
