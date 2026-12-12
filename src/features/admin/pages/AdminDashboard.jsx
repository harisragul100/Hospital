import { useEffect, useState } from "react";
import { CalendarClock, Pill, UserCheck, UserMinus, Wallet } from "lucide-react";
import StatCard from "../components/StatCard";
import AttendanceTable from "../components/AttendanceTable";
import Card from "@/components/common/Card";
import Loader from "@/components/common/Loader";
import useDoctors from "@/hooks/useDoctors";
import useAppointments from "@/hooks/useAppointments";
import useAuth from "@/hooks/useAuth";
import financeService from "@/services/financeService";
import pharmacyService from "@/services/pharmacyService";
import { LOW_STOCK_LIMIT } from "@/utils/constants";
import { formatCurrency } from "@/utils/formatDate";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { doctors, loading } = useDoctors();
  const { todays } = useAppointments();
  const [pending, setPending] = useState(0);
  const [lowStock, setLowStock] = useState(0);

  useEffect(() => {
    financeService.getInvoices().then((rows) =>
      setPending(rows.filter((i) => i.status === "Pending").reduce((s, i) => s + i.amount, 0))
    );
    pharmacyService.getMedicines().then((rows) => setLowStock(rows.filter((m) => m.stock < LOW_STOCK_LIMIT).length));
  }, []);

  if (loading) return <Loader />;

  const showFinance = ["all", "finance"].includes(user.staffType);
  const showPharmacy = ["all", "pharmacy"].includes(user.staffType);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Doctors present" value={doctors.filter((d) => d.status === "Present").length} icon={UserCheck} tone="bg-green-100 text-green-700" />
        <StatCard label="Doctors on leave" value={doctors.filter((d) => d.status === "On Leave").length} icon={UserMinus} tone="bg-amber-100 text-amber-700" />
        <StatCard label="Appointments today" value={todays.length} icon={CalendarClock} />
        {showFinance && <StatCard label="Pending payments" value={formatCurrency(pending)} icon={Wallet} tone="bg-pink-100 text-pink-700" />}
        {showPharmacy && <StatCard label="Low stock medicines" value={lowStock} icon={Pill} tone="bg-red-100 text-red-600" />}
      </div>
      <Card title="Doctors in the hospital today">
        <AttendanceTable doctors={doctors} />
      </Card>
    </div>
  );
}
