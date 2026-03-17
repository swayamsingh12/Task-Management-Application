"use client";

import { ROUTES } from "@/constants/routes";
import { clearTokens, getAccessToken, saveTokens } from "@/lib/auth";
import { loginUser, logoutUser, registerUser } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function register(email: string, password: string) {
    setLoading(true);
    setError("");
    try {
      await registerUser(email, password);
      router.push(ROUTES.LOGIN);
    } catch (err: any) {
      setError(err?.response?.data?.error ?? "Failed to register");
    } finally {
      setLoading(false);
    }
  }

  async function login(email: string, password: string) {
    setLoading(true);
    setError("");
    try {
      const data = await loginUser(email, password);
      saveTokens(data.accessToken, data.refreshToken);
      router.push(ROUTES.DASHBOARD);
    } catch (err: any) {
      setError(err?.response?.data?.error ?? "Failed to login");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    try {
      await logoutUser();
    } finally {
      clearTokens();
      router.push(ROUTES.LOGIN);
    }
  }

  function requireAuth() {
    if (!getAccessToken()) {
      router.push(ROUTES.LOGIN);
      return false;
    }
    return true;
  }

  return {
    loading,
    error,
    register,
    login,
    logout,
    requireAuth
  };
}
