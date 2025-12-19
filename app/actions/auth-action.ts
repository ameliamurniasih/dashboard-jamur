"use server";

import { getSupabaseAuthServer } from "~/lib/supabase/auth-server";
import { redirect } from "next/navigation";

export async function login(email: string, password: string) {
  const supabase = await getSupabaseAuthServer();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function logout() {
  const supabase = await getSupabaseAuthServer();

  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }

  redirect("/");
}
