import { LayoutDashboard, Users, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside
      className={`
        fixed md:static z-50 top-0 left-0 h-screen w-64
        bg-white border-r border-slate-200 flex flex-col justify-between
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
    >{isOpen && (
  <div
    onClick={onClose}
    className="fixed inset-0 bg-black/30 md:hidden -z-10"
  />
)}
      <div>
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-2xl font-bold text-blue-600">
            INFNOVA
          </h1>
          <p className="text-sm text-slate-500">
            Admin Dashboard
          </p>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/applicants"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            <Users size={20} />
            Applicants
          </NavLink>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200">
        <p className="font-semibold">{user.fullName}</p>
        <p className="text-sm text-slate-500 mb-4">{user.email}</p>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}