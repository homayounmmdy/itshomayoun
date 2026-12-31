"""Make one spoken MP3 per post with Piper (fa_IR reza_ibrahim, CC0). Skips posts whose text did not change."""
import hashlib, json, re, subprocess, sys, wave, io
from pathlib import Path
from piper import PiperVoice, SynthesisConfig

ROOT = Path(sys.argv[1]); OUT = ROOT / "public/audio"; OUT.mkdir(parents=True, exist_ok=True)
voice = PiperVoice.load(sys.argv[2])
cfg = SynthesisConfig(noise_scale=0.5, noise_w_scale=0.333, length_scale=1.0)
manifest_p = OUT / "manifest.json"
manifest = json.loads(manifest_p.read_text()) if manifest_p.exists() else {}

def speakable(src: str) -> str:
    fm = re.match(r"^---\n(.*?)\n---\n", src, re.S)
    title = ""
    if fm:
        m = re.search(r"^title:\s*['\"]?(.*?)['\"]?\s*$", fm.group(1), re.M); title = m.group(1) if m else ""
        src = src[fm.end():]
    src = re.sub(r"```[\s\S]*?```", "\n", src)               # code blocks are skipped
    src = re.sub(r"^\s*(import|export)\s.*$", "", src, flags=re.M)
    src = re.sub(r"<[^>]+>", " ", src)                        # JSX / HTML
    src = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", src)          # images
    src = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", src)      # links keep their text
    src = re.sub(r"`([^`]*)`", r"\1", src)
    src = re.sub(r"^\s*\|.*\|\s*$", "", src, flags=re.M)      # tables
    src = re.sub(r"^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s*", "", src, flags=re.M)
    src = re.sub(r"[*_~]{1,3}", "", src)
    src = re.sub(r"https?://\S+", "", src)
    src = re.sub(r"[ \t]+", " ", src)
    src = re.sub(r"\n{2,}", "\n", src).strip()
    return (title + ".\n" + src) if title else src

posts = sorted((ROOT / "content/posts").glob("*.mdx"))
for p in posts:
    if p.stem == "index": continue
    text = speakable(p.read_text())
    h = hashlib.sha1(text.encode()).hexdigest()[:12]
    mp3 = OUT / f"{p.stem}.mp3"
    if manifest.get(p.stem, {}).get("hash") == h and mp3.exists(): continue
    if mp3.exists() and p.stem not in manifest and mp3.stat().st_size > 10000 and "--adopt" in sys.argv:
        dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)]).strip())
        manifest[p.stem] = {"hash": h, "seconds": round(dur)}; continue
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        voice.synthesize_wav(text, wf, syn_config=cfg)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "pipe:0", "-ac", "1", "-ar", "22050", "-b:a", "40k", str(mp3)], input=buf.getvalue(), check=True)
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)]).strip())
    manifest[p.stem] = {"hash": h, "seconds": round(dur)}
    print(p.stem, round(dur), "s", flush=True)
    manifest_p.write_text(json.dumps(dict(sorted(manifest.items())), ensure_ascii=False, indent=1))
manifest_p.write_text(json.dumps(dict(sorted(manifest.items())), ensure_ascii=False, indent=1))
