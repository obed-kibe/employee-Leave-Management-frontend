// src/services/api.ts
import axios from "axios";

export const API_BASE = (import.meta.env.VITE_API_URL as string) || "http://localhost:8081";

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

console.log("API URL:", import.meta.env.VITE_API_URL);
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Optional: handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("userToken");
      localStorage.removeItem("currentUser");
    }
    return Promise.reject(error);
  }
);
