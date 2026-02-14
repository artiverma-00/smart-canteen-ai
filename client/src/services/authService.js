import { supabase } from "./supabaseClient";
import { apiRequest } from "./api";

// Mock user for demo when Supabase is not configured
const MOCK_USERS = [
  { id: "1", email: "admin@canteen.com", password: "admin123", role: "admin", user_metadata: { role: "admin", full_name: "Admin User" } },
  { id: "2", email: "staff@canteen.com", password: "staff123", role: "staff", user_metadata: { role: "staff", full_name: "Staff User" } },
  { id: "3", email: "student@canteen.com", password: "student123", role: "student", user_metadata: { role: "student", full_name: "Student User" } }
];

export async function loginWithPassword(email, password) {
  // If Supabase is configured, try to use it first
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        // If Supabase error, try mock fallback
        console.log("[Auth] Supabase login failed, trying mock fallback:", error.message);
      } else {
        if (data?.session?.access_token) {
          localStorage.setItem("access_token", data.session.access_token);
        }
        return data;
      }
    } catch (err) {
      console.log("[Auth] Supabase error, using mock fallback:", err.message);
    }
  }

  // Fallback: Mock authentication for demo
  console.log("[Auth] Using mock authentication");
  const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  
  if (!user) {
    throw new Error("Invalid email or password");
  }

  const mockSession = {
    access_token: `mock_token_${user.id}_${Date.now()}`,
    refresh_token: `mock_refresh_${user.id}`,
    expires_in: 3600,
    expires_at: Date.now() + 3600 * 1000,
    token_type: "bearer",
    user: user
  };

  localStorage.setItem("access_token", mockSession.access_token);
  localStorage.setItem("mock_user_role", user.role);
  
  return { session: mockSession, user: user };
}

export async function registerWithPassword(email, password, metadata = {}) {
  // If Supabase is configured, use it
  if (supabase) {
    const { data, error } = await supabase.auth.signUp({ 
      email, 
      password,
      options: { data: metadata }
    });
    if (error) throw error;
    return data;
  }

  // Fallback: Mock registration for demo
  console.log("[Auth] Using mock registration (Supabase not configured)");
  
  // Check if user already exists
  const existingUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    throw new Error("User already exists");
  }

  // Create mock user with password
  const newUser = {
    id: `${MOCK_USERS.length + 1}`,
    email,
    password, // IMPORTANT: Store password for login
    role: metadata.role || "student",
    user_metadata: { 
      role: metadata.role || "student", 
      full_name: metadata.fullName || email.split("@")[0] 
    }
  };

  // Add to MOCK_USERS so login will work
  MOCK_USERS.push(newUser);
  console.log("[Auth] New mock user added:", { id: newUser.id, email: newUser.email, role: newUser.role });

  // Simulate successful registration
  return { 
    user: newUser, 
    session: null,
    message: "Registration successful! You can now login with your credentials."
  };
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

  // Check for mock user role first (set during mock login)
  const mockRole = localStorage.getItem("mock_user_role");
  if (mockRole) {
    return mockRole;
  }

  // Check user metadata for role
  if (user?.user_metadata?.role) {
    return String(user.user_metadata.role).toLowerCase();
  }

  // If Supabase is configured, try to get from profiles table
  if (supabase) {
    // TODO: Ensure a "profiles" table exists with columns: id (uuid), role (text)
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (!error && data?.role) {
      return String(data.role).toLowerCase();
    }
  }

  return "student";
}

export async function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("mock_user_role");

  if (!supabase) {
    return;
  }

  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
