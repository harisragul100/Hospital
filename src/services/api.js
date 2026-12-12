import axios from "axios";
import users from "@/data/users.json";
import doctors from "@/data/doctors.json";
import appointments from "@/data/appointments.json";
import prescriptions from "@/data/prescriptions.json";
import invoices from "@/data/invoices.json";
import medicines from "@/data/medicines.json";
import { todayISO } from "@/utils/formatDate";

/* ------------------------------------------------------------------
   Real backend client. When your backend is ready, replace the mock
   `db` calls inside the *Service.js files with calls to this instance.
------------------------------------------------------------------- */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("his_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

/* ------------------------------------------------------------------
   Mock database (localStorage) so the frontend works without a backend.
   Clear the "his_db_v1" key in DevTools to reset the demo data.
------------------------------------------------------------------- */
const KEY = "his_db_v1";

const resolveDate = (d) => {
  if (d === "today") return todayISO();
  if (/^-\d+$/.test(d)) {
    const dt = new Date();
    dt.setDate(dt.getDate() + Number(d));
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    return `${dt.getFullYear()}-${m}-${String(dt.getDate()).padStart(2, "0")}`;
  }
  return d;
};

const withDates = (list) => list.map((x) => ({ ...x, date: resolveDate(x.date) }));

const seed = () => ({
  users,
  doctors,
  appointments: withDates(appointments),
  prescriptions: withDates(prescriptions),
  invoices: withDates(invoices),
  medicines,
});

export const db = {
  read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      /* fall through to seed */
    }
    const fresh = seed();
    localStorage.setItem(KEY, JSON.stringify(fresh));
    return fresh;
  },
  write(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  },
  get(table) {
    return this.read()[table] || [];
  },
  set(table, rows) {
    const data = this.read();
    data[table] = rows;
    this.write(data);
  },
};

export const uid = (prefix) =>
  `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

// Simulates network latency
export const respond = (data, ms = 120) =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), ms));
