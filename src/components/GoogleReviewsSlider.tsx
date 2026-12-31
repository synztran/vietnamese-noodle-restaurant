"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

interface GoogleReview {
  authorName: string;
  rating: number;
  text?: string;
  hasSubRatings?: boolean;
  timeKey: "1y" | "2y" | "3y" | "4y";
}

const GOOGLE_MAPS_REVIEWS_URL =
  "https://www.google.com/maps/place/H%E1%BB%A7+Ti%E1%BA%BFu+Ng%E1%BB%8Dc+Mai/@10.2575958,106.361468,17z/data=!4m8!3m7!1s0x310aa99b5b85ee29:0x655909c19d6b7740!8m2!3d10.2575958!4d106.3640429!9m1!1b1!16s%2Fg%2F11jb09lfv3";

// Real reviews extracted from Google Maps (5 visible of 6 total; original Vietnamese quotes preserved)
const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    authorName: "Hoàng Minh",
    rating: 5,
    text: "Đồ ăn ngon nêm nếm vừa phải. Nói chung rất là xuất sắc. Chắc chắn sẽ ghé lại.",
    hasSubRatings: true,
    timeKey: "2y",
  },
  {
    authorName: "Ngọc Trương",
    rating: 5,
    text: "Hủ tiếu ngon, sạch sẽ. Quán bán lâu lắm rồi, mình ăn từ lâu rồi.",
    hasSubRatings: true,
    timeKey: "3y",
  },
  {
    authorName: "Trọng Bùi",
    rating: 5,
    hasSubRatings: true,
    timeKey: "1y",
  },
  {
    authorName: "Ha Le",
    rating: 5,
    timeKey: "2y",
  },
  {
    authorName: "Châu Gia",
    rating: 5,
    timeKey: "4y",
  },
];

function ReviewCard({
  review,
  starOnlyText,
  subRatingsLabel,
  relativeTime,
}: {
  review: GoogleReview;
  starOnlyText: string;
  subRatingsLabel: string;
  relativeTime: string;
}) {
  const stars = "★".repeat(Math.max(1, Math.min(5, review.rating)));

  return (
    <article className="w-[300px] sm:w-[360px] shrink-0 bg-obsidian/80 border border-brass/35 p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="min-w-0">
          <h3 className="font-heritage text-base sm:text-lg font-bold text-ivory truncate">
            {review.authorName}
          </h3>
          <div className="flex items-center gap-2 text-xs sm:text-sm mt-0.5">
            <span className="text-brass tracking-wider" aria-label={`${review.rating}/5`}>
              {stars}
            </span>
            <span className="text-ivory-muted">{relativeTime}</span>
          </div>
        </div>

        <p className="text-base text-ivory-muted leading-relaxed">
          &ldquo;{review.text ?? starOnlyText}&rdquo;
        </p>
      </div>

      {review.hasSubRatings && (
        <p className="text-xs sm:text-sm font-readable text-brass/95 border-t border-brass/25 pt-3">
          {subRatingsLabel}
        </p>
      )}
    </article>
  );
}

export default function GoogleReviewsSlider() {
  const { t } = useLanguage();
  const loopItems = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

  return (
    <div className="jade-lattice-bg brass-frame py-8 sm:py-10 overflow-hidden">
      {/* Header bar */}
      <div className="px-6 sm:px-10 pb-6 mb-6 border-b border-brass/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-heritage text-3xl sm:text-4xl font-bold text-brass">
              5.0
            </span>
            <span className="text-brass text-lg sm:text-xl tracking-widest" aria-label="5/5">
              ★★★★★
            </span>
          </div>
          <p className="text-sm sm:text-base text-ivory-muted">
            {t.reviews.summary}
          </p>
        </div>

        <Link
          href={GOOGLE_MAPS_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center whitespace-nowrap px-5 py-2.5 border border-brass text-brass hover:bg-brass/15 font-readable text-sm font-bold uppercase tracking-[0.1em] transition-colors shrink-0"
        >
          {t.reviews.viewOnMaps}
        </Link>
      </div>

      {/* Infinite scrolling track (pauses on hover, scrollable under reduced-motion) */}
      <div className="reviews-marquee-wrap overflow-x-auto sm:overflow-hidden no-scrollbar px-6 sm:px-0">
        <div className="reviews-marquee-track flex w-max gap-5 sm:gap-6">
          {loopItems.map((review, idx) => (
            <ReviewCard
              key={`${review.authorName}-${idx}`}
              review={review}
              starOnlyText={t.reviews.starOnlyText}
              subRatingsLabel={t.reviews.subRatings}
              relativeTime={t.reviews.relativeTimes[review.timeKey]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
