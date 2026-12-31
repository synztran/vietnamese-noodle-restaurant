"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/staff/orders", label: "Đơn hàng", icon: "receipt_long" },
  { href: "/staff/history", label: "Lịch sử", icon: "history" },
  { href: "/staff/settings", label: "Cài đặt", icon: "settings" },
];

export default function StaffSideNav({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={`hidden md:flex flex-col fixed left-0 top-0 h-dvh bg-[#0f2e24] text-[#fffbf4] z-50 border-r border-[#f2c56b]/20 transition-[width] duration-200 ${
        collapsed ? "w-18" : "w-52"
      }`}
    >
      {/* Brand */}
      <div
        className={`safe-top pb-2 mt-2 border-b border-white/10 ${
          collapsed ? "px-3" : "px-5"
        }`}
      >
        <Link
          href="/"
          className={`flex items-center gap-2.5 hover:opacity-85 transition-opacity active:scale-95 ${
            collapsed ? "justify-center" : "justify-start"
          }`}
        >
          <div className="w-11 h-11 rounded-xl bg-[#f2c56b] text-[#0f2e24] flex items-center justify-center font-headline font-bold text-xl shrink-0">
            梅
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-headline text-base font-bold italic text-[#f2c56b] leading-tight truncate">
                Hủ Tiếu
              </p>
              <p className="font-headline text-base font-bold italic text-[#fffbf4] leading-tight truncate">
                Ngọc Mai
              </p>
              <p className="text-[10px] font-label uppercase tracking-widest text-[#fffbf4]/65 mt-0.5 truncate">
                Bến Tre · Since 2013
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className={`flex-1 flex flex-col gap-2 py-4 ${collapsed ? "px-2.5" : "px-3"}`}>
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className={`min-h-[48px] flex items-center rounded-xl transition-all active:scale-95 duration-150 ${
                collapsed
                  ? "justify-center px-2 py-2"
                  : "justify-start gap-3 px-3.5 py-2"
              } ${
                active
                  ? "bg-[#f2c56b] text-[#0f2e24] font-bold"
                  : "text-[#fffbf4]/80 hover:bg-[#174335] hover:text-[#fffbf4]"
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px] shrink-0"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {icon}
              </span>
              {!collapsed && (
                <span className="font-label text-sm font-semibold tracking-wide truncate">
                  {label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Expand/Collapse icon toggle */}
      <div
        className={`safe-bottom mb-2 border-t border-white/10 pt-2 flex ${
          collapsed ? "justify-center px-1.5" : "justify-end px-2"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
          title={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-[#f2c56b]/90 hover:bg-[#174335] hover:text-[#f2c56b] transition-all active:scale-95 duration-150"
        >
          <span className="material-symbols-outlined text-[22px]">
            {collapsed ? "chevron_right" : "chevron_left"}
          </span>
        </button>
      </div>
    </aside>
  );
}
