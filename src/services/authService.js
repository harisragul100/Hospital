import { db, respond, uid } from "./api";

const strip = ({ password, ...user }) => user; // eslint-disable-line no-unused-vars

const authService = {
  async login(role, email, password) {
    const user = db
      .get("users")
      .find(
        (u) =>
          u.role === role &&
          u.email.toLowerCase() === email.trim().toLowerCase() &&
          u.password === password
      );
    if (!user) throw new Error("Invalid email or password for this role.");
    return respond(strip(user));
  },

  async registerPatient(form) {
    const users = db.get("users");
    if (users.some((u) => u.email.toLowerCase() === form.email.toLowerCase()))
      throw new Error("An account with this email already exists.");
    const user = { id: uid("p"), role: "patient", ...form };
    db.set("users", [...users, user]);
    return respond(strip(user));
  },

  async updateProfile(id, changes) {
    const users = db.get("users").map((u) => (u.id === id ? { ...u, ...changes } : u));
    db.set("users", users);
    return respond(strip(users.find((u) => u.id === id)));
  },

  async getPatient(id) {
    const u = db.get("users").find((x) => x.id === id);
    return respond(u ? strip(u) : null);
  },

  async getStaff() {
    return respond(db.get("users").filter((u) => u.role === "admin").map(strip));
  },

  async addStaff(form) {
    const users = db.get("users");
    if (users.some((u) => u.email.toLowerCase() === form.email.toLowerCase()))
      throw new Error("An account with this email already exists.");
    db.set("users", [...users, { id: uid("a"), role: "admin", ...form }]);
    return respond(true);
  },

  async removeStaff(id) {
    db.set("users", db.get("users").filter((u) => u.id !== id));
    return respond(true);
  },
};

export default authService;
