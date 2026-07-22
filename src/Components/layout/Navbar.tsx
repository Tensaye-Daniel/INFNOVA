import { Bell, Menu } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">

      <button
        onClick={onMenuClick}
        className="md:hidden"
      >
        <Menu size={28} className="text-slate-700" />
      </button>

      <div className="flex items-center gap-6 ml-auto">
        <button className="relative">
          <Bell className="text-slate-600" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="hidden sm:block text-right">
          <p className="font-semibold">{user.fullName}</p>
          <p className="text-sm text-slate-500">{user.role}</p>
        </div>

        <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {user.fullName?.charAt(0)}
        </div>
      </div>

    </header>
  );
}