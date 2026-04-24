"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  
  const darkMode = useStore((state) => state.settings.darkMode);
  const userProfile = useStore((state) => state.userProfile);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      if (darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [darkMode, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      if (!userProfile && pathname !== '/login') {
        router.push('/login');
      } else if (userProfile && pathname === '/login') {
        router.push('/');
      }
    }
  }, [isHydrated, userProfile, pathname, router]);

  if (!isHydrated) {
    return null;
  }

  // If on login page, just render the login layout without sidebar
  if (pathname === '/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      {/* Sidebar for Desktop */}
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Bottom Nav for Mobile */}
      <BottomNav />
    </div>
  );
}
