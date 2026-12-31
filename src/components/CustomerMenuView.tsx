"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import ChineseReveal from "@/components/ChineseReveal";
import { useLanguage } from "@/components/LanguageProvider";
import {
  NoodleType,
  ToppingCategory,
  MENU_TOPPINGS,
  NOODLE_PRICES,
} from "@/lib/types";
import type { PublicMenuResponse } from "@/app/api/menu/route";

type FilterTab = "all" | "dishes" | "noodles" | "toppings";

function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}đ`;
}

function ServeStyleBadges({
  styles,
  labels,
}: {
  styles: Array<"dry" | "soup">;
  labels: { dry: string; soup: string };
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-brass/25">
      {styles.includes("dry") && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-readable font-bold uppercase tracking-[0.08em] leading-none bg-brass/20 text-brass border border-brass/70">
          <span
            className="material-symbols-outlined text-base leading-none"
            aria-hidden="true"
          >
            local_dining
          </span>
          <span>{labels.dry}</span>
        </span>
      )}
      {styles.includes("soup") && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-readable font-bold uppercase tracking-[0.08em] leading-none bg-jade-light/85 text-[#9ee8c4] border border-[#6bd4a2]/60">
          <span
            className="material-symbols-outlined text-base leading-none"
            aria-hidden="true"
          >
            soup_kitchen
          </span>
          <span>{labels.soup}</span>
        </span>
      )}
    </div>
  );
}

// Read-only digital menu for customers (VI / EN / ZH)
export default function CustomerMenuView() {
  const { t } = useLanguage();
  const [menu, setMenu] = useState<PublicMenuResponse>({
    noodlePrices: NOODLE_PRICES,
    toppings: MENU_TOPPINGS.filter((item) => item.isAvailable),
    holidayServiceFee: { enabled: false, feeType: "absolute", amount: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  useEffect(() => {
    let active = true;
    fetch("/api/menu")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PublicMenuResponse | null) => {
        if (active && data) setMenu(data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toppingsByCategory = useMemo(
    () =>
      Object.values(ToppingCategory)
        .map((category) => ({
          category,
          items: menu.toppings.filter((item) => item.category === category),
        }))
        .filter((g) => g.items.length > 0),
    [menu.toppings],
  );

  const showDishes = activeTab === "all" || activeTab === "dishes";
  const showNoodles = activeTab === "all" || activeTab === "noodles";
  const showToppings = activeTab === "all" || activeTab === "toppings";

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-8 font-readable">
        {/* ── Table Notice Banner ── */}
        <section className="bg-gradient-to-r from-vermilion-dark to-vermilion border border-brass/70 px-5 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-[0_12px_28px_rgba(116,14,14,0.35)]">
          <div className="flex items-center gap-3.5">
            <div>
              <h1 className="font-heritage text-2xl sm:text-3xl text-ivory font-bold leading-tight">
                {t.menu.title}
              </h1>
              <p className="text-sm sm:text-base text-ivory/95 mt-0.5 leading-relaxed">
                {t.menu.subtitle}
              </p>
            </div>
          </div>
          <span className="text-sm font-readable font-semibold text-ivory whitespace-nowrap flex items-center gap-2 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {t.menu.openStatus}
          </span>
        </section>

        {/* ── Holiday Service Fee Notice (if enabled) ── */}
        {menu.holidayServiceFee.enabled && (
          <div className="bg-obsidian-panel border border-brass/45 px-4 py-3.5 text-sm sm:text-base text-brass flex items-center gap-2.5">
            <span className="material-symbols-outlined text-xl">celebration</span>
            <span>
              {t.menu.holidayFeeLabel}{" "}
              <strong>
                {menu.holidayServiceFee.feeType === "percent"
                  ? `${menu.holidayServiceFee.amount}%`
                  : formatVnd(menu.holidayServiceFee.amount)}
              </strong>{" "}
              {t.menu.holidayFeeSuffix}
            </span>
          </div>
        )}

        {/* ── Sticky Filter Bar ── */}
        <div className="sticky top-[76px] z-30">
          <div className="bg-jade/95 backdrop-blur-md border border-brass/45 p-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
            {[
              { id: "all" as const, label: t.menu.tabs.all, icon: "apps" },
              { id: "dishes" as const, label: t.menu.tabs.dishes, icon: "restaurant" },
              { id: "noodles" as const, label: t.menu.tabs.noodles, icon: "ramen_dining" },
              { id: "toppings" as const, label: t.menu.tabs.toppings, icon: "add_circle" },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 text-sm sm:text-base font-readable whitespace-nowrap leading-none transition-all shrink-0 ${
                    active
                      ? "bg-brass text-obsidian font-bold shadow-sm"
                      : "text-ivory hover:bg-white/10 hover:text-brass font-medium"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-lg leading-none"
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
            {loading && (
              <span className="ml-auto mr-2 loading loading-spinner loading-xs text-brass shrink-0" />
            )}
          </div>
        </div>

        {/* ── Section 1: Món Ăn Của Quán ── */}
        {showDishes && (
          <ChineseReveal variant="unroll">
            <section className="space-y-5">
              <h2 className="font-heritage text-2xl sm:text-3xl text-ivory font-bold">
                {t.menu.dishesTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {t.menu.signatureDishes.map((dish) => (
                  <article
                    key={dish.image + dish.title}
                    className="brass-frame bg-obsidian-panel flex flex-col overflow-hidden hover:border-brass/60 transition-colors"
                  >
                    <div className="relative aspect-[4/3] w-full bg-obsidian overflow-hidden shrink-0">
                      <Image
                        src={dish.image}
                        alt={dish.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`object-cover ${dish.cropPaperEdge ? "scale-[1.18]" : ""}`}
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2.5">
                        <h3 className="font-heritage text-xl sm:text-2xl text-ivory font-bold">
                          {dish.title}
                        </h3>
                        <p className="text-base text-ivory-muted leading-relaxed">
                          {dish.desc}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          {dish.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-xs sm:text-sm font-readable font-medium text-ivory bg-jade/65 border border-brass/35"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ServeStyleBadges
                        styles={dish.serveStyles}
                        labels={t.menu.serveLabels}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </ChineseReveal>
        )}

        {/* ── Section 2: Các Loại Sợi (no price, no badges) ── */}
        {showNoodles && (
          <ChineseReveal variant="unroll">
            <section className="space-y-5">
              <h2 className="font-heritage text-2xl sm:text-3xl text-ivory font-bold">
                {t.menu.noodlesTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.values(NoodleType).map((nt) => {
                  const info = t.menu.noodles[nt];
                  return (
                    <article
                      key={nt}
                      className="brass-frame bg-obsidian-panel flex flex-col overflow-hidden hover:border-brass/60 transition-colors"
                    >
                      <div className="relative aspect-[4/3] w-full bg-obsidian overflow-hidden shrink-0">
                        <Image
                          src={info.image}
                          alt={info.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col gap-2.5">
                        <h3 className="font-heritage text-xl sm:text-2xl text-ivory font-bold">
                          {info.name}
                        </h3>
                        <p className="text-base text-ivory-muted leading-relaxed">
                          {info.desc}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </ChineseReveal>
        )}

        {/* ── Section 3: Món Ăn Kèm (no price) ── */}
        {showToppings && (
          <ChineseReveal variant="unroll">
            <section className="space-y-5">
              <h2 className="font-heritage text-2xl sm:text-3xl text-ivory font-bold">
                {t.menu.toppingsTitle}
              </h2>
              <div className="jade-lattice-bg brass-frame p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {toppingsByCategory.map(({ category, items }) => (
                  <div key={category}>
                    <h3 className="font-heritage text-xl sm:text-2xl text-brass font-bold pb-2.5 mb-4 border-b border-brass/35">
                      {t.menu.toppingCategories[category]}
                    </h3>
                    <ul className="space-y-3">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-baseline gap-2.5 text-base text-ivory"
                        >
                          <span className="font-medium">
                            {t.menu.toppingNames[item.id] ?? item.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="text-sm sm:text-base text-ivory-muted text-center leading-relaxed">
                {t.menu.customNote}
              </p>
            </section>
          </ChineseReveal>
        )}
      </div>

      <footer className="jade-lattice-bg border-t border-brass/35 py-8 px-6 text-center">
        <p className="font-heritage text-lg text-brass mb-1.5">
          {t.footer.line1}
        </p>
        <p className="text-sm font-readable text-ivory-muted">
          © {new Date().getFullYear()} {t.footer.line2}
        </p>
      </footer>
    </>
  );
}
