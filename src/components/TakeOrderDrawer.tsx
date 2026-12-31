"use client";

import { useState, useEffect, useRef } from "react";
import {
  NoodleType,
  ToppingCategory,
  NOODLE_PRICES,
  MENU_TOPPINGS,
  type IDish,
  type ITopping,
  type ISettings,
  type CreateOrderInput,
} from "@/lib/types";

// Static fallback lookup map
const TOPPING_MAP = new Map<string, ITopping>(MENU_TOPPINGS.map((t) => [t.id, t]));

const DEFAULT_HOLIDAY_FEE: ISettings["holidayServiceFee"] = { enabled: false, feeType: "absolute", amount: 0 };

// Noodle types grouped for display
const ALL_NOODLE_TYPES = Object.values(NoodleType);

// Toppings grouped by category
const TOPPINGS_BY_CATEGORY = Object.values(ToppingCategory).map((cat) => ({
  category: cat,
  items: MENU_TOPPINGS.filter((t) => t.category === cat && t.isAvailable),
}));

interface CartDish extends IDish {
  _localId: number;
}

interface Props {
  onClose: () => void;
  onOrderCreated: () => void;
  tableNumber?: string;
  isOpen?: boolean; // Optional prop to control drawer visibility
  variant?: "drawer" | "panel";
}

let _localCounter = 0;

function generateTableNum(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const MM = String(now.getMonth() + 1).padStart(2, "0");
  const YY = String(now.getFullYear()).slice(-2);
  const HH = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `T-${dd}${MM}${YY}-${HH}${mm}`;
}

export default function TakeOrderDrawer({ onClose, onOrderCreated, tableNumber, isOpen, variant = "drawer" }: Props) {
  const [selectedNoodles, setSelectedNoodles] = useState<NoodleType[]>([]);
  const [selectedToppingIds, setSelectedToppingIds] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [cart, setCart] = useState<CartDish[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [tableNum, setTableNum] = useState(() => tableNumber ?? generateTableNum());
  const [liveSettings, setLiveSettings] = useState<ISettings | null>(null);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledAt, setScheduledAt] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(14, 0, 0, 0);
    return d.toISOString().slice(0, 16);
  });
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pendingDelete, setPendingDelete] = useState<
    { type: "one"; dish: CartDish } | { type: "all" } | null
  >(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Fetch settings once on mount for live prices
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.ok ? r.json() : null)
      .then((data: ISettings | null) => { if (data) setLiveSettings(data); })
      .catch(() => {});
  }, []);

  // Helpers that use live settings prices, falling back to static values
  const noodlePrice = (nt: NoodleType): number =>
    (liveSettings?.noodlePrices as Record<string, number> | undefined)?.[nt] ?? NOODLE_PRICES[nt] ?? 0;

  const toppingPrice = (id: string): number =>
    liveSettings?.toppingPrices?.[id] ?? TOPPING_MAP.get(id)?.price ?? 0;

  const holidayFee = liveSettings?.holidayServiceFee ?? DEFAULT_HOLIDAY_FEE;

  // Lock body scroll and prevent pull-to-refresh while drawer is open,
  // but allow normal touch-scrolling inside the drawer panel itself.
  useEffect(() => {
    if (variant === "panel" || !isOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevOverscroll = document.body.style.overscrollBehavior;
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    const blockTouchMove = (e: TouchEvent) => {
      if (drawerRef.current && drawerRef.current.contains(e.target as Node)) return;
      e.preventDefault();
    };
    document.documentElement.addEventListener("touchmove", blockTouchMove, { passive: false });

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.overscrollBehavior = prevOverscroll;
      document.documentElement.removeEventListener("touchmove", blockTouchMove);
    };
  }, [isOpen, variant]);

  function toggleNoodle(nt: NoodleType) {
    setSelectedNoodles((prev) =>
      prev.includes(nt) ? prev.filter((x) => x !== nt) : [...prev, nt],
    );
  }

  function toggleTopping(id: string) {
    setSelectedToppingIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function calcDishPrice(
    noodles: NoodleType[],
    toppingIds: string[],
  ): { base: number; total: number } {
    // Only the first noodle type sets the base price (combos don't add extra)
    const base = noodles.length > 0 ? noodlePrice(noodles[0]) : 0;
    const extras = toppingIds.reduce((s, id) => s + toppingPrice(id), 0);
    return { base, total: base + extras };
  }

  function addDish() {
    if (selectedNoodles.length === 0) return;
    const { base, total } = calcDishPrice(selectedNoodles, selectedToppingIds);
    setCart((prev) => [
      ...prev,
      {
        _localId: ++_localCounter,
        noodleTypes: [...selectedNoodles],
        toppings: [...selectedToppingIds],
        customerNote: note.trim() || undefined,
        basePrice: base,
        totalDishPrice: total,
      },
    ]);
    setSelectedNoodles([]);
    setSelectedToppingIds([]);
    setNote("");
  }

  function removeDish(localId: number) {
    setCart((prev) => prev.filter((d) => d._localId !== localId));
  }

  const cartSubtotal = cart.reduce((s, d) => s + d.totalDishPrice, 0);
  const cartHolidayFeeAmount = holidayFee.enabled
    ? holidayFee.feeType === "percent"
      ? Math.round(cartSubtotal * (holidayFee.amount / 100))
      : holidayFee.amount
    : 0;
  const cartTotal = cartSubtotal + cartHolidayFeeAmount;

  async function confirmOrder() {
    if (cart.length === 0) return;
    setSubmitting(true);
    try {
      const body: CreateOrderInput = {
        tableNumber: tableNum || "—",
        dishes: cart.map((d) => ({
          noodleTypes: d.noodleTypes,
          toppings: d.toppings,
          customerNote: d.customerNote,
        })),
        ...(isScheduled && scheduledAt && {
          scheduleOrder: {
            scheduledAt: new Date(scheduledAt).toISOString(),
            customerName: customerName.trim() || undefined,
            customerPhone: customerPhone.trim() || undefined,
          },
        }),
      };
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        // Reset all order state
        setCart([]);
        setSelectedNoodles([]);
        setSelectedToppingIds([]);
        setNote("");
        setTableNum(tableNumber ?? generateTableNum());
        setIsScheduled(false);
        setScheduledAt(() => {
          const d = new Date();
          d.setDate(d.getDate() + 1);
          d.setHours(14, 0, 0, 0);
          return d.toISOString().slice(0, 16);
        });
        setCustomerName("");
        setCustomerPhone("");
        onOrderCreated();
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  }

  const { base: previewBase, total: previewTotal } = calcDishPrice(
    selectedNoodles,
    selectedToppingIds,
  );

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    if (pendingDelete.type === "all") {
      setCart([]);
    } else {
      removeDish(pendingDelete.dish._localId);
    }
    setPendingDelete(null);
  }

  const confirmDeleteModal = pendingDelete && (
    <div
      className="fixed inset-0 z-[70] bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={() => setPendingDelete(null)}
    >
      <div
        className="bg-[#fffbf4] border border-[#e6dcc8] rounded-2xl max-w-sm w-full p-5 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b91c1c] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">delete</span>
          </div>
          <div className="min-w-0">
            <h3 id="confirm-delete-title" className="font-headline font-bold text-lg text-[#0f2e24] leading-tight">
              {pendingDelete.type === "all" ? "Xóa tất cả món?" : "Xóa món này?"}
            </h3>
            <p className="text-sm text-[#5c554c] mt-1">
              {pendingDelete.type === "all"
                ? `Bạn có chắc muốn xóa toàn bộ ${cart.length} tô khỏi giỏ bàn này?`
                : `Bạn có chắc muốn xóa tô "${pendingDelete.dish.noodleTypes.join(" + ")}" (${pendingDelete.dish.totalDishPrice.toLocaleString()}đ) khỏi giỏ?`}
            </p>
          </div>
        </div>
        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setPendingDelete(null)}
            className="flex-1 min-h-[46px] rounded-xl border border-[#e6dcc8] bg-white hover:bg-[#f5efe2] text-[#1a1816] font-bold text-sm transition-colors"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="flex-1 min-h-[46px] rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-sm transition-colors"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );

  if (variant === "panel") {
    return (
      <div
        ref={drawerRef}
        className="flex flex-col h-dvh sticky top-0 bg-white border-l border-[#e6dcc8]"
      >
        {/* Deep Jade Header */}
        <div className="bg-[#0f2e24] text-[#fffbf4] px-4 py-2 flex items-center justify-between gap-2 shrink-0">
          <h2 className="font-headline font-bold text-base text-[#fffbf4] leading-tight truncate">
            Ghi đơn nhanh
          </h2>
          <button
            type="button"
            onClick={() => setIsScheduled((v) => !v)}
            title="Đặt trước"
            className={`min-h-[34px] px-3 rounded-lg border text-xs font-bold flex items-center gap-1 transition-colors shrink-0 ${
              isScheduled
                ? "bg-purple-200 text-purple-900 border-purple-300"
                : "bg-[#174335] text-[#f2c56b] border-[#f2c56b]/40 hover:bg-[#1f5745]"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 15, fontVariationSettings: isScheduled ? "'FILL' 1" : "'FILL' 0" }}
            >
              schedule
            </span>
            <span>Đặt trước</span>
          </button>
        </div>

        {/* 3-Part Vertical Split: 50% Options | Flex Basket | Fit Footer */}
        <div className="flex-1 min-h-0 flex flex-col">
          {/* 1. Cụm option món (50%: option scrollable + note/Thêm tô cố định) */}
          <div className="basis-[50%] min-h-0 flex flex-col border-b border-[#e6dcc8]">
            <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-3.5">
            {isScheduled && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 space-y-2.5">
                <p className="font-label text-[11px] font-bold text-purple-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>schedule</span>
                  Thông tin đặt trước
                </p>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  min={new Date().toISOString().slice(0, 16)}
                  className="input input-bordered w-full min-h-[44px] text-sm bg-white focus:outline-[#0f2e24]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tên khách"
                    className="input input-bordered w-full min-h-[44px] text-sm bg-white focus:outline-[#0f2e24]"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Số ĐT"
                    className="input input-bordered w-full min-h-[44px] text-sm bg-white focus:outline-[#0f2e24]"
                  />
                </div>
              </div>
            )}

            {/* Noodles 3-col Grid */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="font-label text-[11px] uppercase tracking-widest font-bold text-[#0f2e24]">
                  Chọn sợi (ghép được)
                </p>
                <span className="text-xs font-semibold text-[#b91c1c] truncate max-w-[180px]">
                  {selectedNoodles.length > 0 ? selectedNoodles.join(" + ") : "Chưa chọn"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {ALL_NOODLE_TYPES.map((nt) => {
                  const active = selectedNoodles.includes(nt);
                  return (
                    <button
                      key={nt}
                      type="button"
                      onClick={() => toggleNoodle(nt)}
                      className={`min-h-[54px] px-2 py-2 rounded-xl border text-center transition-all active:scale-[0.98] ${
                        active
                          ? "bg-[#0f2e24] text-[#f2c56b] border-[#0f2e24] font-bold"
                          : "bg-[#fffbf4] border-[#e6dcc8] text-[#1a1816] hover:border-[#0f2e24]/50 font-semibold"
                      }`}
                    >
                      <p className="text-xs xl:text-sm leading-tight">{nt}</p>
                      <p className={`text-[11px] tabular-nums mt-0.5 ${active ? "text-[#f2c56b]/90" : "text-[#5c554c]"}`}>
                        {noodlePrice(nt).toLocaleString()}đ
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Toppings */}
            <div className="space-y-3">
              <p className="font-label text-[11px] uppercase tracking-widest font-bold text-[#0f2e24]">
                Chọn topping
              </p>
              {TOPPINGS_BY_CATEGORY.map(({ category, items }) => (
                <div key={category}>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#5c554c] mb-1.5">
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((t) => {
                      const active = selectedToppingIds.includes(t.id);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => toggleTopping(t.id)}
                          className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition-all active:scale-[0.98] ${
                            active
                              ? "bg-[#b91c1c] text-white border-[#b91c1c]"
                              : "bg-[#fffbf4] border-[#e6dcc8] text-[#1a1816] hover:border-[#0f2e24]"
                          }`}
                        >
                          {t.name}
                          {toppingPrice(t.id) > 0 && (
                            <span className="opacity-80 tabular-nums">
                              {" "}+{toppingPrice(t.id).toLocaleString()}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            </div>

            {/* Pinned Note + Add Bowl Bar */}
            <div className="shrink-0 px-4 py-2.5 bg-white border-t border-[#e6dcc8] space-y-2">
              {selectedNoodles.length > 0 && (
                <div className="flex items-center justify-between text-xs bg-[#f5efe2] border border-[#e6dcc8] rounded-lg px-3 py-1.5">
                  <span className="text-[#5c554c]">
                    Sợi: {previewBase.toLocaleString()}đ · Topping: +{(previewTotal - previewBase).toLocaleString()}đ
                  </span>
                  <span className="font-bold text-[#b91c1c] tabular-nums">
                    {previewTotal.toLocaleString()}đ
                  </span>
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ghi chú (Khô, ít giá...)"
                  className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl bg-[#fffbf4] border border-[#e6dcc8] text-sm font-medium text-[#1a1816] focus:outline-none focus:border-[#0f2e24]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedNoodles([]);
                    setSelectedToppingIds([]);
                    setNote("");
                  }}
                  disabled={
                    selectedNoodles.length === 0 &&
                    selectedToppingIds.length === 0 &&
                    note.trim() === ""
                  }
                  title="Bỏ chọn tất cả"
                  className="min-h-[44px] px-3 rounded-xl border border-[#e6dcc8] bg-white hover:bg-red-50 hover:border-[#b91c1c]/30 hover:text-[#b91c1c] text-[#0f2e24] font-extrabold text-sm inline-flex items-center gap-1 shrink-0 active:scale-[0.98] disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[18px]">remove</span>
                </button>
                <button
                  type="button"
                  onClick={addDish}
                  disabled={selectedNoodles.length === 0}
                  className="min-h-[44px] px-3 rounded-xl bg-[#f2c56b] hover:bg-[#d8a645] text-[#0f2e24] font-extrabold text-sm inline-flex items-center gap-1 shrink-0 active:scale-[0.98] disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Cụm danh sách món đã chọn (flex-1, scrollable độc lập) */}
          <div className="flex-1 min-h-0 flex flex-col bg-[#fffbf4]/60 border-b border-[#e6dcc8]">
            <div className="shrink-0 px-4 py-2.5 border-b border-[#e6dcc8] bg-[#fffbf4] flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f2e24]">
                Giỏ món bàn này ({cart.length} tô)
              </span>
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPendingDelete({ type: "all" })}
                  className="text-xs font-semibold text-[#b91c1c] hover:underline"
                >
                  Xóa hết
                </button>
              )}
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-2">
              {cart.length === 0 ? (
                <p className="text-center text-xs text-[#5c554c] py-6 bg-white rounded-xl border border-dashed border-[#e6dcc8]">
                  Chưa có tô nào. Chạm sợi &amp; topping ở trên rồi bấm <strong>Thêm tô</strong>.
                </p>
              ) : (
                cart.map((dish) => (
                  <div
                    key={dish._localId}
                    className="p-2.5 rounded-xl bg-white border border-[#e6dcc8] space-y-1.5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-sm text-[#1a1816] leading-snug">
                        {dish.noodleTypes.join(" + ")}
                      </p>
                      <button
                        type="button"
                        onClick={() => setPendingDelete({ type: "one", dish })}
                        className="w-7 h-7 -mt-0.5 -mr-0.5 rounded-lg hover:bg-red-50 text-[#5c554c] hover:text-[#b91c1c] flex items-center justify-center shrink-0 transition-colors"
                        aria-label="Xóa tô"
                      >
                        <span className="material-symbols-outlined text-[17px]">delete</span>
                      </button>
                    </div>

                    {dish.toppings.length > 0 && (
                      <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-xs leading-tight text-[#5c554c]">
                        {dish.toppings.map((id) => (
                          <p key={id} className="truncate">+ {TOPPING_MAP.get(id)?.name ?? id}</p>
                        ))}
                      </div>
                    )}

                    {dish.customerNote && (
                      <p className="text-xs text-[#b91c1c] font-medium leading-tight">
                        &ldquo;{dish.customerNote}&rdquo;
                      </p>
                    )}

                    <div className="flex justify-end pt-1 border-t border-[#e6dcc8]/70">
                      <span className="font-bold text-sm text-[#b91c1c] tabular-nums">
                        {dish.totalDishPrice.toLocaleString()}đ
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 3. Footer submit (fit content) */}
          <div className="shrink-0 bg-[#f5efe2] px-4 py-2 flex flex-col gap-1">
            {holidayFee.enabled && cart.length > 0 && (
              <div className="flex justify-between text-[11px] text-[#5c554c] leading-none">
                <span>
                  Phí lễ/tết{holidayFee.feeType === "percent" ? ` (${holidayFee.amount}%)` : ""}
                </span>
                <span className="tabular-nums">+{cartHolidayFeeAmount.toLocaleString()}đ</span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#5c554c]">
                Tổng tạm tính ({cart.length} món)
              </span>
              <span className="text-xl font-extrabold text-[#b91c1c] tabular-nums">
                {cartTotal.toLocaleString()}đ
              </span>
            </div>
            <button
              type="button"
              onClick={confirmOrder}
              disabled={submitting || cart.length === 0}
              className={`w-full h-10 rounded-lg font-bold text-sm flex items-center justify-center active:scale-[0.99] transition-all disabled:opacity-45 ${
                isScheduled
                  ? "bg-purple-700 hover:bg-purple-800 text-white"
                  : "bg-[#0f2e24] hover:bg-[#174335] text-[#f2c56b]"
              }`}
            >
              {submitting ? (
                <span className="loading loading-spinner loading-xs" />
              ) : isScheduled ? (
                "Lưu Đặt Trước"
              ) : (
                "Gửi đơn xuống bếp"
              )}
            </button>
          </div>
        </div>
        {confirmDeleteModal}
      </div>
    );
  }

  return (
    <div ref={drawerRef} className={`fixed bottom-0 left-0 w-full bg-surface-container-lowest rounded-t-[2.5rem] shadow-[0_-20px_60px_rgba(0,0,0,0.15)] max-h-max overflow-y-auto  flex flex-col z-[60] transition-all duration-500 ${isOpen ? "top-[5vh]" : "top-[100vh]"}`}>

        {/* Handle & Header */}
        <div className="sticky top-0 bg-surface-container-lowest z-10 px-6 pt-5 pb-3">
          <div className="w-10 h-1 bg-surface-dim rounded-full mx-auto mb-4" />
          <div className="flex justify-between items-start">
            <div>
              <p className="font-label text-[10px] uppercase tracking-widest text-secondary font-medium">
                Gọi món
              </p>
              <h2 className="font-headline text-xl text-primary">Tạo Đơn</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsScheduled((v) => !v)}
                className={`btn btn-sm gap-1 rounded-full px-3 ${isScheduled ? "bg-purple-100 text-purple-700 border border-purple-300 hover:bg-purple-200" : "btn-ghost text-on-surface-variant"}`}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 15, fontVariationSettings: isScheduled ? "'FILL' 1" : "'FILL' 0" }}>schedule</span>
                <span className="text-xs font-medium">Đặt trước</span>
              </button>
              <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">
                <span className="material-symbols-outlined text-on-surface-variant">close</span>
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 space-y-6">

          {/* ── Số bàn ── */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-on-surface-variant">
              Số bàn
            </legend>
            <input
              type="text"
              value={tableNum}
              onChange={(e) => setTableNum(e.target.value)}
              className="input input-bordered w-full focus:outline-primary font-mono text-base"
            />
            <p className="fieldset-label">Để trống nếu mang về</p>
          </fieldset>

          {/* ── Đặt trước ── */}
          {isScheduled && (
            <div className="bg-purple-50/60 border border-purple-200/80 rounded-2xl p-4 space-y-3">
              <p className="font-label text-xs font-semibold text-purple-700 uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>schedule</span>
                Thông tin đặt trước
              </p>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-on-surface-variant">Thời gian hẹn</legend>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  min={new Date().toISOString().slice(0, 16)}
                  className="input input-bordered w-full focus:outline-primary text-base"
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-on-surface-variant">Tên khách hàng</legend>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="VD: Nguyễn Văn A"
                  className="input input-bordered w-full focus:outline-primary text-base"
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-on-surface-variant">Số điện thoại</legend>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="VD: 0912 345 678"
                  className="input input-bordered w-full focus:outline-primary text-base"
                />
              </fieldset>
            </div>
          )}

          {/* ── Loại sợi ── */}
          <div>
            <p className="font-label text-xs uppercase tracking-widest font-semibold mb-4 text-on-surface-variant flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
              Chọn Loại Sợi{" "}
              <span className="text-[9px] opacity-60">(nhiều loại = tô hỗn hợp)</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ALL_NOODLE_TYPES.map((nt) => (
                <button
                  key={nt}
                  type="button"
                  onClick={() => toggleNoodle(nt)}
                  className={`btn btn-outline h-auto py-2.5 flex-col items-start gap-0.5 rounded-xl border-2 transition-all ${
                    selectedNoodles.includes(nt)
                      ? "border-secondary bg-secondary-fixed text-on-surface hover:bg-secondary-fixed hover:border-secondary"
                      : "border-transparent bg-surface-container-low hover:bg-surface-container-high hover:border-transparent text-on-surface"
                  }`}
                >
                  <span className="font-semibold text-sm">{nt}</span>
                  <span className="text-[10px] opacity-60 font-normal">
                    {noodlePrice(nt).toLocaleString()}đ
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Topping theo danh mục ── */}
          {TOPPINGS_BY_CATEGORY.map(({ category, items }) => (
            <div key={category}>
              <p className="font-label text-xs uppercase tracking-widest font-semibold mb-3 text-on-surface-variant flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTopping(t.id)}
                    className={`btn btn-sm btn-outline rounded-full gap-1 border-2 transition-all ${
                      selectedToppingIds.includes(t.id)
                        ? "btn-secondary border-green-600 font-bold text-base"
                        : "border-outline-variant text-on-surface hover:border-secondary/50 bg-transparent hover:bg-transparent"
                    }`}
                  >
                    {t.name}
                    {toppingPrice(t.id) > 0 && (
                      <span className="opacity-60">
                        +{toppingPrice(t.id).toLocaleString()}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* ── Ghi chú khách hàng ── */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-on-surface-variant">
              Ghi chú khách hàng
            </legend>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: ít bánh, không giá, thêm nước lèo…"
              className="textarea textarea-bordered w-full focus:outline-primary resize-none text-base"
            />
          </fieldset>

          {/* ── Xem trước giá ── */}
          {selectedNoodles.length > 0 && (
            <div className="flex items-center justify-between bg-surface-container-low rounded-xl p-4">
              <div>
                <p className="text-on-surface-variant text-xs">
                  Sợi: {previewBase.toLocaleString()}đ
                </p>
                <p className="text-on-surface-variant text-xs">
                  Topping: +{(previewTotal - previewBase).toLocaleString()}đ
                </p>
              </div>
              <span className="font-headline font-bold text-secondary text-xl">
                {previewTotal.toLocaleString()}đ
              </span>
            </div>
          )}

          {/* ── Nút Xóa / Thêm tô ── */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedNoodles([]);
                setSelectedToppingIds([]);
                setNote("");
              }}
              className="btn btn-ghost flex-1 text-primary border border-outline-variant"
            >
              Xóa
            </button>
            <button
              type="button"
              onClick={addDish}
              disabled={selectedNoodles.length === 0}
              className="btn flex-1 lacquer-gradient text-on-primary border-0 hover:opacity-90 disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              Thêm tô
            </button>
          </div>

          {/* ── Đơn hiện tại ── */}
          {cart.length > 0 && (
              <div className="bg-surface-container-low rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-base text-primary font-bold">Đơn hiện tại</h3>
                <div className="badge badge-secondary font-bold uppercase tracking-wide">
                  {cart.length} tô
                </div>
              </div>

              {cart.map((dish) => (
                <div
                  key={dish._localId}
                  className="flex items-start justify-between border-t border-surface-container pt-3 gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-on-surface text-sm">
                      {dish.noodleTypes.join(" + ")}
                    </p>
                    {dish.toppings.length > 0 && (
                      <p className="text-on-surface-variant text-xs mt-0.5 truncate">
                        +{" "}
                        {dish.toppings
                          .map((id) => TOPPING_MAP.get(id)?.name ?? id)
                          .join(", ")}
                      </p>
                    )}
                    {dish.customerNote && (
                      <p className="text-primary/70 italic text-xs mt-0.5">
                        <span className="not-italic font-semibold text-on-surface-variant not-italic">Ghi chú: </span>
                        &ldquo;{dish.customerNote}&rdquo;
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-headline font-bold text-on-surface text-sm">
                      {dish.totalDishPrice.toLocaleString()}đ
                    </span>
                    <button
                      type="button"
                      onClick={() => setPendingDelete({ type: "one", dish })}
                      className="btn btn-xs btn-ghost btn-circle text-error/60 hover:text-error hover:bg-error/10"
                      aria-label="Xóa tô"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </div>
              ))}

              <div className="divider my-0" />

              {holidayFee.enabled && (
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined" style={{ fontSize: 13, fontVariationSettings: "'FILL' 1" }}>celebration</span>
                    Phí lễ/tết{holidayFee.feeType === "percent" ? ` (${holidayFee.amount}%)` : ""}
                  </span>
                  <span>+{cartHolidayFeeAmount.toLocaleString()}đ</span>
                </div>
              )}

              <div className="flex justify-between font-headline font-bold text-primary text-base">
                <span>Tổng cộng</span>
                <span>{cartTotal.toLocaleString()}đ</span>
              </div>

              <button
                type="button"
                onClick={confirmOrder}
                disabled={submitting}
                className={`btn btn-block border-0 hover:opacity-90 disabled:opacity-60 ${isScheduled ? "bg-purple-600 text-white hover:bg-purple-700" : "lacquer-gradient text-on-primary"}`}
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">{isScheduled ? "bookmark_added" : "send"}</span>
                    {isScheduled ? "Lưu Đặt Trước" : "Gửi vào bếp"}
                  </>
                )}
              </button>
            </div>
          )}
        </div>
        {confirmDeleteModal}
    </div>
  );
}
