import { useState } from "react";
import { Outlet } from "react-router-dom";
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
import SideBarLayout from "./SideBarLayout";
import NavBarLayout from "./NavBarLayout";

export default function HomeLayout() {

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBarLayout />
      <div className="flex-1 flex flex-col">
        <NavBarLayout />
        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}