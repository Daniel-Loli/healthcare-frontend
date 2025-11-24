import { create } from "zustand";
import api from "../api/axiosClient";

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,
  userName: localStorage.getItem("userName") || "",  
  isAuth: !!localStorage.getItem("token"),

  login: async (email, password) => {
    const res = await api.post("/auth/login", { email, password });

    // Guardar token y nombre
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userName", res.data.name);   

    set({
      token: res.data.token,
      userName: res.data.name,
      isAuth: true,
    });
  },

  register: async (name, email, password) => {
    await api.post("/auth/register", { name, email, password });
  },

  logout: () => {
    // Borrar token y nombre al cerrar sesión
    localStorage.removeItem("token");
    localStorage.removeItem("userName");

    set({
      token: null,
      userName: "",
      isAuth: false,
    });
  },
}));
