"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Props = { src: string | null; seconds?: number };
type Mode = "idle" | "audio" | "speech";
const fa = (n: number) => Math.floor(n).toLocaleString("fa");
const clock = (s: number) => `${fa(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])}`;
const SPEEDS = [1, 1.25, 1.5, 0.85];

/**
 * «Listen to this article»: plays the post's Piper recording. If the file is missing or fails, it falls back to the
 * browser's own Persian voice (Web Speech API) reading the article text; if neither works it says so.
 */
export function Listen({ src, seconds }: Props) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(seconds ?? 0);
  const [speed, setSpeed] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => () => { audio.current?.pause(); if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel(); }, []);

  const speak = () => {
    if (typeof speechSynthesis === "undefined") { setNote("پخش صوتی روی این مرورگر در دسترس نیست."); setMode("idle"); return; }
    const voices = speechSynthesis.getVoices();
    const v = voices.find((x) => /^fa/i.test(x.lang));
    if (!v) { setNote("فایل صوتی بار نشد و این دستگاه صدای فارسی ندارد."); setMode("idle"); return; }
    const text = (document.querySelector(".article-body") as HTMLElement | null)?.innerText ?? "";
    speechSynthesis.cancel();
    const chunks = text.split(/(?<=[.!؟?\n])\s+/).filter((c) => c.trim());
    chunks.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c); u.voice = v; u.lang = v.lang; u.rate = speed;
      if (i === chunks.length - 1) u.onend = () => { setPlaying(false); setMode("idle"); };
      speechSynthesis.speak(u);
    });
    setMode("speech"); setPlaying(true); setNote("صدای مرورگر");
  };

  const start = () => {
    setNote("");
    if (!src) return speak();
    const a = audio.current ?? new Audio(src);
    audio.current = a;
    a.playbackRate = speed;
    a.ontimeupdate = () => setT(a.currentTime);
    a.onloadedmetadata = () => setDur(a.duration);
    a.onended = () => { setPlaying(false); setT(0); };
    a.onerror = () => { audio.current = null; speak(); };
    a.play().then(() => { setMode("audio"); setPlaying(true); }).catch(() => { audio.current = null; speak(); });
  };

  const toggle = () => {
    if (mode === "idle") return start();
    if (mode === "audio" && audio.current) { if (audio.current.paused) { audio.current.play(); setPlaying(true); } else { audio.current.pause(); setPlaying(false); } return; }
    if (mode === "speech") { if (speechSynthesis.paused) { speechSynthesis.resume(); setPlaying(true); } else { speechSynthesis.pause(); setPlaying(false); } }
  };
  const close = () => { audio.current?.pause(); if (mode === "speech") speechSynthesis.cancel(); setMode("idle"); setPlaying(false); setNote(""); };
  const skip = (d: number) => { const a = audio.current; if (a) a.currentTime = Math.max(0, Math.min(a.duration || 0, a.currentTime + d)); };
  const nextSpeed = () => { const s = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; setSpeed(s); if (audio.current) audio.current.playbackRate = s; };

  return (
    <>
      <button type="button" className={`listen-btn${playing ? " is-playing" : ""}`} onClick={toggle} aria-label={playing ? "توقف" : "گوش بده"}>
        <span className="listen-btn__icon" aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        <span>{playing ? "در حال خواندن" : "گوش بده"}</span>
        <span className="wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
        {dur > 0 && !playing && <span className="listen-btn__time">{fa(Math.max(1, dur / 60))} دقیقه</span>}
      </button>
      {note && mode === "idle" && <p className="listen-note">{note}</p>}

      {mode !== "idle" && createPortal(
        <div className="listen-bar" role="region" aria-label="پخش صوتی مقاله">
          <button type="button" className="listen-bar__play" onClick={toggle} aria-label={playing ? "توقف" : "پخش"}>{playing ? "❚❚" : "▶"}</button>
          {mode === "audio" ? (
            <>
              <button type="button" className="listen-bar__skip" onClick={() => skip(-15)} aria-label="۱۵ ثانیه عقب">۱۵-</button>
              <div className="listen-bar__track">
                <input type="range" min={0} max={dur || 1} step={1} value={t} aria-label="جای پخش"
                  onChange={(e) => { if (audio.current) audio.current.currentTime = +e.target.value; setT(+e.target.value); }}
                  style={{ ["--p" as string]: `${dur ? (t / dur) * 100 : 0}%` }} />
                <span className="listen-bar__time">{clock(t)} / {clock(dur)}</span>
              </div>
              <button type="button" className="listen-bar__skip" onClick={() => skip(15)} aria-label="۱۵ ثانیه جلو">۱۵+</button>
              <button type="button" className="listen-bar__speed" onClick={nextSpeed} aria-label="سرعت">{speed.toLocaleString("fa")}×</button>
            </>
          ) : (
            <span className="listen-bar__label">با صدای مرورگر خوانده می‌شود</span>
          )}
          <button type="button" className="listen-bar__close" onClick={close} aria-label="بستن">✕</button>
        </div>,
        document.body
      )}
    </>
  );
}
