import { db, respond, uid } from "./api";

const pharmacyService = {
  async getMedicines() {
    return respond(db.get("medicines"));
  },

  async updateStock(id, delta) {
    db.set(
      "medicines",
      db.get("medicines").map((m) => (m.id === id ? { ...m, stock: Math.max(0, m.stock + delta) } : m))
    );
    return respond(true);
  },

  async add(medicine) {
    db.set("medicines", [
      ...db.get("medicines"),
      { id: uid("m"), ...medicine, stock: Number(medicine.stock), price: Number(medicine.price) },
    ]);
    return respond(true);
  },
};

export default pharmacyService;
