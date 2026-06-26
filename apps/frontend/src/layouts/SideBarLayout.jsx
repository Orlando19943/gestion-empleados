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

function SideBarLayout({ children }) {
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
        navigateTo: "/",
        },
        {
        icon: <Users size={20} />,
        label: "Usuarios",
        navigateTo: "/users",
        },
        {
        icon: <Settings size={20} />,
        label: "Configuración",
        navigateTo: "/settings",
        },
    ];

    return (
        <aside
            className={`
            bg-white border-r border-slate-200
            transition-all duration-300
            flex flex-col
            ${collapsed ? "w-20" : "w-64"}
            `}
        >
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
                onClick={() => navigate(item.navigateTo)}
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
    )
}

export default SideBarLayout;