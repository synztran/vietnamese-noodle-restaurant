"use client";

import Image from "next/image";
import Link from "next/link";
import CustomerHeader from "@/components/CustomerHeader";
import ChineseReveal from "@/components/ChineseReveal";
import GoogleReviewsSlider from "@/components/GoogleReviewsSlider";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomeClient() {
  const { t } = useLanguage();
  const marqueeLoop = [...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee];

  return (
    <div className="min-h-screen obsidian-bg text-ivory font-readable overflow-x-hidden">
      <CustomerHeader />

      <main style={{ paddingTop: "calc(68px + env(safe-area-inset-top, 0px))" }}>
        {/* ── Hero ── */}
        <section className="relative min-h-[82dvh] flex items-end overflow-hidden border-b border-brass/30">
          <div className="absolute inset-0 hero-bg-media brightness-[0.68] contrast-[1.06]" />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none hero-steam"
            style={{
              background:
                "radial-gradient(ellipse 40% 55% at 58% 68%, rgba(255,240,210,0.11), transparent 70%), radial-gradient(ellipse 35% 50% at 42% 72%, rgba(255,232,196,0.08), transparent 68%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 74% 30%, rgba(166,27,27,0.22), transparent 46%), linear-gradient(to top, rgba(20,14,12,0.97) 0%, rgba(20,14,12,0.5) 56%, rgba(21,53,40,0.4) 100%)",
            }}
          />

          {/* Brass corner brackets */}
          <span aria-hidden="true" className="absolute top-6 left-5 w-5 h-5 border-t-2 border-l-2 border-brass" />
          <span aria-hidden="true" className="absolute top-6 right-5 w-5 h-5 border-t-2 border-r-2 border-brass" />
          <span aria-hidden="true" className="absolute bottom-5 left-5 w-5 h-5 border-b-2 border-l-2 border-brass" />
          <span aria-hidden="true" className="absolute bottom-5 right-5 w-5 h-5 border-b-2 border-r-2 border-brass" />

          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 pt-16 pb-14 border-x border-brass/30">
            <div className="flex items-center gap-3.5 mb-5 hero-enter">
              <span className="w-11 h-px bg-brass" />
              <span className="text-sm font-readable uppercase tracking-[0.18em] text-brass font-semibold">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-heritage text-4xl sm:text-5xl lg:text-6xl text-ivory leading-[1.12] pb-1 max-w-3xl mb-5 hero-enter hero-delay-1">
              {t.hero.titleLine1}{" "}
              <em className="italic text-brass inline-block pb-1">
                {t.hero.titleHighlight}
              </em>
              <br />
              {t.hero.titleLine2}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 hero-enter hero-delay-2">
              <p className="max-w-lg text-ivory-muted text-base sm:text-lg leading-relaxed">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/menu"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 bg-gradient-to-br from-vermilion to-vermilion-dark text-ivory border border-brass/70 font-readable text-sm sm:text-base font-bold uppercase tracking-[0.12em] shadow-[0_10px_26px_rgba(166,27,27,0.38)] hover:opacity-95 active:scale-[0.98] transition-all"
                >
                  {t.hero.ctaMenu}
                </Link>
                <a
                  href="#story"
                  className="min-h-[48px] inline-flex items-center justify-center whitespace-nowrap px-7 py-3.5 bg-obsidian/55 text-brass border border-brass hover:bg-brass/15 font-readable text-sm sm:text-base font-semibold uppercase tracking-[0.12em] active:scale-[0.98] transition-all"
                >
                  {t.hero.ctaStory}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Single Slow Marquee Strip ── */}
        <div
          aria-hidden="true"
          className="marquee-wrap jade-lattice-bg border-b border-brass/30 py-3.5 overflow-hidden"
        >
          <div className="marquee-track flex w-max gap-10 font-heritage text-sm sm:text-base uppercase tracking-[0.18em] text-brass">
            {marqueeLoop.map((item, idx) => (
              <span key={idx} className="whitespace-nowrap flex items-center gap-10">
                <span>{item}</span>
                <span>✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── Quick Location Strip ── */}
        <section className="px-4 sm:px-6 pt-10 sm:pt-12 max-w-6xl mx-auto">
          <ChineseReveal variant="unroll">
            <div className="brass-frame bg-obsidian-panel px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <span className="material-symbols-outlined text-brass text-2xl mt-0.5 sm:mt-0 shrink-0">
                  location_on
                </span>
                <div className="text-base leading-snug">
                  <p className="text-ivory font-semibold">
                    {t.quickLocation.address}
                  </p>
                  <p className="text-ivory-muted text-sm sm:text-base mt-0.5">
                    {t.quickLocation.hoursPrefix}{" "}
                    <span className="text-brass font-semibold">
                      {t.quickLocation.hoursValue}
                    </span>
                  </p>
                </div>
              </div>
              <a
                href="#visit"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 whitespace-nowrap px-5 py-2.5 border border-brass text-brass hover:bg-brass/15 font-readable text-sm sm:text-base font-bold uppercase tracking-[0.1em] leading-none transition-colors shrink-0"
              >
                <span>{t.quickLocation.viewMap}</span>
                <span
                  className="material-symbols-outlined text-lg leading-none"
                  aria-hidden="true"
                >
                  arrow_downward
                </span>
              </a>
            </div>
          </ChineseReveal>
        </section>

        {/* ── 1. Câu Chuyện Hình Thành (#story) ── */}
        <section id="story" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 relative">
              <ChineseReveal variant="unroll">
                <div className="brass-frame p-3 bg-obsidian-panel shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/menu/story.png"
                      alt={t.story.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </ChineseReveal>
              <ChineseReveal
                variant="seal"
                delayMs={420}
                className="absolute -bottom-4 left-6"
              >
                <div
                  aria-hidden="true"
                  className="w-14 h-14 bg-gradient-to-br from-vermilion to-vermilion-dark border border-brass/80 flex flex-col items-center justify-center font-heritage text-sm font-bold text-ivory leading-none tracking-widest shadow-xl"
                >
                  <span>玉</span>
                  <span>梅</span>
                </div>
              </ChineseReveal>
            </div>

            <div className="lg:col-span-7 pt-4 lg:pt-0">
              <ChineseReveal variant="brush">
                <h2 className="font-heritage text-3xl sm:text-4xl text-ivory font-bold mb-3">
                  {t.story.title}
                </h2>
              </ChineseReveal>
              <ChineseReveal variant="unroll" delayMs={120}>
                <p className="text-ivory-muted text-base sm:text-lg leading-relaxed max-w-[60ch] mb-8">
                  {t.story.intro}
                </p>
              </ChineseReveal>

              <ol className="relative border-l border-brass/45 pl-6 space-y-6">
                {t.story.timeline.map((step, idx) => (
                  <li key={step.year} className="relative">
                    <ChineseReveal variant="card" delayMs={idx * 120}>
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 bg-brass rotate-45 border border-obsidian"
                      />
                      <p className="font-readable text-sm uppercase tracking-[0.16em] text-brass font-bold mb-1">
                        {step.year}
                      </p>
                      <h3 className="font-heritage text-xl sm:text-2xl text-ivory font-semibold mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-ivory-muted text-base leading-relaxed">
                        {step.desc}
                      </p>
                    </ChineseReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── 2. Bí Quyết Bếp Nhà ── */}
        <section className="jade-lattice-bg border-y border-brass/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <ChineseReveal variant="brush">
              <h2 className="font-heritage text-2xl sm:text-4xl text-ivory font-bold mb-3 text-center">
                {t.kitchenSecrets.title}
              </h2>
            </ChineseReveal>
            <ChineseReveal variant="gold-rule" delayMs={140} className="max-w-xs mx-auto mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-brass to-transparent" />
            </ChineseReveal>
            <ChineseReveal variant="unroll" delayMs={160} className="mb-8">
              <div className="bg-obsidian border border-brass/60 border-l-4 border-l-brass shadow-[inset_0_0_0_4px_#140e0c,inset_0_0_0_5px_rgba(242,197,107,0.22)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
                <span
                  aria-hidden="true"
                  className="w-14 h-14 bg-vermilion border-2 border-brass flex items-center justify-center font-heritage text-2xl font-bold text-brass shrink-0"
                >
                  鮮
                </span>
                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm font-readable uppercase tracking-[0.16em] text-brass font-bold">
                    {t.kitchenSecrets.freshPledge.badge}
                  </p>
                  <h3 className="font-heritage text-xl sm:text-2xl text-ivory font-bold leading-snug">
                    {t.kitchenSecrets.freshPledge.headline}
                  </h3>
                  <p className="text-ivory/90 text-base leading-relaxed max-w-3xl">
                    {t.kitchenSecrets.freshPledge.desc}
                  </p>
                </div>
              </div>
            </ChineseReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.kitchenSecrets.items.map(({ glyph, title, desc }, idx) => (
                <ChineseReveal key={title} variant="card" delayMs={idx * 140}>
                  <div className="brass-frame bg-obsidian/45 p-6 h-full flex flex-col gap-3">
                    <span className="font-heritage text-3xl text-brass font-bold leading-none">
                      {glyph}
                    </span>
                    <h3 className="font-heritage text-xl text-ivory font-semibold">
                      {title}
                    </h3>
                    <p className="text-ivory-muted text-base leading-relaxed">{desc}</p>
                  </div>
                </ChineseReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Món Đặc Trưng (#signature) ── */}
        <section id="signature" className="py-14 sm:py-20 px-4 sm:px-6 lantern-glow">
          <div className="max-w-6xl mx-auto relative z-10">
            <ChineseReveal variant="unroll">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-brass/30 mb-10">
                <h2 className="font-heritage text-3xl sm:text-4xl text-ivory font-bold">
                  {t.signature.title}
                </h2>
                <Link
                  href="/menu"
                  className="text-brass hover:text-ivory font-readable text-sm sm:text-base font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors"
                >
                  {t.signature.cta}
                </Link>
              </div>
            </ChineseReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.signature.items.map(({ plaque, title, desc, image }, idx) => (
                <ChineseReveal key={plaque} variant="card" delayMs={idx * 140}>
                  <article className="brass-frame bg-obsidian-panel h-full overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.42)]">
                    <div className="relative h-64 sm:h-72 overflow-hidden bg-obsidian">
                      <span className="moc-bai">{plaque}</span>
                      <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={`object-cover transition-transform duration-700 ${
                          image === "/menu/sui_cao.jpg"
                            ? "scale-[1.18] group-hover:scale-[1.24]"
                            : "group-hover:scale-105"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-heritage text-xl sm:text-2xl text-brass font-bold mb-2">
                        {title}
                      </h3>
                      <p className="text-ivory-muted text-base leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </article>
                </ChineseReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3b. Tinh Hoa Bếp Nhà ── */}
        <section id="specialties" className="jade-lattice-bg border-y border-brass/30 py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <ChineseReveal variant="unroll">
              <div className="max-w-2xl mb-10">
                <h2 className="font-heritage text-3xl sm:text-4xl text-ivory font-bold mb-2">
                  {t.specialties.title}
                </h2>
                <p className="text-ivory-muted text-base leading-relaxed">
                  {t.specialties.intro}
                </p>
              </div>
            </ChineseReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {t.specialties.items.map((item, idx) => (
                <ChineseReveal key={item.plaque} variant="card" delayMs={idx * 160}>
                  <article className="brass-frame bg-obsidian/55 h-full overflow-hidden flex flex-col group shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
                      <span className="moc-bai">{item.plaque}</span>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`object-cover transition-transform duration-700 ${
                          item.cropPaperEdge
                            ? "scale-[1.18] group-hover:scale-[1.24]"
                            : "group-hover:scale-105"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex-1 flex flex-col gap-3.5">
                      <div>
                        <h3 className="font-heritage text-2xl sm:text-[26px] text-brass font-bold">
                          {item.title}
                        </h3>
                        <p className="text-sm font-readable uppercase tracking-[0.12em] text-ivory/90 font-medium mt-1">
                          {item.subtitle}
                        </p>
                      </div>
                      <p className="text-ivory-muted text-base leading-relaxed flex-1">
                        {item.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-sm font-readable font-medium text-ivory bg-obsidian/75 border border-brass/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </ChineseReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Cách Thưởng Thức Chuẩn Vị ── */}
        <section className="pt-14 sm:pt-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <ChineseReveal variant="unroll">
            <div className="brass-frame bg-obsidian-panel p-6 sm:p-10">
              <div className="max-w-2xl mb-8">
                <h2 className="font-heritage text-2xl sm:text-4xl text-ivory font-bold mb-2">
                  {t.waysToEat.title}
                </h2>
                <p className="text-ivory-muted text-base leading-relaxed">
                  {t.waysToEat.intro}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.waysToEat.items.map(({ num, title, desc }, idx) => (
                  <ChineseReveal key={num} variant="card" delayMs={idx * 120}>
                    <div className="border-t border-brass/40 pt-4 flex flex-col gap-2">
                      <span className="font-heritage text-2xl text-brass font-bold tabular-nums">
                        {num}
                      </span>
                      <h3 className="font-heritage text-xl text-ivory font-semibold">
                        {title}
                      </h3>
                      <p className="text-ivory-muted text-base leading-relaxed">{desc}</p>
                    </div>
                  </ChineseReveal>
                ))}
              </div>
            </div>
          </ChineseReveal>
        </section>

        {/* ── 5. Đánh Giá Thực Khách ── */}
        <section className="pt-14 sm:pt-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <ChineseReveal variant="unroll">
            <GoogleReviewsSlider />
          </ChineseReveal>
        </section>

        {/* ── 5b. Để Lại Đánh Giá ── */}
        <section className="pt-14 sm:pt-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <ChineseReveal variant="unroll">
            <div className="brass-frame bg-obsidian-panel p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-brass text-lg tracking-widest" aria-hidden="true">
                  ★★★★★
                </p>
                <h2 className="font-heritage text-2xl sm:text-3xl text-ivory font-bold">
                  {t.reviewCta.title}
                </h2>
                <p className="text-ivory-muted text-base leading-relaxed">
                  {t.reviewCta.desc}
                </p>
              </div>
              <Link
                href="https://g.page/r/CUB3a53BCVllEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center whitespace-nowrap px-7 py-3.5 bg-gradient-to-br from-vermilion to-vermilion-dark border border-brass/70 text-ivory font-readable text-sm sm:text-base font-bold uppercase tracking-[0.12em] shadow-[0_10px_26px_rgba(166,27,27,0.38)] hover:opacity-95 active:scale-[0.98] transition-all shrink-0"
              >
                {t.reviewCta.button}
              </Link>
            </div>
          </ChineseReveal>
        </section>

        {/* ── 6. Lưu Ý Nhanh (Mini FAQ) ── */}
        <section className="pt-14 sm:pt-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <ChineseReveal variant="brush">
            <h2 className="font-heritage text-2xl sm:text-3xl text-ivory font-bold mb-7">
              {t.faqs.title}
            </h2>
          </ChineseReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.faqs.items.map(({ icon, q, a }, idx) => (
              <ChineseReveal key={icon} variant="card" delayMs={idx * 100}>
                <div className="bg-obsidian-panel border border-brass/25 h-full p-5 flex flex-col gap-2.5">
                  <span className="material-symbols-outlined text-brass text-2xl">
                    {icon}
                  </span>
                  <h3 className="font-heritage text-lg sm:text-xl text-ivory font-semibold">
                    {q}
                  </h3>
                  <p className="text-ivory-muted text-base leading-relaxed">
                    {a}
                  </p>
                </div>
              </ChineseReveal>
            ))}
          </div>
        </section>

        {/* ── 7. Ghé Thưởng Thức (#visit) ── */}
        <section id="visit" className="pt-14 sm:pt-20 pb-14 sm:pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
          <ChineseReveal variant="unroll">
            <div className="brass-frame bg-obsidian-panel overflow-hidden grid grid-cols-1 md:grid-cols-2">
              <div className="p-7 sm:p-10 flex flex-col justify-center">
                <h2 className="font-heritage text-3xl text-brass font-bold mb-6">
                  {t.visit.title}
                </h2>
                <div className="space-y-5 text-base">
                  <div className="flex items-start gap-3.5">
                    <span className="material-symbols-outlined text-brass mt-0.5">
                      location_on
                    </span>
                    <div>
                      <p className="text-ivory font-semibold mb-1">
                        {t.visit.addressLine1}
                      </p>
                      <p className="text-ivory-muted leading-relaxed">
                        {t.visit.addressLine2}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="material-symbols-outlined text-brass mt-0.5">
                      schedule
                    </span>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-ivory-muted">
                      <span>{t.visit.weekdaysLabel}</span>
                      <span className="text-brass font-semibold">
                        {t.visit.weekdaysHours}
                      </span>
                      <span>{t.visit.weekendsLabel}</span>
                      <span className="text-brass font-semibold">
                        {t.visit.weekendsHours}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="https://maps.app.goo.gl/jan7ifeKuPLhuKbt5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 border border-brass text-brass hover:bg-brass/15 font-readable text-sm font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    {t.visit.directions}
                  </Link>
                  <Link
                    href="/menu"
                    className="min-h-[48px] inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 bg-gradient-to-br from-vermilion to-vermilion-dark border border-brass/70 text-ivory font-readable text-sm font-bold uppercase tracking-[0.12em] hover:opacity-95 transition-opacity"
                  >
                    {t.visit.viewMenu}
                  </Link>
                </div>
              </div>
              <ChineseReveal
                lazy
                variant="unroll"
                minHeightClass="min-h-[300px] md:min-h-[380px]"
                className="relative min-h-[300px] md:min-h-[380px] border-t md:border-t-0 md:border-l border-brass/25"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4876.8895488354165!2d106.36146261147226!3d10.257595789818993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310aa99b5b85ee29%3A0x655909c19d6b7740!2zSOG7pyBUaeG6v3UgTmfhu41jIE1haQ!5e1!3m2!1sen!2s!4v1774776512226!5m2!1sen!2s"
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={t.visit.mapTitle}
                />
              </ChineseReveal>
            </div>
          </ChineseReveal>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="jade-lattice-bg border-t border-brass/35 py-9 px-6 text-center">
        <p className="font-heritage text-lg text-brass mb-1.5">
          {t.footer.line1}
        </p>
        <p className="text-sm font-readable text-ivory-muted">
          © {new Date().getFullYear()} {t.footer.line2}
        </p>
      </footer>
    </div>
  );
}
