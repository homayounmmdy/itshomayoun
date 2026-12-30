"use client";
// Page motion, mounted once in the layout: smooth scrolling (Lenis), reveal-on-view for [data-reveal], and a scroll
// progress (--p, 0 to 1) on every [data-progress] element, which the CSS turns into scaling photos and words that light up.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollFx() {
  const path = usePathname();
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    reveal.forEach((el) => (still ? el.classList.add("is-in") : io.observe(el)));

    const tracked = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        // 0 when the element's top reaches the bottom of the screen, 1 when its bottom reaches the top (or, for
        // sticky sections, when its end leaves the screen).
        const total = r.height + vh * (el.dataset.progress === "sticky" ? -1 : 1);
        const done = el.dataset.progress === "sticky" ? -r.top : vh - r.top;
        el.style.setProperty("--p", String(Math.max(0, Math.min(1, done / Math.max(total, 1)))));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    let lenis: { raf(t: number): void; destroy(): void } | null = null;
    let lraf = 0;
    if (!still) {
      import("lenis").then(({ default: Lenis }) => {
        lenis = new Lenis({ lerp: 0.1 });
        const loop = (t: number) => { lenis?.raf(t); lraf = requestAnimationFrame(loop); };
        lraf = requestAnimationFrame(loop);
      });
    }
    return () => {
      io.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf); cancelAnimationFrame(lraf); lenis?.destroy();
    };
  }, [path]);
  return null;
}
