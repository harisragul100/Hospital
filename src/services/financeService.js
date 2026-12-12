import { db, respond } from "./api";

const financeService = {
  async getInvoices() {
    return respond([...db.get("invoices")].reverse());
  },

  async markPaid(id) {
    db.set("invoices", db.get("invoices").map((i) => (i.id === id ? { ...i, status: "Paid" } : i)));
    return respond(true);
  },
};

export default financeService;
