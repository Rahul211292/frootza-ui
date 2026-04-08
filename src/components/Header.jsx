import React from "react";
import { Menu, Bell } from "lucide-react";

export default function Header({ toggleSidebar }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
      <button
        onClick={toggleSidebar}
        className="text-gray-500 hover:text-gray-700 focus:outline-none"
      >
        <Menu className="h-6 w-6" />
      </button>

      <div className="flex items-center space-x-4">
        <button className="relative text-gray-500 hover:text-gray-700">
          <Bell className="h-5 w-5" />
          <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] text-white">
            3
          </span>
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700">Hi, Admin</span>
          <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
