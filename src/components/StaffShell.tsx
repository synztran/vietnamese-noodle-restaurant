"use client";

import { useEffect, useState } from "react";
import StaffBottomNav from "@/components/StaffBottomNav";
import StaffSideNav from "@/components/StaffSideNav";

const STORAGE_KEY = "ngocmai_staff_nav_collapsed";

export default function StaffShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "1") setCollapsed(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  function handleToggle() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-[#fffbf4]">
      <StaffSideNav collapsed={collapsed} onToggle={handleToggle} />
      <div
        className={`transition-[padding] duration-200 ${
          collapsed ? "md:pl-20" : "md:pl-52"
        }`}
      >
        {children}
      </div>
      <StaffBottomNav />
    </div>
  );
}
