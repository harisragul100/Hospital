import { useCallback, useEffect, useState } from "react";
import doctorService from "@/services/doctorService";

export default function useDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setDoctors(await doctorService.getAll());
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { doctors, loading, reload };
}
