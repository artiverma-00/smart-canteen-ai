import React, { createContext, useEffect, useMemo, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { getCurrentSession, getUserRole, loginWithPassword, logout, registerWithPassword } from "../services/authService";

export const AuthContext = createContext(null);

function getRedirectPathByRole(role) {
  if (role === "admin") return "/admin/dashboard";
  if (role === "staff") return "/admin/orders";
  return "/student/menu";
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function syncSession(sessionData) {
      const currentUser = sessionData?.user || null;
      const currentRole = await getUserRole(currentUser);
      if (!mounted) return;
      setSession(sessionData || null);
      setUser(currentUser);
      setRole(currentRole || null);
    }

    async function bootstrapSession() {
      try {
        const result = await getCurrentSession();
        await syncSession(result.session);
      } finally {
        if (mounted) setIsAuthLoading(false);
      }
    }

    bootstrapSession();

    const onUnauthorized = () => {
      setUser(null);
      setSession(null);
      setRole(null);
    };

    window.addEventListener("api:unauthorized", onUnauthorized);

    const subscription = supabase?.auth.onAuthStateChange(async (_event, nextSession) => {
      await syncSession(nextSession || null);
    });

    return () => {
      mounted = false;
      window.removeEventListener("api:unauthorized", onUnauthorized);
      subscription?.data?.subscription?.unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({
    user,
    session,
    role,
    isAuthenticated: Boolean(session?.access_token),
    isAuthLoading,
    getRedirectPathByRole,
    async login(email, password) {
      const data = await loginWithPassword(email, password);
      const currentRole = await getUserRole(data?.user || data?.session?.user);
      setUser(data?.user || data?.session?.user || null);
      setSession(data?.session || null);
      setRole(currentRole || null);
      return { ...data, role: currentRole };
    },
    async register(email, password) {
      return registerWithPassword(email, password);
    },
    async signOut() {
      await logout();
      setUser(null);
      setSession(null);
      setRole(null);
    }
  }), [user, session, role, isAuthLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
