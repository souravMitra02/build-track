"use client";
import {
  Bell,
  Search,
  LogOut,
  ChevronDown,
  CalendarDays,
} from "lucide-react";
import { useRouter } from "next/navigation";
export default function Header() {

  const router = useRouter();

  
async function handleLogout() {
  try {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Logout failed");
    }

    router.replace("/login");
    router.refresh();
  } catch (error) {
    console.error("Logout Error:", error);
    alert("Logout failed. Please try again.");
  }
}


  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
      <div className="min-w-0">
        <p className="text-sm text-slate-500">
          Welcome back,
        </p>
        <h2 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
          Project Overview
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-36 bg-transparent text-sm outline-none lg:w-48"
          />
        </div>

        <button
          className="relative rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 sm:flex">
          <CalendarDays size={17} className="text-slate-500" />
          <span className="text-sm text-slate-600">
            Project Workspace
          </span>
        </div>

        <button className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            AD
          </div>
          <ChevronDown
            size={16}
            className="hidden text-slate-500 sm:block"
          />
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}
