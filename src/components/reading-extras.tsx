"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Copy buttons on code blocks that lack one, and a back-to-top button on long pages. */
export default function ReadingExtras() {
  const path = usePathname();
  const [up, setUp] = useState(false);
  useEffect(() => {
    document.querySelectorAll<HTMLPreElement>("article pre, .article-body pre").forEach((pre) => {
      if (pre.dataset.copy || pre.parentElement?.querySelector("button[title*='opy'], button[aria-label*='opy']")) return;
      pre.dataset.copy = "1";
      const b = document.createElement("button");
      b.type = "button"; b.className = "code-copy"; b.textContent = "کپی";
      b.onclick = async () => {
        try { await navigator.clipboard.writeText(pre.innerText); b.textContent = "کپی شد"; } catch { b.textContent = "کپی نشد"; }
        setTimeout(() => (b.textContent = "کپی"), 1500);
      };
      pre.style.position = "relative"; pre.appendChild(b);
    });
  }, [path]);
  useEffect(() => {
    const on = () => setUp(window.scrollY > 900);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={up ? "to-top is-on" : "to-top"} aria-label="بالای صفحه" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
  );
}
