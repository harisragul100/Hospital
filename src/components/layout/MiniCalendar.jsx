import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export default function MiniCalendar() {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const today = new Date();

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday first
  const total = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];

  const isToday = (d) =>
    d && d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="rounded-2xl bg-white p-4 text-gray-900">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-semibold">
          {cursor.toLocaleString("en-US", { month: "long", year: "numeric" })}
        </p>
        <div className="flex gap-1">
          <button aria-label="Previous month" onClick={() => setCursor(new Date(year, month - 1, 1))} className="rounded-lg bg-gray-100 p-1 hover:bg-gray-200">
            <ChevronLeft size={16} />
          </button>
          <button aria-label="Next month" onClick={() => setCursor(new Date(year, month + 1, 1))} className="rounded-lg bg-gray-100 p-1 hover:bg-gray-200">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-[10px] text-gray-400">
        {DAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-sm">
        {cells.map((d, i) => (
          <span
            key={i}
            className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg ${
              isToday(d) ? "bg-primary-light font-semibold text-sidebar" : "text-gray-700"
            }`}
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}
