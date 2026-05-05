import axios from "axios";

const rawBaseURL = String(import.meta.env.VITE_API_URL || "").trim();
const isLocalHost =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1"].includes(window.location.hostname);
const baseURL = (rawBaseURL || (isLocalHost ? "http://localhost:5000" : "")).replace(/\/+$/, "");
const instance = axios.create({ baseURL, withCredentials: true });

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const original = error.config || {};

    if (status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refreshUrl = baseURL ? `${baseURL}/api/auth/refresh` : "/api/auth/refresh";
        const res = await axios.post(refreshUrl, null, {
          withCredentials: true,
        });
        const newToken = res.data?.token;
        if (newToken) {
          localStorage.setItem("token", newToken);
          original.headers = original.headers || {};
          original.headers.Authorization = `Bearer ${newToken}`;
          return instance(original);
        }
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        if (window.location.pathname !== "/login") {
          window.location.assign("/login");
        }
      }
    }

    return Promise.reject(error);
  }
);

export default instance;
