import API from "../api/axios";

export const register = async (userData) => {
  const res = await API.post("/auth/register", userData);
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
  }
  return res.data;
};

export const login = async (credentials) => {
  const res = await API.post("/auth/login", credentials);
  if (res.data.token) {
    localStorage.setItem("token", res.data.token); // ✅ This was the missing piece
  }
  return res.data;
};