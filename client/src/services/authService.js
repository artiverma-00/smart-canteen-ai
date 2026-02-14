import { supabase } from "./supabaseClient";

export async function loginWithPassword(email, password) {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;

  if (data?.session?.access_token) {
    localStorage.setItem("access_token", data.session.access_token);
  }

  return data;
}

export async function registerWithPassword(email, password) {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function getCurrentSession() {
  if (!supabase) {
    return { session: null, user: null };
  }

  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return { session: data?.session || null, user: data?.session?.user || null };
}

export async function getUserRole(user) {
  if (!user) return null;

  if (!supabase) {
    return user?.user_metadata?.role || "student";
  }

  // TODO: Ensure a "profiles" table exists with columns: id (uuid), role (text)
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!error && data?.role) {
    return String(data.role).toLowerCase();
  }

  return String(user?.user_metadata?.role || "student").toLowerCase();
}

export async function logout() {
  localStorage.removeItem("access_token");

  if (!supabase) {
    return;
  }

  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
