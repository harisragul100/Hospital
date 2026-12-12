import { createContext, useCallback, useContext, useEffect, useState } from "react";
import appointmentService from "@/services/appointmentService";

const AppointmentContext = createContext(null);

export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setAppointments(await appointmentService.getAll());
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const book = async (data) => {
    const appt = await appointmentService.book(data);
    await reload();
    return appt;
  };

  const updateStatus = async (id, status) => {
    await appointmentService.updateStatus(id, status);
    await reload();
  };

  return (
    <AppointmentContext.Provider value={{ appointments, loading, reload, book, updateStatus }}>
      {children}
    </AppointmentContext.Provider>
  );
}

export const useAppointmentContext = () => useContext(AppointmentContext);
