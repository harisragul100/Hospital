import { useEffect, useState } from "react";
import Card from "@/components/common/Card";
import StatusBadge from "@/components/common/StatusBadge";
import doctorService from "@/services/doctorService";
import useAuth from "@/hooks/useAuth";

export default function AvailabilityToggle() {
  const { user } = useAuth();
  const [doctor, setDoctor] = useState(null);

  const load = async () => {
    const all = await doctorService.getAll();
    setDoctor(all.find((d) => d.id === user.doctorId));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!doctor) return null;
  const onLeave = doctor.status === "On Leave";

  const toggle = async () => {
    await doctorService.setAvailability(doctor.id, !doctor.availableToday);
    load();
  };

  return (
    <Card title="Taking appointments today">
      <div className="flex items-center justify-between gap-4">
        <div>
          <StatusBadge status={onLeave ? "On Leave" : doctor.availableToday ? "Available" : "Unavailable"} />
          <p className="mt-2 text-xs text-gray-400">
            {onLeave
              ? "Admin has marked you on leave, so patients cannot book you."
              : "Turn this off if you can't see new patients today."}
          </p>
        </div>
        <button
          role="switch"
          aria-checked={doctor.availableToday && !onLeave}
          disabled={onLeave}
          onClick={toggle}
          className={`relative h-7 w-12 shrink-0 rounded-full transition disabled:opacity-40 ${
            doctor.availableToday && !onLeave ? "bg-primary" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
              doctor.availableToday && !onLeave ? "left-[22px]" : "left-0.5"
            }`}
          />
        </button>
      </div>
    </Card>
  );
}
