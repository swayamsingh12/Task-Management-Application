import { api } from "@/lib/api";
import { LoginResponse } from "@/types/auth";

export async function registerUser(email: string, password: string) {
  return api.post("/auth/register", { email, password });
}

export async function loginUser(email: string, password: string) {
  const response = await api.post<LoginResponse>("/auth/login", { email, password });
  return response.data;
}

export async function logoutUser() {
  return api.post("/auth/logout");
}
