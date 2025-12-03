// src/api/auth.ts
import api from "./axios";

export const loginUser = (email: string, password: string) => {
  return api.post("/api/users/login", { email, password });
};

export const registerUser = (data: any) => {
  return api.post("/api/users", data);
};
