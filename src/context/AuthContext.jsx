import { createContext, useState } from "react";
import authService from "@/services/authService";

export const AuthContext = createContext(null);

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("his_user"));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(load);

  const persist = (u) => {
    setUser(u);
    if (u) localStorage.setItem("his_user", JSON.stringify(u));
    else localStorage.removeItem("his_user");
  };

  const login = async (role, email, password) => {
    const u = await authService.login(role, email, password);
    persist(u);
    return u;
  };

  const register = async (form) => {
    const u = await authService.registerPatient(form);
    persist(u);
    return u;
  };

  const updateProfile = async (changes) => {
    const u = await authService.updateProfile(user.id, changes);
    persist(u);
    return u;
  };

  const logout = () => persist(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
