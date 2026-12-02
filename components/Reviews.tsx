"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { links } from "@/lib/site";
import { reviews } from "@/lib/reviews";
import Stars from "./Stars";
import Container from "./Container";

const AUTOPLAY_MS = 6000;

/**
 * Reviews slider: a CSS scroll-snap track (no library). 3 cards visible from lg, 2 from sm,
 * 1 on phones with the next card peeking. Arrows move one page of visible cards, dots show
 * the current page, and it autoplays every 6s (looping) unless the user hovers, focuses,
 * touches it, or prefers reduced motion.
 */
export default function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Each reason to pause is tracked separately so one ending doesn't cancel another.
  const pausedBy = useRef({ hover: false, focus: false, touch: false });

  /** Card width + gap, cards per page, and the scroll position in "cards from the start". */
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const items = track.querySelectorAll<HTMLElement>("li");
    if (items.length < 2) return { step: track.clientWidth, perPage: 1, max: 0, pos: 0, count: items.length };
    // Distance between two neighbouring cards = card width + gap (works in RTL and LTR).
    const step = Math.abs(items[1].getBoundingClientRect().left - items[0].getBoundingClientRect().left);
    const gap = step - items[0].getBoundingClientRect().width;
    // N cards fill N·card + (N−1)·gap, so N = (visible width + gap) / step. A peeking card doesn't count.
    const perPage = Math.max(1, Math.floor((track.clientWidth + gap + 1) / step));
    const max = track.scrollWidth - track.clientWidth;
    // In RTL, scrollLeft runs from 0 to negative values; use the absolute distance from the start.
    const pos = Math.abs(track.scrollLeft);
    return { step, perPage, max, pos, count: items.length };
  }, []);

  const updateState = useCallback(() => {
    const m = measure();
    if (!m) return;
    const pages = Math.max(1, Math.ceil(m.count / m.perPage));
    setPageCount(pages);
    // At the very end the last page may hold fewer cards, so snap the indicator to the last dot.
    const atEnd = m.max - m.pos < m.step / 2;
    setPage(atEnd ? pages - 1 : Math.min(pages - 1, Math.round(m.pos / (m.step * m.perPage))));
  }, [measure]);

  const scrollToPage = useCallback(
    (target: number) => {
      const track = trackRef.current;
      const m = measure();
      if (!track || !m) return;
      const pages = Math.max(1, Math.ceil(m.count / m.perPage));
      const p = ((target % pages) + pages) % pages; // loop both ways
      const distance = Math.min(p * m.perPage * m.step, m.max);
      const rtl = getComputedStyle(track).direction === "rtl";
      track.scrollTo({ left: rtl ? -distance : distance, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [measure, reducedMotion]
  );

  // Keep dots/page in sync with scrolling (arrows, swipes, keyboard) and with resizes.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateState);
    };
    updateState();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateState]);

  // Respect prefers-reduced-motion (no autoplay, no smooth scrolling).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Autoplay: next page every 6s, back to the first after the last.
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      const p = pausedBy.current;
      if (p.hover || p.focus || p.touch || document.hidden) return;
      scrollToPage(page + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, scrollToPage, page]);

  const pause = (reason: keyof typeof pausedBy.current, on: boolean) => {
    pausedBy.current[reason] = on;
  };

  const arrows = (className: string) => (
    <div className={`items-center gap-2 ${className}`}>
      {/* RTL: "previous" points right, "next" points left. */}
      <button
        type="button"
        aria-label="السابق"
        aria-controls="reviews-track"
        onClick={() => scrollToPage(page - 1)}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-tint"
      >
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="التالي"
        aria-controls="reviews-track"
        onClick={() => scrollToPage(page + 1)}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-tint"
      >
        <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section
      id="reviews"
      className="py-6"
      onMouseEnter={() => pause("hover", true)}
      onMouseLeave={() => pause("hover", false)}
      onFocus={() => pause("focus", true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) pause("focus", false);
      }}
    >
      <Container className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 text-[26px] font-bold sm:text-[32px]">من تقييمات عملائنا على قوقل</h2>
          <div className="flex items-center gap-4">
            <a href={links.maps} className="inline-flex min-h-[44px] items-center gap-2 font-semibold">
              <FontAwesomeIcon icon={faGoogle} aria-hidden="true" />
              كل التقييمات
            </a>
            {arrows("hidden lg:flex")}
          </div>
        </div>

        <div
          ref={trackRef}
          id="reviews-track"
          role="region"
          aria-label="تقييمات العملاء"
          tabIndex={0}
          // `relative` keeps the absolutely positioned screen-reader text inside the cards clipped by the track;
          // without it those spans escape the scroller and stretch the page sideways.
          className="no-scrollbar relative min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          onTouchStart={() => pause("touch", true)}
          onTouchEnd={() => pause("touch", false)}
          onTouchCancel={() => pause("touch", false)}
        >
          <ul className="m-0 flex list-none gap-[18px] p-0">
            {reviews.map((v, i) => (
              <li
                key={i}
                // 1 card + ~15% of the next on phones, 2 from sm, 3 from lg.
                className="flex w-[80%] flex-none snap-start sm:w-[calc((100%-18px)/2)] lg:w-[calc((100%-36px)/3)]"
              >
                <figure className="m-0 flex w-full flex-col gap-3 rounded-[18px] border border-border p-6">
                  <blockquote dir={v.dir} className="m-0 line-clamp-5 text-base leading-[1.85]">
                    {v.text}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center justify-between text-sm font-bold">
                    <span dir="auto">{v.name}</span>
                    <span className="sr-only">، تقييم ٥ من ٥</span>
                    <Stars className="text-xs text-green-700" />
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {arrows("flex lg:hidden")}
          <div className="flex flex-wrap items-center justify-center">
            {Array.from({ length: pageCount }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`الصفحة ${i + 1} من ${pageCount}`}
                aria-current={i === page ? "true" : undefined}
                aria-controls="reviews-track"
                onClick={() => scrollToPage(i)}
                // 44px tall; 24px wide so 13 dots (one per card on phones) still fit in one row.
                className="group flex h-11 w-6 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all ${
                    i === page ? "w-5 bg-green-700" : "w-2 bg-border group-hover:bg-muted-2"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
