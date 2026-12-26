"use client";

import { useEffect } from "react";

// Hiệu ứng toàn trang:
// 1. Vệt sáng theo con trỏ trên mọi .card (đặt --mx/--my cho CSS).
// 2. Hiện dần khi cuộn tới (.rv -> .rv.in), so le theo thứ tự trong nhóm.
// 3. Thanh quy trình tự chạy khi cuộn tới (.steps.armed -> .lit).
const GROUPS = [
  ".band:not(.hero) .head",
  ".services > .card",
  ".cases > .card",
  ".steps > .card",
  ".band .note",
  ".contact .wrap > *",
];

export default function Effects() {
  useEffect(() => {
    function onMove(e: PointerEvent) {
      const card = (e.target as Element | null)?.closest?.(".card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    document.addEventListener("pointermove", onMove, { passive: true });

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => document.removeEventListener("pointermove", onMove);
    }

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target as HTMLElement;
          io.unobserve(el);
          if (el.classList.contains("steps")) {
            el.classList.add("lit");
            continue;
          }
          el.classList.add("in");
          // Bỏ class sau khi xong để hiệu ứng hover của thẻ không bị trễ theo độ so le.
          const d = Number(el.style.getPropertyValue("--d") || 0);
          timers.push(window.setTimeout(() => el.classList.remove("rv", "in"), 800 + d * 90));
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    for (const sel of GROUPS) {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        const siblings = Array.from(el.parentElement?.children ?? []);
        el.style.setProperty("--d", String(Math.min(siblings.indexOf(el), 5)));
        el.classList.add("rv");
        io.observe(el);
      });
    }
    document.querySelectorAll<HTMLElement>(".steps").forEach((el) => {
      el.classList.add("armed");
      io.observe(el);
    });

    return () => {
      document.removeEventListener("pointermove", onMove);
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
