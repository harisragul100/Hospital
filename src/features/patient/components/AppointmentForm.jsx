import { useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Avatar from "@/components/common/Avatar";
import useAppointments from "@/hooks/useAppointments";
import useAuth from "@/hooks/useAuth";
import { TIME_SLOTS } from "@/utils/constants";
import { formatDate, todayISO } from "@/utils/formatDate";

export default function AppointmentForm({ doctor, onBooked, onClose }) {
  const { user } = useAuth();
  const { appointments, book } = useAppointments();
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const today = todayISO();
  const taken = appointments
    .filter((a) => a.doctorId === doctor.id && a.date === today && a.status !== "Cancelled")
    .map((a) => a.time);

  const submit = async (e) => {
    e.preventDefault();
    if (!time) return setError("Pick a time slot.");
    setSaving(true);
    try {
      const appt = await book({ patient: user, doctorId: doctor.id, time, reason });
      onBooked(appt);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5 p-6">
      <div className="flex items-center gap-3 rounded-2xl bg-primary-soft p-4">
        <Avatar name={doctor.name} />
        <div>
          <p className="font-semibold">{doctor.name}</p>
          <p className="text-sm text-gray-600">{doctor.speciality} - {formatDate(today)}</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-gray-700">Choose a time</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {TIME_SLOTS.map((t) => {
            const isTaken = taken.includes(t);
            return (
              <button
                key={t}
                type="button"
                disabled={isTaken}
                onClick={() => { setTime(t); setError(""); }}
                className={`rounded-lg border px-2 py-2 text-sm transition ${
                  time === t
                    ? "border-primary bg-primary text-white"
                    : isTaken
                    ? "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300 line-through"
                    : "border-gray-200 hover:border-primary"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <Input label="Reason for visit" as="textarea" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Describe your symptoms" />

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={saving}>{saving ? "Booking..." : "Confirm appointment"}</Button>
      </div>
    </form>
  );
}
