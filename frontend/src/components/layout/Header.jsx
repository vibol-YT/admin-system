import { Button } from "@/components/ui/button";
import { Menu, Bell } from "lucide-react";

export default function Header({ onToggleSidebar }) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3 shadow-sm ">
      
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        
        {/* Sidebar Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Title */}
        <div className="flex flex-col">
          <h1 className="text-base font-semibold text-gray-900 leading-tight">
            Student Management System
          </h1>
          <span className="text-xs text-gray-500">
            Dashboard Overview
          </span>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />

          {/* Notification dot */}
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        {/* Profile */}
        <div className="flex items-center gap-2">
          
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white shadow-sm">
            A
          </div>

          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-medium text-gray-900">Admin</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>

        </div>
      </div>
    </header>
  );
}