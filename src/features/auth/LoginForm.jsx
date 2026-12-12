import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import useAuth from "@/hooks/useAuth";
import { homeByRole } from "@/routes/roleRoutes";
import { ROLES } from "@/utils/constants";
import { isEmail, required } from "@/utils/validators";

const demo = {
  patient: ["patient@demo.com", "patient123"],
  doctor: ["doctor@demo.com", "doctor123"],
  admin: ["admin@demo.com", "admin123"],
};

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState(ROLES.PATIENT);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!isEmail(form.email)) return setError("Enter a valid email address.");
    if (!required(form.password)) return setError("Enter your password.");
    setLoading(true);
    try {
      const user = await login(role, form.email, form.password);
      navigate(homeByRole[user.role], { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-gray-100 p-1">
        {Object.values(ROLES).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => {
              setRole(r);
              setError("");
            }}
            className={`rounded-lg py-2 text-sm font-medium capitalize ${
              role === r ? "bg-white text-primary shadow-card" : "text-gray-500"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <Input label="Email" type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" />
      <Input label="Password" type="password" name="password" value={form.password} onChange={change} placeholder="Your password" />

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Logging in..." : `Log in as ${role}`}
      </Button>

      <button
        type="button"
        className="w-full text-center text-xs text-primary hover:underline"
        onClick={() => setForm({ email: demo[role][0], password: demo[role][1] })}
      >
        Fill demo {role} credentials
      </button>

      {role === ROLES.PATIENT && (
        <p className="text-center text-sm text-gray-500">
          New patient?{" "}
          <Link to="/register" className="font-medium text-primary">
            Create an account
          </Link>
        </p>
      )}
    </form>
  );
}
