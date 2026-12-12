import { Link } from "react-router-dom";
import { Cross, Phone } from "lucide-react";
import { HOSPITAL } from "@/utils/constants";

export default function PublicNavbar() {
  return (
    <header>
      <div className="flex justify-end bg-primary px-6 py-1.5 text-xs text-white">
        <span className="flex items-center gap-1.5">
          <Phone size={12} /> For emergency {HOSPITAL.emergency}
        </span>
      </div>
      <div className="flex items-center justify-between bg-white px-6 py-3 shadow-card">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="rounded-lg bg-primary p-1.5 text-white">
            <Cross size={16} />
          </span>
          {HOSPITAL.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-gray-700 md:flex">
          <a href="#home" className="hover:text-primary">Home</a>
          <a href="#services" className="hover:text-primary">Services</a>
          <a href="#doctors" className="hover:text-primary">Doctors</a>
          <a href="#contact" className="hover:text-primary">Contact us</a>
        </nav>
        <Link to="/login" className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-dark">
          Login
        </Link>
      </div>
    </header>
  );
}
