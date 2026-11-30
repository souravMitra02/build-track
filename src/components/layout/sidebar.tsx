
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Wallet,
  Package,
  Users,
  ChartNoAxesCombined,
  Settings,
  HardHat,
  Building2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Tasks", href: "/tasks", icon: ListTodo },
  { label: "Finance", href: "/finance", icon: Wallet },
  { label: "Materials", href: "/materials", icon: Package },
  { label: "Contractors", href: "/contractors", icon: Users },
  { label: "Reports", href: "/reports", icon: ChartNoAxesCombined },
];

function NavigationMenu() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
              isActive
                ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Icon size={19} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-[#111827] text-white lg:flex">
        <div className="flex h-20 items-center gap-3 border-b border-slate-700 px-6">
          <div className="rounded-lg bg-blue-600 p-2">
            <Building2 size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide">
              BuildTrack
            </h1>
            <p className="text-xs text-slate-400">
              Construction Management
            </p>
          </div>
        </div>

        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          <NavigationMenu />
        </div>

        <div className="border-t border-slate-700 p-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <Settings size={19} />
            Settings
          </Link>

          <div className="mt-4 flex items-center gap-3 rounded-lg bg-slate-800 p-3">
            <div className="rounded-full bg-blue-600 p-2">
              <HardHat size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">BuildTrack Team</p>
              <p className="text-xs text-slate-400">Workspace</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className="flex h-16 items-center justify-between border-b bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <Building2 size={20} />
          </div>
          <span className="font-bold text-slate-900">BuildTrack</span>
        </div>

        <Sheet>
          
<SheetTrigger
  type="button"
  aria-label="Open navigation menu"
  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
>
  <LayoutDashboard size={20} />
</SheetTrigger>


          <SheetContent
            side="left"
            className="w-72 border-none bg-[#111827] text-white"
          >
            <SheetTitle className="mb-8 text-left text-xl text-white">
              BuildTrack
            </SheetTitle>

            <NavigationMenu />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
