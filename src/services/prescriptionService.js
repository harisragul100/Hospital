import { db, respond, uid } from "./api";
import { todayISO } from "@/utils/formatDate";

const prescriptionService = {
  async getAll() {
    return respond(db.get("prescriptions"));
  },

  async forPatient(patientId) {
    return respond(db.get("prescriptions").filter((p) => p.patientId === patientId));
  },

  async forDoctor(doctorId) {
    return respond(db.get("prescriptions").filter((p) => p.doctorId === doctorId));
  },

  async add({ appointment, diagnosis, medicines, notes }) {
    const patientUser = db.get("users").find((u) => u.id === appointment.patientId);
    const rx = {
      id: uid("rx"),
      appointmentId: appointment.id,
      patientId: appointment.patientId,
      patientName: appointment.patientName,
      doctorId: appointment.doctorId,
      doctorName: appointment.doctorName,
      date: todayISO(),
      diagnosis,
      medicines,
      notes,
      patient: {
        phone: patientUser?.phone || "-",
        age: patientUser?.age || "-",
        gender: patientUser?.gender || "-",
        email: patientUser?.email || "-",
        address: patientUser?.address || "-",
      },
    };
    db.set("prescriptions", [...db.get("prescriptions"), rx]);
    return respond(rx);
  },
};

export default prescriptionService;
