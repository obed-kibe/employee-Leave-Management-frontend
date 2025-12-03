// src/api/axios.ts
import axios from "axios";

export const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:8081";

console.log("API BASE:", API_BASE);

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
