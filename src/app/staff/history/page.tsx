"use client";

import { useEffect, useState, useCallback } from "react";
import type { IOrder } from "@/lib/types";
import { MENU_TOPPINGS } from "@/lib/types";

const TOPPING_MAP = new Map(MENU_TOPPINGS.map((t) => [t.id, t.name]));

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("vi-VN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function toInputDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

export default function StaffHistoryPage() {
  const today = toInputDate(new Date());
  const monthStart = toInputDate(new Date(new Date().setDate(1)));

  const [from, setFrom] = useState(monthStart);
  const [to, setTo] = useState(today);
  const [activePreset, setActivePreset] = useState<"today" | "7d" | "month" | "custom">("month");
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [total, setTotal] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  const avgOrderValue = total > 0 ? Math.round(revenue / total) : 0;

  function applyPreset(preset: "today" | "7d" | "month") {
    const now = new Date();
    const endStr = toInputDate(now);
    let startStr = endStr;
    if (preset === "7d") {
      const d = new Date(now);
      d.setDate(d.getDate() - 6);
      startStr = toInputDate(d);
    } else if (preset === "month") {
      startStr = toInputDate(new Date(now.getFullYear(), now.getMonth(), 1));
    }
    setActivePreset(preset);
    setFrom(startStr);
    setTo(endStr);
  }

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ from, to });
      const res = await fetch(`/api/history?${params}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders);
        setTotal(data.total);
        setRevenue(data.revenue);
      }
    } finally {
      setLoading(false);
    }
  }, [from, to]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return (
    <div className="min-h-screen bg-[#fffbf4] pb-32 md:pb-10">
      {/* ── Deep Jade Summary Header ── */}
      <header className="bg-[#0f2e24] text-[#fffbf4] border-b border-[#f2c56b]/20 safe-top">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-5 md:py-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href="/staff/orders"
                className="md:hidden w-10 h-10 rounded-xl bg-[#174335] text-[#f2c56b] flex items-center justify-center active:scale-95 transition-transform"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </a>
              <div>
                <h1 className="font-headline font-bold text-2xl md:text-3xl text-[#f2c56b] leading-tight">
                  Lịch sử đơn hàng
                </h1>
                <p className="text-xs md:text-sm text-[#fffbf4]/75 mt-0.5 tabular-nums">
                  {new Date(from).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}
                  {" – "}
                  {new Date(to).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}
                </p>
              </div>
            </div>

            {/* Quick Date Presets */}
            <div className="flex flex-wrap items-center gap-2">
              {([
                { key: "today", label: "Hôm nay" },
                { key: "7d", label: "7 ngày" },
                { key: "month", label: "Tháng này" },
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => applyPreset(key)}
                  className={`min-h-[44px] px-4 rounded-xl text-sm transition-colors border ${
                    activePreset === key
                      ? "bg-[#f2c56b] text-[#0f2e24] border-[#f2c56b] font-bold"
                      : "bg-[#174335] text-[#fffbf4] border-white/15 font-semibold hover:bg-[#1f5745]"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  (document.getElementById("date-filter-modal") as HTMLDialogElement)?.showModal()
                }
                className={`min-h-[44px] px-3.5 rounded-xl text-sm font-semibold border flex items-center gap-1.5 transition-colors ${
                  activePreset === "custom"
                    ? "bg-[#f2c56b] text-[#0f2e24] border-[#f2c56b] font-bold"
                    : "bg-[#174335] text-[#fffbf4] border-white/15 hover:bg-[#1f5745]"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">tune</span>
                <span className="hidden sm:inline">Tùy chọn</span>
              </button>
            </div>
          </div>

          {/* 3 Horizontal KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-[#174335] border border-[#f2c56b]/35 rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#f2c56b]">
                Tổng doanh thu
              </p>
              <p className="text-2xl md:text-3xl font-extrabold text-[#fffbf4] tabular-nums mt-1">
                {revenue.toLocaleString("vi-VN")}đ
              </p>
            </div>
            <div className="bg-[#174335] border border-white/10 rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#fffbf4]/70">
                Đơn hoàn tất
              </p>
              <p className="text-2xl md:text-3xl font-extrabold text-[#fffbf4] tabular-nums mt-1">
                {total.toLocaleString("vi-VN")} đơn
              </p>
            </div>
            <div className="bg-[#174335] border border-white/10 rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#fffbf4]/70">
                Trung bình mỗi bàn
              </p>
              <p className="text-2xl md:text-3xl font-extrabold text-[#f2c56b] tabular-nums mt-1">
                {avgOrderValue.toLocaleString("vi-VN")}đ
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── Order List (2-col grid on md+) ── */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 pt-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline font-bold text-lg text-[#0f2e24]">
            Chi tiết đơn đã thanh toán
          </h2>
          <span className="text-xs font-semibold text-[#5c554c]">
            {orders.length} đơn
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-md text-[#0f2e24]" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 text-[#5c554c] bg-white rounded-2xl border border-dashed border-[#e6dcc8]">
            <span className="material-symbols-outlined text-5xl opacity-30 block mb-3">
              history
            </span>
            <p className="text-sm">Không có đơn hoàn thành trong kỳ này</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orders.map((order) => (
              <article
                key={order._id}
                className="bg-white border border-[#e6dcc8] p-5 rounded-2xl shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="font-headline font-extrabold text-lg text-[#0f2e24]">
                      #{order.orderNumber}
                      {order.tableNumber ? (
                        <span className="ml-2 text-xs font-semibold text-[#5c554c] bg-[#f5efe2] px-2 py-0.5 rounded-full">
                          {order.tableNumber}
                        </span>
                      ) : null}
                    </p>
                    <div className="text-xs text-[#5c554c] font-medium mt-1 space-y-0.5 tabular-nums">
                      <p>Đặt: {formatDate(String(order.createdAt))}</p>
                      {order.updatedAt && (
                        <p className="text-emerald-700">
                          Thanh toán: {formatDate(String(order.updatedAt))}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0">
                    Đã thanh toán
                  </span>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#e6dcc8]">
                  {order.dishes.slice(0, 3).map((dish, idx) => (
                    <div key={idx} className="text-sm">
                      <span className="font-semibold text-[#1a1816]">
                        {dish.noodleTypes.join(" + ")}
                      </span>
                      {dish.toppings.length > 0 && (
                        <span className="text-xs text-[#5c554c]">
                          {" "}· {dish.toppings.map((id) => TOPPING_MAP.get(id) ?? id).join(", ")}
                        </span>
                      )}
                      {dish.customerNote && (
                        <p className="text-xs italic text-[#b91c1c]">
                          &ldquo;{dish.customerNote}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                  {order.dishes.length > 3 && (
                    <p className="text-xs text-[#5c554c] italic">
                      + {order.dishes.length - 3} tô khác…
                    </p>
                  )}
                </div>

                <div className="flex items-end justify-between pt-2 border-t border-[#e6dcc8]">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#5c554c]">
                    {order.dishes.length} tô · Thực thu
                  </span>
                  <div className="text-right">
                    {order.realPaidPrice != null && order.realPaidPrice !== order.totalAmount && (
                      <p className="text-[11px] text-[#5c554c] line-through tabular-nums">
                        {order.totalAmount.toLocaleString("vi-VN")}đ
                      </p>
                    )}
                    <p className={`font-headline text-xl font-extrabold tabular-nums ${order.realPaidPrice != null ? "text-emerald-700" : "text-[#b91c1c]"}`}>
                      {(order.realPaidPrice ?? order.totalAmount).toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* ── Date Filter Modal ── */}
      <dialog id="date-filter-modal" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box bg-[#fffbf4]">
          <h3 className="font-headline text-xl text-[#0f2e24] font-bold mb-6">
            Lọc theo thời gian
          </h3>
          <div className="space-y-4">
            <div>
              <label className="font-label text-xs uppercase tracking-widest text-[#5c554c] font-semibold block mb-2">
                Từ ngày
              </label>
              <input
                type="date"
                value={from}
                max={to}
                onChange={(e) => {
                  setActivePreset("custom");
                  setFrom(e.target.value);
                }}
                className="w-full min-h-[46px] bg-white border border-[#e6dcc8] rounded-xl focus:border-[#0f2e24] px-3 py-2 font-body text-[#1a1816] outline-none"
              />
            </div>
            <div>
              <label className="font-label text-xs uppercase tracking-widest text-[#5c554c] font-semibold block mb-2">
                Đến ngày
              </label>
              <input
                type="date"
                value={to}
                min={from}
                max={today}
                onChange={(e) => {
                  setActivePreset("custom");
                  setTo(e.target.value);
                }}
                className="w-full min-h-[46px] bg-white border border-[#e6dcc8] rounded-xl focus:border-[#0f2e24] px-3 py-2 font-body text-[#1a1816] outline-none"
              />
            </div>
          </div>
          <div className="modal-action mt-6">
            <form method="dialog">
              <button className="btn btn-ghost text-[#5c554c]">
                Đóng
              </button>
            </form>
            <form method="dialog">
              <button
                onClick={() => fetchHistory()}
                className="btn bg-[#0f2e24] text-[#f2c56b] border-0 hover:bg-[#174335] font-bold"
              >
                Áp dụng
              </button>
            </form>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
}
