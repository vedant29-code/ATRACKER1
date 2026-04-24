"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, CheckSquare, Clock, Moon, Sun, GraduationCap } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Subjects", href: "/subjects", icon: BookOpen },
  { name: "Attendance", href: "/attendance", icon: CheckSquare },
  { name: "History", href: "/history", icon: Clock },
];

export function Sidebar() {
  const pathname = usePathname();
  const { settings, updateSettings, userProfile, logout } = useStore();

  const toggleDarkMode = () => {
    updateSettings({ darkMode: !settings.darkMode });
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-[var(--border-color)] bg-[var(--card-bg)] shadow-sm">
      <div className="p-6 pb-2">
        <Link href="/" className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl">
          <GraduationCap className="w-8 h-8" />
          <span>Tracker</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 mt-8 space-y-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm",
                isActive
                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                  : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[var(--border-color)] space-y-2">
        {userProfile && (
          <div className="flex items-center justify-between px-4 py-2 border border-[var(--border-color)] rounded-xl bg-gray-50 dark:bg-gray-800/50 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                {userProfile.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold truncate max-w-[80px]">{userProfile.name}</span>
                <span className="text-[10px] text-gray-500 capitalize leading-none">{userProfile.role}</span>
              </div>
            </div>
            <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 shadow-sm p-1.5 rounded-lg bg-white dark:bg-gray-800 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
          </div>
        )}

        <button
          onClick={toggleDarkMode}
          className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800/50 transition-colors"
        >
          <span className="flex items-center gap-3">
            {settings.darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            Dark Mode
          </span>
          <div className={cn(
            "w-8 h-4 rounded-full relative transition-colors",
            settings.darkMode ? "bg-indigo-500" : "bg-gray-300"
          )}>
            <div className={cn(
              "absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform",
              settings.darkMode ? "translate-x-4.5" : "translate-x-0.5"
            )} />
          </div>
        </button>
      </div>
    </aside>
  );
}
