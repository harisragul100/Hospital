export const ROLES = { PATIENT: "patient", DOCTOR: "doctor", ADMIN: "admin" };

export const APPOINTMENT_STATUS = {
  BOOKED: "Booked",
  CONSULTED: "Consulted",
  CANCELLED: "Cancelled",
};

export const DOCTOR_STATUS = { PRESENT: "Present", ON_LEAVE: "On Leave" };

// Admin login covers finance staff and pharmacy staff
export const STAFF_TYPES = { ALL: "all", FINANCE: "finance", PHARMACY: "pharmacy" };

export const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
];

export const HOSPITAL = { name: "CareLink Hospital", emergency: "+91 98765 43210" };

export const LOW_STOCK_LIMIT = 30;
