"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getURL } from "@/lib/utils";

export async function register(data: {
  email: string;
  password: string;
  name: string;
}) {
  const { email, password, name } = data;
  const supabase = await createClient();
  const { data: userData, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      emailRedirectTo: `${getURL()}/signin`,
      data: {
        display_name: name,
      },
    },
  });

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }
  if (userData?.user?.identities?.length === 0) {
    console.log("Account already exists");
    throw new Error("Account already exists");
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
