import { useState } from "react";
import {
  Menu
} from "lucide-react";

function SideBarLayout({ children }) {

  return (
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
  )

}

export default SideBarLayout;