"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

const LOCALE_FULL_NAMES: Record<Locale, string> = {
  vi: "Tiếng Việt",
  en: "English",
  zh: "中文",
};

export default function CustomerHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: "/", label: t.header.about },
    { href: "/menu", label: t.header.menu },
  ];

  const activeLocaleLabel =
    LOCALES.find((l) => l.code === locale)?.label ?? "VI";

  useEffect(() => {
    if (!langMenuOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [langMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-obsidian/95 backdrop-blur-md border-b border-brass/35 safe-top">
      <div className="h-[68px] max-w-6xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 min-w-0 group font-readable"
          aria-label={t.header.brand}
        >
          <span className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-brass/65 bg-ivory/95 shrink-0">
            <Image
              src="/logo-header-remove.png"
              alt={t.header.brand}
              fill
              sizes="(max-width: 640px) 32px, 44px"
              className="object-cover"
              priority
            />
          </span>
          <div className="leading-tight min-w-0">
            <p className="font-heritage text-[15px] sm:text-xl font-bold text-ivory tracking-tight truncate group-hover:text-brass transition-colors">
              {t.header.brand}
            </p>
            <p className="text-xs font-readable uppercase tracking-[0.14em] text-brass font-medium hidden sm:block">
              {t.header.subtitle}
            </p>
          </div>
        </Link>

        <div className="flex items-center shrink-0 gap-1.5 sm:gap-3">
          <nav
            className="flex items-center shrink-0 gap-1 sm:gap-2 font-readable"
            aria-label="Customer navigation"
          >
            {navLinks.map(({ href, label }) => {
              const active =
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`min-h-[38px] sm:min-h-[44px] inline-flex items-center px-2.5 sm:px-4 py-1.5 text-[13px] sm:text-base font-semibold whitespace-nowrap border transition-all ${
                    active
                      ? "text-brass border-brass/60 bg-jade/70"
                      : "text-ivory-muted border-transparent hover:text-brass hover:bg-white/5"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile compact language dropdown */}
          <div ref={dropdownRef} className="relative sm:hidden shrink-0">
            <button
              type="button"
              onClick={() => setLangMenuOpen((open) => !open)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label="Select language"
              className="min-h-[38px] inline-flex items-center justify-center gap-0.5 px-2 border border-brass/50 bg-obsidian-panel text-brass text-xs font-readable font-bold leading-none"
            >
              <span>{activeLocaleLabel}</span>
              <span
                className="material-symbols-outlined text-base leading-none"
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 mt-2 w-36 bg-obsidian border border-brass/60 shadow-xl py-1 z-50"
              >
                {LOCALES.map(({ code, label }) => {
                  const isActive = locale === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setLocale(code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2.5 text-left text-sm font-readable flex items-center justify-between transition-colors ${
                        isActive
                          ? "bg-brass text-obsidian font-bold"
                          : "text-ivory hover:bg-white/10"
                      }`}
                    >
                      <span>{LOCALE_FULL_NAMES[code]}</span>
                      <span className="text-xs opacity-80">{label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Desktop inline VI / EN / 中 switcher */}
          <div
            className="hidden sm:inline-flex items-center border border-brass/40 bg-obsidian-panel shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            {LOCALES.map(({ code, label }) => {
              const isActive = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] px-2.5 text-xs font-readable font-bold transition-colors ${
                    isActive
                      ? "bg-brass text-obsidian"
                      : "text-ivory-muted hover:text-brass"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
