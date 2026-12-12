import { db, respond, uid } from "./api";
import { DOCTOR_STATUS } from "@/utils/constants";

// A doctor can take appointments today only if present AND marked available
export const isDoctorAvailable = (d) =>
  d.status === DOCTOR_STATUS.PRESENT && d.availableToday;

const doctorService = {
  async getAll() {
    return respond(db.get("doctors"));
  },

  async update(id, changes) {
    db.set("doctors", db.get("doctors").map((d) => (d.id === id ? { ...d, ...changes } : d)));
    return respond(true);
  },

  async updateStatus(id, status) {
    return this.update(id, { status });
  },

  async setAvailability(id, availableToday) {
    return this.update(id, { availableToday });
  },

  async add({ name, speciality, fee, experience, email, password }) {
    const users = db.get("users");
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
      throw new Error("An account with this email already exists.");
    const id = uid("d");
    const fullName = name.startsWith("Dr.") ? name : `Dr. ${name}`;
    db.set("doctors", [
      ...db.get("doctors"),
      { id, name: fullName, speciality, fee: Number(fee), experience: Number(experience), status: DOCTOR_STATUS.PRESENT, availableToday: true },
    ]);
    db.set("users", [...users, { id: uid("u"), role: "doctor", name: fullName, email, password, doctorId: id }]);
    return respond(true);
  },
};

export default doctorService;
