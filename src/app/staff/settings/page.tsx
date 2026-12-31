"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { NoodleType, ToppingCategory, MENU_TOPPINGS } from "@/lib/types";
import type { ISettings } from "@/lib/types";

const NOODLE_LABELS: Record<NoodleType, string> = {
  [NoodleType.HuTieu]: "Hủ tiếu",
  [NoodleType.BanhCanh]: "Bánh canh",
  [NoodleType.MiGoi]: "Mì gói",
  [NoodleType.MiBot]: "Mì bột",
  [NoodleType.MiTuoi]: "Mì tươi",
  [NoodleType.Nui]: "Nui",
};

const CATEGORY_LABELS: Record<ToppingCategory, string> = {
  [ToppingCategory.Chicken]: "Gà",
  [ToppingCategory.Pork]: "Heo",
  [ToppingCategory.Seafood]: "Hải sản",
  [ToppingCategory.Side]: "Món kèm",
  [ToppingCategory.Special]: "Đặc biệt",
};

function PriceInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [raw, setRaw] = useState(String(value));

  // Sync display when external value changes (e.g. on load)
  useEffect(() => {
    setRaw(String(value));
  }, [value]);

  return (
    <div className="flex flex-col gap-1">
    <div className="flex items-center gap-1 shrink-0">
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        className="input input-sm input-bordered w-28 text-right font-mono text-base"
        value={raw}
        onChange={(e) => {
          const digits = e.target.value.replace(/[^0-9]/g, "");
          setRaw(digits);
          const n = parseInt(digits, 10);
          onChange(isNaN(n) ? 0 : n);
        }}
        onBlur={() => setRaw(String(value))}
      />
    </div>
    <span className="text-xs text-right">{value.toLocaleString()}đ</span>
    </div>
  );
}

function SectionHeader({
  icon,
  label,
  iconColor = "text-primary",
}: {
  icon: string;
  label: string;
  iconColor?: string;
}) {
  return (
    <div className="px-4 py-3 border-b border-surface-container flex items-center gap-2">
      <span
        className={`material-symbols-outlined ${iconColor}`}
        style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}
      >
        {icon}
      </span>
      <h2 className="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">
        {label}
      </h2>
    </div>
  );
}

export default function StaffSettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState<"general" | "noodles" | "toppings" | "account">("general");

  const [noodlePrices, setNoodlePrices] = useState<Record<string, number>>({});
  const [toppingPrices, setToppingPrices] = useState<Record<string, number>>({});
  const [holidayFee, setHolidayFee] = useState<{ enabled: boolean; feeType: "absolute" | "percent"; amount: number }>({ enabled: false, feeType: "absolute", amount: 5000 });
  const [dailyTarget, setDailyTarget] = useState(15_000_000);
  const [monthlyTarget, setMonthlyTarget] = useState(400_000_000);
  const [applyForcePaid, setApplyForcePaid] = useState(false);

  // Track the last-saved snapshot
  const savedSnapshot = useRef({ noodlePrices: {}, toppingPrices: {}, holidayFee: { enabled: false, feeType: "absolute" as const, amount: 5000 }, dailyTarget: 15_000_000, monthlyTarget: 400_000_000, applyForcePaid: false } as {
    noodlePrices: Record<string, number>;
    toppingPrices: Record<string, number>;
    holidayFee: { enabled: boolean; feeType: "absolute" | "percent"; amount: number };
    dailyTarget: number;
    monthlyTarget: number;
    applyForcePaid: boolean;
  });

  const isDirty =
    JSON.stringify(noodlePrices) !== JSON.stringify(savedSnapshot.current.noodlePrices) ||
    JSON.stringify(toppingPrices) !== JSON.stringify(savedSnapshot.current.toppingPrices) ||
    holidayFee.enabled !== savedSnapshot.current.holidayFee.enabled ||
    holidayFee.feeType !== savedSnapshot.current.holidayFee.feeType ||
    holidayFee.amount !== savedSnapshot.current.holidayFee.amount ||
    dailyTarget !== savedSnapshot.current.dailyTarget ||
    monthlyTarget !== savedSnapshot.current.monthlyTarget ||
    applyForcePaid !== savedSnapshot.current.applyForcePaid;

  const loadSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings");
      if (res.ok) {
        const data: ISettings = await res.json();
        const np = (data.noodlePrices ?? {}) as Record<string, number>;
        const tp = data.toppingPrices ?? {};
        const hf = data.holidayServiceFee ?? { enabled: false, feeType: "absolute" as const, amount: 5000 };
        const dt = data.dailyTarget ?? 15_000_000;
        const mt = data.monthlyTarget ?? 400_000_000;
        const afp = data.applyForcePaid ?? false;
        setNoodlePrices(np);
        setToppingPrices(tp);
        setHolidayFee(hf);
        setDailyTarget(dt);
        setMonthlyTarget(mt);
        setApplyForcePaid(afp);
        savedSnapshot.current = { noodlePrices: np, toppingPrices: tp, holidayFee: hf, dailyTarget: dt, monthlyTarget: mt, applyForcePaid: afp };
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  async function handleSave() {
    setSaving(true);
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          noodlePrices,
          toppingPrices,
          holidayServiceFee: holidayFee,
          dailyTarget,
          monthlyTarget,
          applyForcePaid,
        }),
      });
      // Update snapshot so isDirty resets to false
      savedSnapshot.current = { noodlePrices, toppingPrices, holidayFee, dailyTarget, monthlyTarget, applyForcePaid };
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fffbf4] flex items-center justify-center">
        <span className="loading loading-spinner loading-md text-[#0f2e24]" />
      </div>
    );
  }

  const SECTIONS: Array<{ key: "general" | "noodles" | "toppings" | "account"; label: string; icon: string }> = [
    { key: "general", label: "Tổng quan & Phụ thu", icon: "tune" },
    { key: "noodles", label: "Giá các loại sợi", icon: "ramen_dining" },
    { key: "toppings", label: "Giá topping", icon: "restaurant" },
    { key: "account", label: "Tài khoản", icon: "manage_accounts" },
  ];

  const renderSaveButton = (fullWidth = false) => (
    <button
      onClick={handleSave}
      disabled={saving || !isDirty}
      className={`${fullWidth ? "w-full min-h-[48px] justify-center" : "min-h-[40px] px-4 py-2"} flex items-center gap-1.5 rounded-xl font-label font-bold text-xs uppercase tracking-wider transition-all active:scale-95 ${
        saved
          ? "bg-emerald-600 text-white"
          : isDirty
          ? "bg-[#b91c1c] hover:bg-[#991b1b] text-white"
          : "bg-[#e6dcc8] text-[#5c554c] cursor-not-allowed opacity-60"
      }`}
    >
      {saving ? (
        <span className="loading loading-spinner loading-xs" />
      ) : saved ? (
        <>
          <span className="material-symbols-outlined" style={{ fontSize: 16, fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
          Đã lưu
        </>
      ) : (
        <>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
            save
          </span>
          {fullWidth ? "Lưu thay đổi" : "Lưu"}
        </>
      )}
    </button>
  );

  const generalBlocks = (
    <div className="space-y-4">
      {/* ── Revenue targets ── */}
      <section className="bg-white border border-[#e6dcc8] rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="flag" label="Mục tiêu doanh thu" iconColor="text-[#0f2e24]" />
        <div className="px-5 py-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#1a1816]">Mục tiêu ngày</p>
              <p className="text-xs text-[#5c554c] mt-0.5">Doanh thu mỗi ngày</p>
            </div>
            <PriceInput value={dailyTarget} onChange={setDailyTarget} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#1a1816]">Mục tiêu tháng</p>
              <p className="text-xs text-[#5c554c] mt-0.5">Doanh thu mỗi tháng</p>
            </div>
            <PriceInput value={monthlyTarget} onChange={setMonthlyTarget} />
          </div>
        </div>
      </section>

      {/* ── Holiday service fee ── */}
      <section className="bg-white border border-[#e6dcc8] rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="celebration" label="Phí phục vụ lễ/tết" iconColor="text-[#b91c1c]" />
        <div className="px-5 py-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#1a1816]">Kích hoạt phí lễ/tết</p>
              <p className="text-xs text-[#5c554c] mt-0.5">Cộng thêm vào mỗi đơn hàng</p>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-success toggle-sm"
              checked={holidayFee.enabled}
              onChange={(e) => setHolidayFee((f) => ({ ...f, enabled: e.target.checked }))}
            />
          </div>

          <div className={`space-y-3 transition-opacity ${holidayFee.enabled ? "opacity-100" : "opacity-40 pointer-events-none"}`}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#1a1816]">Loại phí</p>
                <p className="text-xs text-[#5c554c] mt-0.5">Cố định hoặc theo %</p>
              </div>
              <div className="flex rounded-xl overflow-hidden border border-[#e6dcc8] text-xs font-bold shrink-0">
                <button
                  type="button"
                  onClick={() => setHolidayFee((f) => ({ ...f, feeType: "absolute", amount: f.feeType === "percent" ? 5000 : f.amount }))}
                  className={`min-h-[38px] px-3.5 py-1.5 transition-colors ${holidayFee.feeType === "absolute" ? "bg-[#0f2e24] text-[#f2c56b]" : "bg-[#fffbf4] text-[#5c554c]"}`}
                >
                  VNĐ
                </button>
                <button
                  type="button"
                  onClick={() => setHolidayFee((f) => ({ ...f, feeType: "percent", amount: f.feeType === "absolute" ? 10 : f.amount }))}
                  className={`min-h-[38px] px-3.5 py-1.5 transition-colors ${holidayFee.feeType === "percent" ? "bg-[#0f2e24] text-[#f2c56b]" : "bg-[#fffbf4] text-[#5c554c]"}`}
                >
                  %
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#1a1816]">Mức phí mỗi đơn</p>
                <p className="text-xs text-[#5c554c] mt-0.5">
                  {holidayFee.feeType === "percent" ? "Phần trăm trên tổng đơn (0–100)" : "Số tiền cố định (VNĐ)"}
                </p>
              </div>
              {holidayFee.feeType === "percent" ? (
                <div className="flex items-center gap-1 shrink-0">
                  <input
                    type="text"
                    inputMode="decimal"
                    pattern="[0-9]*\.?[0-9]*"
                    className="input input-sm input-bordered w-20 text-right font-mono text-base"
                    value={holidayFee.amount === 0 ? "" : String(holidayFee.amount)}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/[^0-9.]/g, "");
                      const n = parseFloat(raw);
                      setHolidayFee((f) => ({ ...f, amount: isNaN(n) ? 0 : Math.min(100, Math.max(0, n)) }));
                    }}
                  />
                  <span className="text-sm text-[#5c554c]">%</span>
                </div>
              ) : (
                <PriceInput
                  value={holidayFee.amount}
                  onChange={(v) => setHolidayFee((f) => ({ ...f, amount: v }))}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Special config */}
      <section className="bg-white border border-[#e6dcc8] rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="payments" label="Thiết lập đặc biệt" iconColor="text-[#0f2e24]" />
        <div className="px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#1a1816]">Kích hoạt thiết lập thu tiền</p>
              <p className="text-xs text-[#5c554c] mt-0.5">Nhân viên có thể áp dụng thu tiền nhanh cho mỗi đơn hàng</p>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-success toggle-sm"
              checked={applyForcePaid}
              onChange={(e) => setApplyForcePaid(e.target.checked)}
            />
          </div>
        </div>
      </section>
    </div>
  );

  const noodlesBlock = (
    <section className="bg-white border border-[#e6dcc8] rounded-2xl overflow-hidden shadow-sm">
      <SectionHeader icon="ramen_dining" label="Giá món chính (các loại sợi)" iconColor="text-[#0f2e24]" />
      <div className="p-5 space-y-4">
        <p className="text-xs text-[#5c554c] italic">
          Giá cơ bản mỗi loại sợi. Ghép nhiều sợi tính theo loại sợi đầu tiên.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(NoodleType).map((nt) => (
            <div key={nt} className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#fffbf4] border border-[#e6dcc8]">
              <p className="text-sm font-bold text-[#0f2e24]">{NOODLE_LABELS[nt]}</p>
              <PriceInput
                value={noodlePrices[nt] ?? 0}
                onChange={(v) => setNoodlePrices((p) => ({ ...p, [nt]: v }))}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const toppingsBlock = (
    <div className="space-y-4">
      {Object.values(ToppingCategory).map((cat) => {
        const toppings = MENU_TOPPINGS.filter((t) => t.category === cat);
        return (
          <section
            key={cat}
            className="bg-white border border-[#e6dcc8] rounded-2xl overflow-hidden shadow-sm"
          >
            <SectionHeader icon="add_circle" label={`Topping – ${CATEGORY_LABELS[cat]}`} iconColor="text-[#b91c1c]" />
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {toppings.map((t) => (
                <div key={t.id} className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#fffbf4] border border-[#e6dcc8]">
                  <p className="text-sm font-semibold text-[#1a1816]">{t.name}</p>
                  <PriceInput
                    value={toppingPrices[t.id] ?? 0}
                    onChange={(v) =>
                      setToppingPrices((p) => ({ ...p, [t.id]: v }))
                    }
                  />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );

  const accountBlock = (
    <div className="space-y-4">
      <section className="bg-white border border-[#e6dcc8] rounded-2xl overflow-hidden shadow-sm">
        <SectionHeader icon="manage_accounts" label="Tài khoản" iconColor="text-[#0f2e24]" />
        <div className="px-5 py-5 space-y-1">
          <p className="font-headline text-lg text-[#0f2e24] font-bold">Quản lý</p>
          <p className="text-sm text-[#5c554c]">Đặc quyền Chủ quán · chị Mai</p>
          <p className="text-sm text-[#5c554c] pt-1">Trạm Bến Tre #1</p>
        </div>
      </section>

      <button
        onClick={handleLogout}
        className="w-full min-h-[48px] py-3 rounded-xl border-2 border-[#b91c1c]/30 text-[#b91c1c] font-body font-bold hover:bg-red-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined text-[18px]">logout</span>
        Đăng xuất
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fffbf4]">
      {/* ── Mobile View (< md): Sticky header + stacked sections ── */}
      <div className="md:hidden pb-32">
        <div className="sticky top-0 z-40 bg-[#0f2e24] text-[#fffbf4] safe-top">
          <div className="h-14 flex items-center justify-between px-4">
            <h1 className="font-headline text-xl text-[#f2c56b] font-bold">
              Cài đặt
            </h1>
            {renderSaveButton(false)}
          </div>
        </div>
        <div className="px-4 space-y-4 pt-4">
          {generalBlocks}
          {noodlesBlock}
          {toppingsBlock}
          {accountBlock}
        </div>
      </div>

      {/* ── Tablet / Desktop View (md+): Master-Detail Layout ── */}
      <div className="hidden md:grid md:grid-cols-12 min-h-screen">
        {/* Left Master Column */}
        <aside className="md:col-span-4 lg:col-span-3 bg-[#f5efe2] border-r border-[#e6dcc8] p-5 flex flex-col gap-2 sticky top-0 h-dvh">
          <h1 className="font-headline text-2xl font-bold text-[#0f2e24] mb-3 px-1">
            Cài đặt quán
          </h1>
          {SECTIONS.map(({ key, label, icon }) => {
            const active = activeSection === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveSection(key)}
                className={`min-h-[48px] w-full px-4 rounded-xl flex items-center gap-3 text-left text-sm transition-colors ${
                  active
                    ? "bg-[#0f2e24] text-[#f2c56b] font-bold"
                    : "text-[#5c554c] hover:bg-white font-semibold"
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {icon}
                </span>
                <span>{label}</span>
              </button>
            );
          })}

          <div className="mt-auto pt-6 space-y-2.5">
            {renderSaveButton(true)}
            <button
              onClick={handleLogout}
              className="w-full min-h-[44px] rounded-xl border border-[#b91c1c]/30 text-[#b91c1c] font-semibold text-sm hover:bg-red-50 flex items-center justify-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Đăng xuất
            </button>
          </div>
        </aside>

        {/* Right Detail Editor */}
        <main className="md:col-span-8 lg:col-span-9 p-6 lg:p-8 bg-[#fffbf4] overflow-y-auto">
          <div className="max-w-3xl space-y-5">
            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0f2e24]">
                {SECTIONS.find((s) => s.key === activeSection)?.label}
              </h2>
              <p className="text-sm text-[#5c554c] mt-0.5">
                {activeSection === "general" && "Thiết lập mục tiêu doanh thu, phụ thu dịp lễ và chế độ thu tiền nhanh."}
                {activeSection === "noodles" && "Chỉnh sửa giá cơ bản cho từng loại sợi."}
                {activeSection === "toppings" && "Chỉnh sửa giá nhân ăn kèm theo từng nhóm."}
                {activeSection === "account" && "Thông tin quản trị và đăng xuất khỏi thiết bị."}
              </p>
            </div>

            {activeSection === "general" && generalBlocks}
            {activeSection === "noodles" && noodlesBlock}
            {activeSection === "toppings" && toppingsBlock}
            {activeSection === "account" && accountBlock}
          </div>
        </main>
      </div>
    </div>
  );
}
