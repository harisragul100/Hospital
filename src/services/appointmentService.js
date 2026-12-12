import { db, respond, uid } from "./api";
import { APPOINTMENT_STATUS } from "@/utils/constants";
import { isDoctorAvailable } from "./doctorService";
import { todayISO } from "@/utils/formatDate";

const appointmentService = {
  async getAll() {
    // Booked appointments from a previous day were never attended -> cancelled
    const today = todayISO();
    let changed = false;
    const rows = db.get("appointments").map((a) => {
      if (a.status === APPOINTMENT_STATUS.BOOKED && a.date < today) {
        changed = true;
        return { ...a, status: APPOINTMENT_STATUS.CANCELLED };
      }
      return a;
    });
    if (changed) db.set("appointments", rows);
    return respond(rows);
  },

  async book({ patient, doctorId, time, reason }) {
    const doctor = db.get("doctors").find((d) => d.id === doctorId);
    if (!doctor || !isDoctorAvailable(doctor))
      throw new Error("Doctor not available today.");

    const date = todayISO();
    const rows = db.get("appointments");
    const taken = rows.some(
      (a) =>
        a.doctorId === doctorId &&
        a.date === date &&
        a.time === time &&
        a.status !== APPOINTMENT_STATUS.CANCELLED
    );
    if (taken) throw new Error("That time slot was just taken. Please pick another.");

    const appointment = {
      id: uid("a"),
      patientId: patient.id,
      patientName: patient.name,
      doctorId,
      doctorName: doctor.name,
      date,
      time,
      status: APPOINTMENT_STATUS.BOOKED,
      reason: reason || "General consultation",
    };
    db.set("appointments", [...rows, appointment]);
    return respond(appointment);
  },

  async updateStatus(id, status) {
    const rows = db.get("appointments");
    const appt = rows.find((a) => a.id === id);
    db.set("appointments", rows.map((a) => (a.id === id ? { ...a, status } : a)));

    // A consulted visit creates a pending consultation invoice for finance
    if (appt && status === APPOINTMENT_STATUS.CONSULTED) {
      const doctor = db.get("doctors").find((d) => d.id === appt.doctorId);
      db.set("invoices", [
        ...db.get("invoices"),
        {
          id: `INV-${1000 + db.get("invoices").length + 1}`,
          patientName: appt.patientName,
          doctorName: appt.doctorName,
          description: "Consultation",
          amount: doctor?.fee || 500,
          date: todayISO(),
          status: "Pending",
        },
      ]);
    }
    return respond(true);
  },
};

export default appointmentService;
