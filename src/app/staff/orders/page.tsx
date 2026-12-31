"use client";

import { useEffect, useState, useCallback, useRef, memo } from "react";
import type { IOrder } from "@/lib/types";
import { OrderStatus, MENU_TOPPINGS } from "@/lib/types";
import TakeOrderDrawer from "@/components/TakeOrderDrawer";

const TOPPING_MAP = new Map(MENU_TOPPINGS.map((t) => [t.id, t.name]));
const URGET_MINUTE = 2

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; classes: string; icon: string; borderClass: string; dot?: string }
> = {
  [OrderStatus.Pending]: {
    label: "Chờ xử lý",
    classes: "bg-[#fef3c7] text-[#78350f] border-[#fcd34d]",
    icon: "hourglass_empty",
    borderClass: "border-l-amber-400",
    dot: "bg-amber-500",
  },
  [OrderStatus.Cooking]: {
    label: "Đang nấu",
    classes: "bg-[#dbeafe] text-[#1e3a8a] border-[#93c5fd]",
    icon: "outdoor_grill",
    borderClass: "border-l-blue-400",
    dot: "bg-blue-500",
  },
  [OrderStatus.Served]: {
    label: "Đã phục vụ",
    classes: "bg-[#d1fae5] text-[#064e3b] border-[#6ee7b7]",
    icon: "room_service",
    borderClass: "border-l-emerald-400",
    dot: "bg-emerald-500",
  },
  [OrderStatus.Paid]: {
    label: "Đã thanh toán",
    classes: "bg-green-100/60 text-green-800 border border-green-200",
    icon: "check_circle",
    borderClass: "border-l-green-400",
  },
  [OrderStatus.Cancelled]: {
    label: "Đã hủy",
    classes: "bg-stone-100/60 text-stone-500 border border-stone-200",
    icon: "cancel",
    borderClass: "border-l-stone-300",
  },
  [OrderStatus.Scheduled]: {
    label: "Đặt trước",
    classes: "bg-purple-100/60 text-purple-800 border border-purple-200",
    icon: "event",
    borderClass: "border-l-purple-400",
    dot: "bg-purple-500",
  },
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  [OrderStatus.Pending]: OrderStatus.Cooking,
  [OrderStatus.Cooking]: OrderStatus.Served,
  [OrderStatus.Served]: OrderStatus.Paid,
  [OrderStatus.Scheduled]: OrderStatus.Pending,
};

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = {
  [OrderStatus.Pending]: "Bắt đầu nấu",
  [OrderStatus.Cooking]: "Đã phục vụ",
  [OrderStatus.Served]: "Thanh toán ngay",
  [OrderStatus.Scheduled]: "Kích hoạt",
};

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return `${m}p ${s.toString().padStart(2, "0")}s`;
}

function formatTime(iso: string | Date): string {
  return new Date(iso).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Isolated leaf — only this tiny component re-renders every second
function ElapsedBadge({ createdAt, isActive }: { createdAt: string | Date; isActive: boolean }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(() =>
    Math.max(0, Math.floor((Date.now() - new Date(createdAt).getTime()) / 1000))
  );
  useEffect(() => {
    if (!isActive) return;
    const tick = setInterval(() => {
      setElapsedSeconds(Math.max(0, Math.floor((Date.now() - new Date(createdAt).getTime()) / 1000)));
    }, 1_000);
    return () => clearInterval(tick);
  }, [isActive, createdAt]);

  const m = Math.floor(elapsedSeconds / 60);
  const isUrgent = isActive && m >= 5;

  return (
    <span className={`tabular-nums ${isUrgent ? "text-[#b91c1c] font-bold" : "text-[#5c554c]"}`}>
      {formatElapsed(elapsedSeconds)}
    </span>
  );
}

const OrderCard = memo(function OrderCard({
  order,
  onStatusChange,
  isAllowForcePaid,
}: {
  order: IOrder;
  onStatusChange: (id: string, status: OrderStatus, realPaidPrice?: number) => void;
  isAllowForcePaid: boolean;
}) {
  const cfg = STATUS_CONFIG[order.status];
  const next = NEXT_STATUS[order.status];
  const isCancelled = order.status === OrderStatus.Cancelled;
  const isPaid = order.status === OrderStatus.Paid;
  const isScheduled = order.status === OrderStatus.Scheduled;
  const [updating, setUpdating] = useState<OrderStatus | null>(null);
  const forcePaidDialogRef = useRef<HTMLDialogElement>(null);
  const [forcePaidAmount, setForcePaidAmount] = useState(0);
  const [forcePaidRaw, setForcePaidRaw] = useState("");
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);

  async function handleChange(toStatus: OrderStatus, realPaidPrice?: number) {
    setUpdating(toStatus);
    await onStatusChange(order._id!, toStatus, realPaidPrice);
    setUpdating(null);
  }

  const feeAmount = order.fees?.holidayServiceFee ?? 0;

  const isActive = order.status === OrderStatus.Pending || order.status === OrderStatus.Cooking;
  // Only tracks threshold crossings (0=normal, 1=warning ≥5min, 2=urgent ≥10min)
  // Updates at most twice per order lifetime — card does NOT re-render every second
  const [isUrgent, setUrgent] = useState(() => {
    const m = Math.floor((Date.now() - new Date(order.createdAt).getTime()) / 60000);
    const stausUrget = [OrderStatus.Pending, OrderStatus.Cooking].includes(order.status) ;
    return stausUrget && m >= URGET_MINUTE;
  });
  useEffect(() => {
    if (!isActive) {
      setUrgent(false);
      return;
    };
    const tick = setInterval(() => {
      const m = Math.floor((Date.now() - new Date(order.createdAt).getTime()) / 60000);
      const stausUrget = [OrderStatus.Pending, OrderStatus.Cooking].includes(order.status) ;
      setUrgent(stausUrget && m >= URGET_MINUTE);
    }, 5 * 1000);
    return () => clearInterval(tick);
  }, [isActive, order.createdAt, order.status]);

  const actionBtnClasses: Partial<Record<OrderStatus, string>> = {
    [OrderStatus.Pending]: "bg-[#b45309] hover:bg-[#92400e] text-white",
    [OrderStatus.Cooking]: "bg-[#1d4ed8] hover:bg-[#1e40af] text-white",
    [OrderStatus.Served]: "bg-[#0f2e24] hover:bg-[#174335] text-[#f2c56b]",
    [OrderStatus.Scheduled]: "bg-[#6b21a8] hover:bg-[#581c87] text-white",
  };

  const titleLabel = order.tableNumber ? String(order.tableNumber) : `#${order.orderNumber}`;
  const showScheduledTime = isScheduled && !!order.scheduleOrder?.scheduledAt;
  const showElapsed = !showScheduledTime && !isPaid && !isCancelled;
  const canCancel = order.status === OrderStatus.Pending;
  const submitTimeStr = order.createdAt ? formatTime(order.createdAt) : null;
  const paidTimeStr = isPaid && order.updatedAt ? formatTime(order.updatedAt) : null;

  return (
    <div
      className={`bg-white border rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3 transition-all ${
        isCancelled
          ? "opacity-55 border-[#e6dcc8]"
          : isUrgent
          ? "border-[#b91c1c] ring-2 ring-[#b91c1c]/15"
          : "border-[#e6dcc8]"
      }`}
    >
      <div className="space-y-2.5">
        {/* Header */}
        <div className="flex items-stretch justify-between gap-2">
          <div className="min-w-0 flex flex-col justify-between">
            <p className={`font-bold text-xl leading-tight truncate ${isCancelled ? "text-stone-400 line-through" : "text-[#1a1816]"}`}>
              #{order.orderNumber}
            </p>
            {(submitTimeStr || paidTimeStr) && (
              <div className="flex items-center gap-1 flex-wrap text-xs text-[#5c554c] tabular-nums">
                {submitTimeStr && (
                  <span className="text-[#44403c] font-medium">
                    Đặt: {submitTimeStr}
                  </span>
                )}
                {paidTimeStr && (
                  <span className="text-emerald-800 font-semibold">
                    {submitTimeStr ? "~ " : ""}TT: {paidTimeStr}
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-col items-end justify-between gap-1 shrink-0">
            <span className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold inline-flex items-center ${cfg.classes}`}>
              {cfg.label}
            </span>
            {(showScheduledTime || showElapsed) && (
              <div className={`inline-flex items-center gap-1 text-xs tabular-nums ${isUrgent ? "text-[#b91c1c] font-bold" : "text-[#5c554c]"}`}>
                {showScheduledTime && order.scheduleOrder?.scheduledAt ? (
                  <span className="text-purple-700 font-semibold">
                    Hẹn {new Date(order.scheduleOrder.scheduledAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
                  </span>
                ) : showElapsed ? (
                  <ElapsedBadge createdAt={order.createdAt} isActive={isActive} />
                ) : null}
                {isUrgent && <span>· Gấp!</span>}
              </div>
            )}
          </div>
        </div>

        {/* Scheduled customer info */}
        {isScheduled && (order.scheduleOrder?.customerName ?? order.scheduleOrder?.customerPhone) && (
          <div className="flex flex-wrap gap-3 text-xs text-purple-700 font-medium">
            {order.scheduleOrder?.customerName && (
              <span className="flex items-center gap-0.5">
                <span className="material-symbols-outlined" style={{ fontSize: 13 }}>person</span>
                {order.scheduleOrder.customerName}
              </span>
            )}
            {order.scheduleOrder?.customerPhone && (
              <span className="flex items-center gap-0.5 tabular-nums">
                <span className="material-symbols-outlined" style={{ fontSize: 13 }}>phone</span>
                {order.scheduleOrder.customerPhone}
              </span>
            )}
          </div>
        )}

        {/* Dishes */}
        <ul className={`border-t border-[#e6dcc8] pt-2.5 space-y-2.5 divide-y divide-[#e6dcc8]/60 text-sm ${isCancelled ? "opacity-60" : ""}`}>
          {order.dishes.map((dish, idx) => (
            <li key={idx} className={idx > 0 ? "pt-2" : ""}>
              <p className="font-bold text-[#1a1816] leading-snug">
                {dish.noodleTypes.join(" + ")}
              </p>
              {dish.toppings.length > 0 && (
                <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-xs leading-tight text-[#3f3a34] mt-1">
                  {dish.toppings.map((id) => (
                    <p key={id} className="truncate">+ {TOPPING_MAP.get(id) ?? id}</p>
                  ))}
                </div>
              )}
              {dish.customerNote && (
                <div className="mt-1.5">
                  <span className="bg-red-50 text-[#991b1b] border border-red-200/70 px-2 py-0.5 rounded-md text-xs font-semibold inline-block">
                    {dish.customerNote}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="pt-2.5 border-t border-[#e6dcc8] space-y-2.5">
        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {feeAmount > 0 && (
              <span className="text-[11px] text-[#5c554c] flex items-center gap-0.5 tabular-nums mb-0.5">
                <span className="material-symbols-outlined" style={{ fontSize: 12, fontVariationSettings: "'FILL' 1" }}>celebration</span>
                Phí lễ/tết +{feeAmount.toLocaleString()}đ
              </span>
            )}
            <span className="text-xs font-semibold text-[#5c554c] uppercase tracking-wide">
              Thành tiền
            </span>
          </div>
          <div className="text-right">
            {order.realPaidPrice != null && order.realPaidPrice !== order.totalAmount && (
              <p className="text-[11px] text-[#5c554c] line-through tabular-nums leading-tight">
                {order.totalAmount.toLocaleString()}đ
              </p>
            )}
            <p className={`text-lg font-bold tabular-nums leading-tight ${order.realPaidPrice != null ? "text-emerald-700" : "text-[#b91c1c]"}`}>
              {(order.realPaidPrice ?? order.totalAmount).toLocaleString()}đ
            </p>
          </div>
        </div>

        {(next || canCancel || (isAllowForcePaid && order.status === OrderStatus.Served)) && (
          <div className="flex gap-2">
            {canCancel && (
              <button
                type="button"
                onClick={() => setConfirmCancelOpen(true)}
                disabled={!!updating}
                className="min-h-[48px] px-4 rounded-xl border border-[#b91c1c]/30 text-[#b91c1c] hover:bg-red-50 font-bold text-sm flex items-center justify-center active:scale-[0.98] transition-all disabled:opacity-40 shrink-0"
              >
                {updating === OrderStatus.Cancelled ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  "Hủy"
                )}
              </button>
            )}
            {next && (
              <button
                onClick={() => handleChange(next)}
                disabled={!!updating}
                className={`min-h-[48px] flex-1 px-4 rounded-xl font-bold text-sm flex items-center justify-center active:scale-[0.98] transition-all disabled:opacity-70 disabled:scale-100 ${actionBtnClasses[order.status] ?? "bg-[#0f2e24] text-[#f2c56b]"}`}
              >
                {updating === next ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  NEXT_LABEL[order.status]
                )}
              </button>
            )}
            {isAllowForcePaid && [OrderStatus.Served].includes(order.status) && (
              <button
                onClick={() => {
                  setForcePaidAmount(order.totalAmount);
                  setForcePaidRaw(String(order.totalAmount));
                  forcePaidDialogRef.current?.showModal();
                }}
                disabled={!!updating}
                className="min-h-[48px] px-3.5 rounded-xl font-bold text-sm active:scale-[0.98] transition-all bg-[#f2c56b] hover:bg-[#d8a645] text-[#0f2e24] disabled:opacity-70 flex items-center gap-1 shrink-0"
              >
                <span className="material-symbols-outlined" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>payments</span>
                <span>Thu tiền</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Confirm Cancel Modal */}
      {confirmCancelOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setConfirmCancelOpen(false)}
        >
          <div
            className="bg-[#fffbf4] border border-[#e6dcc8] rounded-2xl max-w-sm w-full p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b91c1c] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">cancel</span>
              </div>
              <div className="min-w-0 h-full">
                <h3 className="font-headline font-bold text-lg text-[#0f2e24] leading-tight">
                  Xác nhận hủy đơn?
                </h3>
                <p className="text-sm text-[#5c554c] mt-1">
                  Đơn <strong>{titleLabel}</strong> (#{order.orderNumber}) —{" "}
                  <strong className="text-[#b91c1c] tabular-nums">
                    {order.totalAmount.toLocaleString()}đ
                  </strong>{" "}
                  sẽ bị hủy và không còn hiện trong danh sách đơn hôm nay.
                </p>
              </div>
            </div>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmCancelOpen(false)}
                className="flex-1 min-h-[46px] rounded-xl border border-[#e6dcc8] bg-white hover:bg-[#f5efe2] text-[#1a1816] font-bold text-sm transition-colors"
              >
                Giữ lại
              </button>
              <button
                type="button"
                disabled={!!updating}
                onClick={async () => {
                  setConfirmCancelOpen(false);
                  await handleChange(OrderStatus.Cancelled);
                }}
                className="flex-1 min-h-[46px] rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-sm transition-colors disabled:opacity-60"
              >
                Xác nhận hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Force Paid Modal */}
      <dialog ref={forcePaidDialogRef} className="modal">
        <div className="modal-box max-w-sm mb-36">
          <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Thu tiền đơn #{order.orderNumber}</h3>
          <p className="text-xs text-on-surface-variant mb-4">Nhập số tiền thực tế khách trả. Để trống giá trị mặc định nếu khách trả đúng.</p>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-on-surface-variant">Số tiền thực thu (đ)</legend>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="input input-bordered w-full focus:outline-none font-mono text-base"
              value={forcePaidRaw}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, "");
                setForcePaidRaw(digits);
                const n = parseInt(digits, 10);
                setForcePaidAmount(isNaN(n) ? 0 : n);
              }}
              onBlur={() => setForcePaidRaw(String(forcePaidAmount))}
            />
            <p className="fieldset-label">{forcePaidAmount.toLocaleString()}đ • Giá gốc: {order.totalAmount.toLocaleString()}đ</p>
          </fieldset>
          <div className="modal-action mt-4">
            <form method="dialog">
              <button className="btn btn-ghost btn-sm">Huỷ</button>
            </form>
            <button
              className="btn btn-sm bg-yellow-400 text-yellow-900 border-0 hover:bg-yellow-500 font-bold"
              onClick={() => {
                forcePaidDialogRef.current?.close();
                handleChange(OrderStatus.Paid, forcePaidAmount);
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 15, fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              Xác nhận thu tiền
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop"><button>close</button></form>
      </dialog>
    </div>
  );
});
const TABS = ["Tất cả", "Đặt trước", "Chờ xử lý", "Đang nấu", "Đã phục vụ"];

export default function StaffOrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Tất cả");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dailyRevenue, setDailyRevenue] = useState(0);
  const [dailyTarget, setDailyTarget] = useState(15_000_000);
  const [pullDistance, setPullDistance] = useState(0);
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);
  const [isAllowForcePaid, setAllowForcePaid] = useState(false);
  const pullRef = useRef({ startY: 0, dist: 0, active: false });
  const PULL_THRESHOLD = 72;

  const fetchRevenue = useCallback(async () => {
    try {
      const res = await fetch("/api/orders/revenue");
      if (res.ok) {
        const data = await res.json();
        setDailyRevenue(data.revenue ?? 0);
      }
    } catch {
      // non-blocking
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
    fetchRevenue();
    // Fetch settings once for daily target
    fetch("/api/settings")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (data?.dailyTarget) setDailyTarget(data.dailyTarget);
        if (data?.applyForcePaid) setAllowForcePaid(data.applyForcePaid);
      })
      .catch(() => {});
    const interval = setInterval(() => {
      fetchOrders();
      fetchRevenue();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchOrders, fetchRevenue]);

  // Pull-to-refresh (only when drawer is closed)
  useEffect(() => {
    if (drawerOpen) return;

    const pr = pullRef.current;

    const onTouchStart = (e: TouchEvent) => {
      if (window.scrollY === 0) {
        pr.startY = e.touches[0].clientY;
        pr.dist = 0;
        pr.active = true;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!pr.active) return;
      const dy = e.touches[0].clientY - pr.startY;
      if (dy > 0 && window.scrollY === 0) {
        pr.dist = dy;
        setPullDistance(Math.min(dy * 0.55, 56));
      } else if (dy <= 0) {
        pr.active = false;
        pr.dist = 0;
        setPullDistance(0);
      }
    };

    const onTouchEnd = async () => {
      if (!pr.active) return;
      const dist = pr.dist;
      pr.startY = 0;
      pr.dist = 0;
      pr.active = false;
      setPullDistance(0);
      if (dist >= PULL_THRESHOLD) {
        setIsPullRefreshing(true);
        await fetchOrders();
        setIsPullRefreshing(false);
      }
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [drawerOpen, fetchOrders]);

  const handleStatusChange = useCallback(async (id: string, status: OrderStatus, realPaidPrice?: number) => {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(typeof realPaidPrice === "number" && { realPaidPrice }) }),
    });
    fetchOrders();
    if (status === OrderStatus.Paid) fetchRevenue();
  }, [fetchOrders, fetchRevenue]);

  const filteredOrders = orders.filter((o) => {
    if (activeTab === "Tất cả") return true;
    if (activeTab === "Chờ xử lý") return o.status === OrderStatus.Pending;
    if (activeTab === "Đang nấu") return o.status === OrderStatus.Cooking;
    if (activeTab === "Đã phục vụ") return o.status === OrderStatus.Served || o.status === OrderStatus.Paid;
    if (activeTab === "Đặt trước") return o.status === OrderStatus.Scheduled;
    return true;
  });

  const ordering = orders.filter(
    (o) => o.status === OrderStatus.Pending || o.status === OrderStatus.Cooking || o.status === OrderStatus.Scheduled,
  ).length;
  const serviced = orders.filter(
    (o) => o.status === OrderStatus.Served || o.status === OrderStatus.Paid,
  ).length;

  const tabCounts: Record<string, number> = {
    "Tất cả": orders.length,
    "Chờ xử lý": orders.filter((o) => o.status === OrderStatus.Pending).length,
    "Đang nấu": orders.filter((o) => o.status === OrderStatus.Cooking).length,
    "Đã phục vụ": orders.filter((o) => o.status === OrderStatus.Served || o.status === OrderStatus.Paid).length,
    "Đặt trước": orders.filter((o) => o.status === OrderStatus.Scheduled).length,
  };

  const targetPct = Math.min(Math.round((dailyRevenue / dailyTarget) * 100), 100);

  return (
    <>
      {/* ── Top App Bar (Mobile & Tablet Portrait) ── */}
      <header className="lg:hidden sticky top-0 z-50 bg-[#0f2e24] text-[#fffbf4] shadow-sm safe-top">
        <div className="h-16 flex justify-between items-center px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <h1 className="font-headline text-lg font-bold italic text-[#f2c56b] truncate">
              Hủ Tiếu Ngọc Mai
            </h1>
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="min-h-[42px] px-3.5 rounded-xl bg-[#f2c56b] text-[#0f2e24] font-bold text-sm shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-transform shrink-0"
            aria-label="Đơn mới"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Tạo đơn mới</span>
          </button>
        </div>
      </header>

      {/* Pull-to-refresh indicator */}
      {(pullDistance > 0 || isPullRefreshing) && (
        <div
          className="fixed left-0 w-full flex justify-center pointer-events-none z-30 lg:hidden"
          style={{ top: `calc(4rem + env(safe-area-inset-top, 0px) + ${isPullRefreshing ? 10 : Math.max(0, pullDistance - 6)}px)` }}
        >
          <div className="bg-white shadow-md border border-[#e6dcc8] rounded-full w-8 h-8 flex items-center justify-center">
            {isPullRefreshing ? (
              <span className="loading loading-spinner loading-xs text-[#0f2e24]" />
            ) : (
              <span
                className="material-symbols-outlined text-[#0f2e24]"
                style={{
                  fontSize: 18,
                  transform: `rotate(${Math.min((pullDistance / 56) * 180, 180)}deg)`,
                  transition: "transform 0.08s",
                }}
              >
                refresh
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Split-Pane Workspace (lg+: 7 cols orders / 5 cols docked POS) ── */}
      <div className="lg:grid lg:grid-cols-12 lg:h-dvh lg:overflow-hidden">
        {/* Left Pane: Orders Feed */}
        <section className="lg:col-span-7 flex flex-col bg-[#fffbf4] min-h-dvh lg:min-h-0 lg:h-dvh lg:overflow-hidden">
          {/* Desktop / iPad Landscape Fixed Ivory Header */}
          <header className="hidden lg:flex shrink-0 bg-[#fffbf4] border-b border-[#e6dcc8] px-5 py-3 items-center justify-between gap-3">
            <div>
              <h1 className="font-headline font-bold text-2xl text-[#0f2e24] leading-tight">
                Quầy đơn &amp; Bếp
              </h1>
              <p className="text-xs text-[#5c554c] font-medium">
                {new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" })} · Mục tiêu {targetPct}%
              </p>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#0f2e24] text-[#fffbf4] shrink-0">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#f2c56b] font-bold">Doanh thu</p>
                <p className="text-base font-extrabold tabular-nums">{dailyRevenue.toLocaleString()}đ</p>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-wider text-[#fffbf4]/70 font-bold">Tổng đơn</p>
                <p className="text-base font-extrabold text-[#fffbf4] tabular-nums">{orders.length}</p>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-wider text-[#fffbf4]/70 font-bold">Chờ</p>
                <p className="text-base font-extrabold text-[#f2c56b] tabular-nums">{ordering}</p>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-wider text-[#fffbf4]/70 font-bold">Xong</p>
                <p className="text-base font-extrabold text-[#fffbf4] tabular-nums">{serviced}</p>
              </div>
            </div>
          </header>

          {/* Status Filter Strip (lg+) — fixed above scrolling orders */}
          <nav className="hidden lg:flex shrink-0 px-5 py-3 gap-2 overflow-x-auto no-scrollbar border-b border-[#e6dcc8] bg-[#f5efe2]">
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[44px] shrink-0 flex items-center gap-1.5 px-4 rounded-xl text-sm font-label transition-all border ${
                    active
                      ? "bg-[#0f2e24] text-[#f2c56b] border-[#0f2e24] font-bold"
                      : "bg-white text-[#5c554c] border-[#e6dcc8] font-semibold hover:border-[#0f2e24]/40"
                  }`}
                >
                  {tab}
                  {tabCounts[tab] > 0 && (
                    <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none tabular-nums ${
                      active ? "bg-[#f2c56b]/20 text-[#f2c56b]" : "bg-[#f5efe2] text-[#5c554c]"
                    }`}>
                      {tabCounts[tab]}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Main Content Area */}
          <main className="flex-1 lg:min-h-0 lg:overflow-y-auto pb-32 md:pb-10 px-2 lg:px-4 pt-2 lg:pt-4 max-w-4xl lg:max-w-none mx-auto w-full space-y-4">
            {/* ── Daily Revenue Bento (Mobile & Tablet Portrait) ── */}
            <section className="lg:hidden grid grid-cols-2 gap-3">
              <div className="col-span-2 bg-[#0f2e24] text-[#fffbf4] p-5 rounded-2xl shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-label text-[11px] uppercase tracking-widest text-[#f2c56b] font-bold">
                      Doanh thu {new Date().toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}
                    </p>
                    <h2 className="text-3xl font-headline font-bold text-[#fffbf4] tabular-nums mt-0.5">
                      {dailyRevenue.toLocaleString()}đ
                    </h2>
                  </div>
                  <div className="bg-[#f2c56b] px-3 py-1 rounded-full text-[11px] font-bold text-[#0f2e24] uppercase tracking-tight">
                    Mục tiêu: {targetPct}%
                  </div>
                </div>
                <div className="w-full bg-white/15 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#f2c56b] h-full rounded-full transition-all duration-500"
                    style={{ width: `${targetPct}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[11px] font-body text-[#fffbf4]/65 italic">
                  Trạm Bến Tre #1
                </p>
              </div>

              <div className="bg-white border border-[#e6dcc8] p-3 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-amber-800">restaurant_menu</span>
                </div>
                <div>
                  <p className="font-bold text-[10px] uppercase tracking-widest text-[#5c554c]">
                    Đợi xử lý
                  </p>
                  <p className="text-2xl font-headline font-bold text-[#1a1816] tabular-nums">
                    {ordering}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#e6dcc8] p-3 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-emerald-700">check_circle</span>
                </div>
                <div>
                  <p className="font-bold text-[10px] uppercase tracking-widest text-[#5c554c]">
                    Đã hoàn tất
                  </p>
                  <p className="text-2xl font-headline font-bold text-[#1a1816] tabular-nums">
                    {serviced}
                  </p>
                </div>
              </div>
            </section>

            {/* ── Tab Navigation (Mobile & Tablet Portrait) ── */}
            <nav className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`min-h-[44px] shrink-0 flex items-center gap-1.5 px-4 rounded-xl text-sm font-label transition-all border ${
                      active
                        ? "bg-[#0f2e24] text-[#f2c56b] border-[#0f2e24] font-bold"
                        : "bg-white text-[#5c554c] border-[#e6dcc8] font-semibold"
                    }`}
                  >
                    {tab}
                    {tabCounts[tab] > 0 && (
                      <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none tabular-nums ${
                        active ? "bg-[#f2c56b]/20 text-[#f2c56b]" : "bg-[#f5efe2] text-[#5c554c]"
                      }`}>
                        {tabCounts[tab]}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* ── Order Feed (2-col grid on md+) ── */}
            <section className="!my-0">
              {loading ? (
                <div className="flex justify-center py-16">
                  <span className="loading loading-spinner loading-md text-[#0f2e24]" />
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="text-center py-16 text-[#5c554c] bg-white rounded-2xl border border-dashed border-[#e6dcc8]">
                  <span className="material-symbols-outlined text-5xl opacity-30 block mb-3">
                    inbox
                  </span>
                  <p className="font-body text-sm">Chưa có đơn trong mục này</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredOrders.map((order) => (
                    <OrderCard
                      key={order._id}
                      order={order}
                      onStatusChange={handleStatusChange}
                      isAllowForcePaid={isAllowForcePaid}
                    />
                  ))}
                </div>
              )}
            </section>
          </main>
        </section>

        {/* Right Pane: Always-On Docked POS Panel (lg+ / iPad Pro 11" Landscape) */}
        <aside className="hidden lg:block lg:col-span-5">
          <TakeOrderDrawer
            variant="panel"
            isOpen={true}
            onClose={() => {}}
            onOrderCreated={() => {
              fetchOrders();
              fetchRevenue();
            }}
          />
        </aside>
      </div>

      {/* ── Take Order Drawer (Mobile & Tablet Portrait) ── */}
      <div className="lg:hidden">
        <TakeOrderDrawer
          variant="drawer"
          onClose={() => setDrawerOpen(false)}
          onOrderCreated={() => {
            fetchOrders();
            fetchRevenue();
          }}
          isOpen={drawerOpen}
        />
      </div>
    </>
  );
}
