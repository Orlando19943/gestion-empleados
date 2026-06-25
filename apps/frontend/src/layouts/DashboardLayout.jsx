import { useState } from "react";
import {
  Menu,
  Home,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { logout } from '../api/auth.api';
import { useNavigate } from 'react-router-dom';

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async() => {
    await logout(); 
    navigate('/login');
  };

  const menuItems = [
    {
      icon: <Home size={20} />,
      label: "Dashboard",
    },
    {
      icon: <Users size={20} />,
      label: "Usuarios",
    },
    {
      icon: <Settings size={20} />,
      label: "Configuración",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside
        className={`
          bg-white border-r border-slate-200
          transition-all duration-300
          flex flex-col
          ${collapsed ? "w-20" : "w-64"}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          {!collapsed && (
            <h1 className="font-bold text-xl text-slate-800">
              Mi App
            </h1>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded hover:bg-slate-100"
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
        </div>

        {/* Menú */}
        <nav className="flex-1 py-4">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className="
                w-full
                flex
                items-center
                gap-3
                px-5
                py-3
                text-slate-700
                hover:bg-slate-100
                transition
              "
            >
              {item.icon}

              {!collapsed && (
                <span>{item.label}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Usuario */}
        <div className="border-t p-4">
          <button
            className="
              w-full
              flex
              items-center
              gap-3
              text-red-500
              hover:bg-red-50
              rounded-lg
              p-2
            "
            onClick={handleLogout}
          >
            <LogOut size={20} />

            {!collapsed && <span>Cerrar sesión</span>}
          </button>
        </div>
      </aside>

      {/* Contenido */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header
          className="
            bg-white
            border-b
            h-16
            px-6
            flex
            items-center
            justify-between
          "
        >
          <div className="flex items-center gap-3">
            <Menu size={22} />
            <h2 className="font-semibold text-slate-800">
              Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">
              Orlando Cabrera
            </span>

            <img
              src="https://i.pravatar.cc/40"
              alt="avatar"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        {/* Main */}
        <main className="p-6 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}