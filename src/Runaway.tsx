import { useState, useEffect, useRef, useCallback } from "react";

const BASE = "https://runaway.haidrr.com/samples";

type Pad = { key: string; label: string; src: string; tone: "piano" | "vocal" | "util" };

const PADS: Pad[] = [
  { key: "A", label: "PIANO 01", src: `${BASE}/piano1.mp3`, tone: "piano" },
  { key: "S", label: "PIANO 02", src: `${BASE}/piano2.mp3`, tone: "piano" },
  { key: "D", label: "PIANO 03", src: `${BASE}/piano3.mp3`, tone: "piano" },
  { key: "F", label: "PIANO 04", src: `${BASE}/piano4.mp3`, tone: "piano" },
  { key: "G", label: "PIANO 05", src: `${BASE}/piano5.mp3`, tone: "piano" },
  { key: "H", label: "PIANO 06", src: `${BASE}/piano6.mp3`, tone: "piano" },
  { key: "J", label: "PIANO 07", src: `${BASE}/piano7.mp3`, tone: "piano" },
  { key: "K", label: "PIANO 08", src: `${BASE}/piano8.mp3`, tone: "piano" },
  { key: "Z", label: "BEAT", src: `${BASE}/Beat.mp3`, tone: "vocal" },
  { key: "X", label: "STARS", src: `${BASE}/BeautifulStars.mp3`, tone: "vocal" },
  { key: "C", label: "HEY!", src: `${BASE}/Hey!.mp3`, tone: "vocal" },
  { key: "V", label: "LOOP", src: `${BASE}/Instrumental-loop.c.mp3`, tone: "vocal" },
  { key: "B", label: "LADIES", src: `${BASE}/LadiesNGentlemen.mp3`, tone: "vocal" },
  { key: "N", label: "LOOKATCHA", src: `${BASE}/LookAtCha.mp3`, tone: "vocal" },
  { key: "M", label: "RESET", src: "", tone: "util" },
  { key: "?", label: "INFO", src: "", tone: "util" },
];

export default function Runaway() {
  const [active, setActive] = useState<Set<string>>(new Set());
  const [spam, setSpam] = useState(false);
  const [info, setInfo] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const [now, setNow] = useState("");
  const buffers = useRef<Map<string, string>>(new Map());
  const players = useRef<Map<string, HTMLAudioElement[]>>(new Map());

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const hh = d.getHours().toString().padStart(2, "0");
      const mm = d.getMinutes().toString().padStart(2, "0");
      const ss = d.getSeconds().toString().padStart(2, "0");
      setNow(`${hh}:${mm}:${ss}`);
    };
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const samples = PADS.filter((p) => p.src);
      let n = 0;
      for (const p of samples) {
        try {
          const r = await fetch(p.src);
          const b = await r.blob();
          const url = URL.createObjectURL(b);
          if (cancelled) return;
          buffers.current.set(p.key, url);
          n++;
          setLoaded(n);
        } catch {
          n++;
          setLoaded(n);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const trigger = useCallback(
    (key: string) => {
      const pad = PADS.find((p) => p.key === key);
      if (!pad) return;
      if (pad.tone === "util") {
        if (key === "M") {
          players.current.forEach((arr) =>
            arr.forEach((a) => {
              a.pause();
              a.currentTime = 0;
            })
          );
          players.current.clear();
        } else if (key === "?") {
          setInfo((v) => !v);
        }
        return;
      }
      const url = buffers.current.get(key);
      if (!url) return;
      const a = new Audio(url);
      if (!spam) {
        const existing = players.current.get(key) || [];
        existing.forEach((x) => {
          x.pause();
          x.currentTime = 0;
        });
        players.current.set(key, [a]);
      } else {
        const arr = players.current.get(key) || [];
        arr.push(a);
        players.current.set(key, arr);
      }
      a.play().catch(() => {});
      setActive((prev) => {
        const n = new Set(prev);
        n.add(key);
        return n;
      });
      setTimeout(() => {
        setActive((prev) => {
          const n = new Set(prev);
          n.delete(key);
          return n;
        });
      }, 140);
    },
    [spam]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const k = e.key.toUpperCase();
      const mapped = k === "/" ? "?" : k;
      if (PADS.find((p) => p.key === mapped)) {
        e.preventDefault();
        trigger(mapped);
      }
      if (e.key === "Escape") setInfo(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [trigger]);

  const total = PADS.filter((p) => p.src).length;

  return (
    <div
      className="min-h-screen w-full bg-[#0a0a0a] text-stone-200 flex items-center justify-center p-6 overflow-hidden relative"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@400;700;900&family=JetBrains+Mono:wght@400;700&family=Instrument+Serif:ital@0;1&display=swap"
        rel="stylesheet"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(120,20,15,0.18) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.6) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />

      <div
        className="relative w-full max-w-[1180px] rounded-[28px] p-1"
        style={{
          background:
            "linear-gradient(180deg, #2a2a2a 0%, #161616 30%, #0e0e0e 70%, #1a1a1a 100%)",
          boxShadow:
            "0 80px 160px -40px rgba(0,0,0,0.9), 0 2px 0 rgba(255,255,255,0.05) inset, 0 -2px 0 rgba(0,0,0,0.6) inset",
        }}
      >
        <div
          className="rounded-[24px] p-8 md:p-10"
          style={{
            background: "linear-gradient(180deg, #181818 0%, #0c0c0c 100%)",
            boxShadow: "0 0 0 1px #000 inset, 0 1px 0 rgba(255,255,255,0.03) inset",
          }}
        >
          <div className="flex items-end justify-between mb-6 pb-5 border-b border-stone-800/60">
            <div className="flex items-end gap-4">
              <div className="text-[10px] uppercase tracking-[0.4em] text-stone-500">MODEL</div>
              <div className="leading-none" style={{ fontFamily: "'Big Shoulders Display', sans-serif" }}>
                <div className="text-stone-300 text-5xl md:text-6xl font-black tracking-tight">
                  MPC<span className="text-[#9a1f1a]">/RUNAWAY</span>
                </div>
                <div className="text-stone-500 text-[10px] tracking-[0.5em] mt-1">
                  PRODUCTION SAMPLER · 16 PADS · 88.7 BPM · E♭ MINOR
                </div>
              </div>
            </div>
            <div className="hidden md:flex flex-col items-end gap-1">
              <div className="text-[10px] uppercase tracking-[0.4em] text-stone-500">SERIAL</div>
              <div className="text-stone-300 text-xs tracking-widest">ZO-{now.replace(/:/g, "")}</div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 mb-8">
            <div
              className="col-span-12 lg:col-span-7 rounded-md p-5 relative overflow-hidden"
              style={{
                background: "linear-gradient(180deg, #1a2818 0%, #0d1a0c 100%)",
                boxShadow:
                  "0 0 0 1px #000, 0 2px 0 rgba(255,255,255,0.04) inset, 0 -8px 24px rgba(0,0,0,0.6) inset",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 3px)",
                }}
              />
              <div className="relative flex items-center justify-between text-[#9bff7a] text-xs tracking-[0.3em] uppercase">
                <span>● REC</span>
                <span>
                  {loaded}/{total} SAMPLES
                </span>
                <span>SYS {now}</span>
              </div>
              <div className="relative mt-3">
                <div className="text-[#9bff7a]/60 text-[9px] tracking-[0.4em] uppercase">NOW PLAYING</div>
                <div
                  className="text-[#dfff9b] text-3xl md:text-4xl mt-1 font-bold tracking-tight"
                  style={{
                    fontFamily: "'Big Shoulders Display', sans-serif",
                    textShadow: "0 0 20px rgba(155,255,122,0.5)",
                  }}
                >
                  RUNAWAY
                </div>
                <div className="text-[#9bff7a] text-xs tracking-[0.3em] uppercase mt-1">
                  KANYE WEST · MBDTF · 2010
                </div>
              </div>
              <div className="relative mt-4 flex items-center gap-2">
                {Array.from({ length: 24 }).map((_, i) => {
                  const lit = active.size > 0 ? (i + Date.now() / 60) % 24 < 16 : i < (loaded / total) * 24;
                  return (
                    <span
                      key={i}
                      className="block h-3 flex-1 rounded-sm"
                      style={{
                        background: lit ? "#9bff7a" : "#0a1408",
                        boxShadow: lit ? "0 0 6px #9bff7a" : "none",
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 grid grid-cols-4 gap-3">
              {["VOL", "BPM", "FLT", "FX"].map((label, i) => {
                const rot = [-110, -40, 30, 90][i];
                return (
                  <div key={label} className="flex flex-col items-center gap-2">
                    <div
                      className="relative w-16 h-16 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 30%, #4a4a4a 0%, #1c1c1c 60%, #0a0a0a 100%)",
                        boxShadow:
                          "0 4px 8px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.1) inset, 0 -2px 4px rgba(0,0,0,0.6) inset",
                      }}
                    >
                      <div className="absolute inset-2 rounded-full border border-stone-700/40" />
                      <div
                        className="absolute top-1/2 left-1/2 w-[2px] h-5 -mt-5 -ml-[1px] bg-[#9a1f1a] origin-bottom"
                        style={{
                          transform: `rotate(${rot}deg) translateY(-2px)`,
                          boxShadow: "0 0 4px #9a1f1a",
                        }}
                      />
                    </div>
                    <div className="text-[9px] tracking-[0.3em] text-stone-500 uppercase">{label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 md:gap-4">
            {PADS.map((p) => {
              const isActive = active.has(p.key);
              const isUtil = p.tone === "util";
              const isVocal = p.tone === "vocal";
              const accent = isUtil ? "#3a3a3a" : isVocal ? "#9a1f1a" : "#c97a2a";
              return (
                <button
                  key={p.key}
                  onMouseDown={() => trigger(p.key)}
                  className="group relative aspect-square rounded-xl select-none transition-transform duration-75 active:translate-y-[2px]"
                  style={{
                    background: "linear-gradient(180deg, #2a2a2a 0%, #0e0e0e 100%)",
                    boxShadow: isActive
                      ? `0 0 0 1px ${accent}, 0 0 30px ${accent}, 0 4px 0 #000, 0 6px 12px rgba(0,0,0,0.6) inset`
                      : "0 0 0 1px #000, 0 1px 0 rgba(255,255,255,0.05) inset, 0 -2px 0 rgba(0,0,0,0.8) inset, 0 6px 12px rgba(0,0,0,0.6)",
                  }}
                >
                  <div
                    className="absolute inset-[6px] rounded-[8px] flex flex-col items-start justify-between p-3"
                    style={{
                      background: isActive
                        ? `radial-gradient(circle at 50% 50%, ${accent}cc 0%, ${accent}55 40%, #1a1a1a 100%)`
                        : "linear-gradient(180deg, #1f1f1f 0%, #131313 50%, #0a0a0a 100%)",
                      boxShadow: isActive
                        ? `0 0 40px ${accent}99 inset, 0 0 0 1px ${accent}66 inset`
                        : "0 2px 4px rgba(0,0,0,0.6) inset, 0 1px 0 rgba(255,255,255,0.04) inset",
                    }}
                  >
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase font-bold"
                      style={{ color: isActive ? "#fff" : "#666" }}
                    >
                      {p.key}
                    </div>
                    <div className="text-left">
                      <div
                        className="text-[10px] tracking-[0.3em] uppercase"
                        style={{
                          color: isActive ? "#fff" : isUtil ? "#666" : "#888",
                          textShadow: isActive ? `0 0 8px ${accent}` : "none",
                        }}
                      >
                        {p.label}
                      </div>
                      <div
                        className="text-[8px] tracking-[0.3em] uppercase mt-1"
                        style={{ color: isActive ? "#ffffff99" : "#444" }}
                      >
                        {isUtil ? "SYS" : isVocal ? "VOX" : "KEY"}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-5 border-t border-stone-800/60 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.3em] uppercase text-stone-500">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSpam((v) => !v)}
                className="flex items-center gap-2 hover:text-stone-200 transition-colors"
              >
                <span
                  className="w-3 h-3 rounded-sm border border-stone-600 flex items-center justify-center"
                  style={{
                    background: spam ? "#9a1f1a" : "transparent",
                    boxShadow: spam ? "0 0 8px #9a1f1a" : "none",
                  }}
                />
                <span>SPAM MODE {spam ? "ON" : "OFF"}</span>
              </button>
              <span className="text-stone-700">|</span>
              <span>HOLD A-K · PIANO</span>
              <span className="text-stone-700">|</span>
              <span>Z-N · VOCAL</span>
            </div>
            <button onClick={() => setInfo(true)} className="hover:text-stone-200 transition-colors">
              [ ? ] INFO
            </button>
          </div>
        </div>
      </div>

      {info && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          onClick={() => setInfo(false)}
        >
          <div
            className="max-w-md w-full p-8 rounded-2xl border border-stone-800"
            style={{ background: "#0e0e0e" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontFamily: "'Instrument Serif', serif" }} className="text-stone-300">
              <div
                className="text-[10px] tracking-[0.4em] uppercase text-stone-500 mb-3"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                SYSTEM · INFO
              </div>
              <h2 className="text-4xl italic mb-4">A monument to the runaway.</h2>
              <p className="text-stone-400 text-sm leading-relaxed italic">
                Sixteen pads. Eight piano keys, six vocal cuts, two utilities. Sounds mirrored from{" "}
                <span className="text-[#c97a2a]">runaway.haidrr.com</span>, originally produced by Kanye West
                for <em>My Beautiful Dark Twisted Fantasy</em> (2010).
              </p>
              <p
                className="text-stone-500 text-xs mt-4 tracking-wider"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                BUILT ON ZO · PRESS ESC TO CLOSE
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
