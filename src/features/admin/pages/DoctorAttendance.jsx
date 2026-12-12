import AttendanceTable from "../components/AttendanceTable";
import Card from "@/components/common/Card";
import Loader from "@/components/common/Loader";
import Pill from "@/components/common/Pill";
import useDoctors from "@/hooks/useDoctors";

export default function DoctorAttendance() {
  const { doctors, loading, reload } = useDoctors();
  if (loading) return <Loader />;

  const present = doctors.filter((d) => d.status === "Present").length;

  return (
    <Card
      title="Doctor attendance"
      action={
        <div className="flex gap-2">
          <Pill className="bg-green-100 text-green-700">{present} present</Pill>
          <Pill className="bg-amber-100 text-amber-700">{doctors.length - present} on leave</Pill>
        </div>
      }
    >
      <AttendanceTable doctors={doctors} editable onChange={reload} />
    </Card>
  );
}
