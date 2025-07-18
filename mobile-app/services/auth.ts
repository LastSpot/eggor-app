import { supabase } from "@/lib/supabase";
import { capitalizeFirstLetter } from "@/lib/utils";

export async function signUp(name: string, email: string, password: string) {
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: capitalizeFirstLetter(name),
      },
      emailRedirectTo: "exp://192.168.0.181:8081/login",
    },
  });
  if (error) {
    throw error;
  }
}

export async function signIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    throw error;
  }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
}

export async function updateEmail(email: string) {
  const { error } = await supabase.auth.updateUser({
    email,
  });
  if (error) {
    throw error;
  }
}

export async function forgotPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: "https://web.eggor.app/api/auth/callback?next=/reset-password",
  });
  if (error) {
    throw error;
  }
}

export async function updatePassword(password: string) {
  const { error } = await supabase.auth.updateUser({
    password,
  });
  if (error) {
    throw error;
  }
}
