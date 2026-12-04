import React, { useState, useEffect, useRef, useContext, createContext, FormEvent, ReactNode } from "react";
import { ImageWithFallback } from "@/app/components/media/ImageWithFallback";
import { WhatsAppButton } from "@/app/components/WhatsAppButton";
import sovaLogo from "@/imports/sova.svg";
import salasiahPic from "@/imports/salasiah.jpeg";
import fadillahPic from "@/imports/fadillah.jpeg";
import waynePic from "@/imports/wayne.jpeg";
import sovaImg1 from "@/imports/image-1.png";
import sovaImg2 from "@/imports/image-2.png";
import sovaImg3 from "@/imports/image-3.png";
import heroClip from "@/imports/clips.mp4";
import screenshotICosec from "@/imports/product-i-cosec.png";
import screenshotGaugeAi from "@/imports/product-gauge-ai.png";
import screenshotAnchorTime from "@/imports/product-anchor-time.png";
import screenshotESanctuary from "@/imports/product-e-sanctuary.png";
import screenshotIbuPintar from "@/imports/product-ibu-pintar.png";
import {
  Menu, X, ArrowRight, Linkedin, Instagram, Facebook, Twitter,
  Brain, Zap, BarChart3,
  Globe, CheckCircle, ChevronRight,
  Send, Shield, Cpu, Ruler, ExternalLink, Sun, Moon,
} from "lucide-react";

type Page = "home" | "about" | "services" | "products" | "rsvp";

const DISPLAY = "'Barlow Condensed', sans-serif";
const BODY    = "'DM Sans', sans-serif";
const GRAD    = "linear-gradient(125deg, #4F7DFF 0%, #8B5CF6 100%)";

// ══════════════════════════════════════════════════════════════
// THEME (dark / light toggle)
// ══════════════════════════════════════════════════════════════
type Theme = "dark" | "light";
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: "dark", toggle: () => {} });
const useTheme = () => useContext(ThemeContext);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("sova-theme") : null;
    return saved === "light" ? "light" : "dark";
  });
  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    window.localStorage.setItem("sova-theme", theme);
  }, [theme]);
  const toggle = () => setTheme(t => (t === "dark" ? "light" : "dark"));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all duration-200 ${className}`}
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

// ══════════════════════════════════════════════════════════════
// SCROLL ANIMATION PRIMITIVES
// ══════════════════════════════════════════════════════════════

function useInView(threshold = 0.12, once = false) {
  const ref  = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); if (once) observer.disconnect(); }
        else if (!once) setInView(false);
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);
  return { ref, inView };
}

function TextBlockReveal({
  children, blockColor = "#2d2d2d", delay = 0, duration = 860, className = "",
}: { children: ReactNode; blockColor?: string; delay?: number; duration?: number; className?: string }) {
  const { ref, inView } = useInView(0.15, false);
  const [textVisible,  setTextVisible]  = useState(false);
  const [blockPlaying, setBlockPlaying] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clearAll = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  useEffect(() => {
    clearAll();
    if (inView) {
      setTextVisible(false); setBlockPlaying(false);
      const t0 = setTimeout(() => {
        setBlockPlaying(true);
        const t1 = setTimeout(() => setTextVisible(true), delay + duration * 0.41);
        timers.current.push(t1);
      }, 32);
      timers.current.push(t0);
    } else { setTextVisible(false); setBlockPlaying(false); }
    return clearAll;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div style={{ opacity: textVisible ? 1 : 0, transition: "none" }}>{children}</div>
      <div aria-hidden style={{
        position: "absolute", inset: 0, backgroundColor: blockColor,
        pointerEvents: "none", zIndex: 1,
        clipPath: blockPlaying ? undefined : "inset(0 100% 0 0)",
        animation: blockPlaying ? `blockWipe ${duration}ms cubic-bezier(0.77,0,0.175,1) ${delay}ms both` : "none",
      }} />
    </div>
  );
}

function FadeUp({ children, delay = 0, distance = 26, className = "", once = false }: {
  children: ReactNode; delay?: number; distance?: number; className?: string; once?: boolean;
}) {
  const { ref, inView } = useInView(0.1, once);
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : `translateY(${distance}px)`,
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// LAYERED TEXT  (CSS-only reimplementation — no GSAP)
// ══════════════════════════════════════════════════════════════

const LAYERED_LINES = [
  { top: " ",         bottom: "INTELLIGENCE" },
  { top: "INTELLIGENCE",  bottom: "TRANSFORMS" },
  { top: "TRANSFORMS",      bottom: "MALAYSIA" },
  { top: "MALAYSIA",    bottom: "TOMORROW" },
  { top: "TOMORROW",      bottom: "BEGINS" },
  { top: "BEGINS",        bottom: "NOW" },
  { top: "NOW",           bottom: " " },
];

function LayeredText({ textProgress }: { textProgress: number }) {
  const LH = 44;
  const n = LAYERED_LINES.length;
  const center = Math.floor(n / 2);
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 0 -12px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      {LAYERED_LINES.map((line, i) => {
        const isEven = i % 2 === 0;
        const offset = (i - center) * 22;
        const threshold = (i / (n - 1)) * 0.6;
        const progress  = Math.max(0, Math.min(1, (textProgress - threshold) / 0.28));
        const shift     = -LH * progress;
        return (
          <li key={i} style={{
            height: LH, overflow: "hidden", flexShrink: 0,
            transform: `translateX(${offset}px) skew(${isEven ? "60deg,-30deg" : "0deg,-30deg"}) scaleY(${isEven ? 0.66667 : 1.33333})`,
          }}>
            <div style={{ transform: `translateY(${shift}px)`, transition: "none" }}>
              {[line.top, line.bottom].map((word, pi) => (
                <p key={pi} style={{
                  height: LH, lineHeight: `${LH - 2}px`, margin: 0, padding: "0 8px",
                  whiteSpace: "nowrap", fontFamily: DISPLAY, fontWeight: 900,
                  fontSize: "clamp(28px, 3.2vw, 46px)", color: "white", letterSpacing: "-0.02em",
                }}>
                  {word}
                </p>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// ══════════════════════════════════════════════════════════════
// IMAGE DECK  (CSS fan carousel + scroll parallax)
// ══════════════════════════════════════════════════════════════

const DECK_IMAGES = [
  { url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=85", alt: "AI digital" },
  { url: "https://images.unsplash.com/photo-1677442135131-4d7c123aef1c?auto=format&fit=crop&w=600&q=85", alt: "AI chip" },
  { url: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?auto=format&fit=crop&w=600&q=85", alt: "AI sphere" },
  { url: "https://images.unsplash.com/photo-1531538512164-e6c51ea63d20?auto=format&fit=crop&w=600&q=85", alt: "Business professionals" },
  { url: "https://images.unsplash.com/photo-1581981657871-77c0d8adc84d?auto=format&fit=crop&w=600&q=85", alt: "Kuala Lumpur" },
  { url: "https://images.unsplash.com/photo-1579565585623-299b4f4730c2?auto=format&fit=crop&w=600&q=85", alt: "City skyline" },
];

// Asymmetric 2-column mosaic — scroll parallax via Ken Burns per image
function ImageMosaic({ scrollProgress: p }: { scrollProgress: number }) {
  const col: React.CSSProperties = {
    display: "flex", flexDirection: "column", gap: 12, flexShrink: 0,
  };
  const cell = (h: number, shadow = false): React.CSSProperties => ({
    width: "100%", height: h, borderRadius: 14, overflow: "hidden",
    flexShrink: 0,
    boxShadow: shadow
      ? "0 24px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)"
      : "0 12px 36px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.03)",
  });
  const imgStyle = (rate: number): React.CSSProperties => ({
    width: "100%", height: "145%", objectFit: "cover", objectPosition: "center",
    display: "block",
    transform: `translateY(${-p * rate}%)`,
    transition: "transform 0.08s linear",
    userSelect: "none" as const,
  });

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", width: 400, flexShrink: 0 }}>
      {/* Left column — starts 40px lower */}
      <div style={{ ...col, width: 188, paddingTop: 40 }}>
        <div style={cell(268, true)}>
          <img src={sovaImg1} alt="SOVA — government engagement" draggable={false} style={imgStyle(18)} />
        </div>
        <div style={cell(148)}>
          <img src={sovaImg2} alt="SOVA — strategic meeting" draggable={false} style={imgStyle(28)} />
        </div>
      </div>
      {/* Right column — starts flush top */}
      <div style={{ ...col, width: 188 }}>
        <div style={cell(176)}>
          <img src={sovaImg3} alt="SOVA — Asia Pacific Sustainability Conference" draggable={false} style={imgStyle(22)} />
        </div>
        <div style={cell(252, true)}>
          <img src={DECK_IMAGES[3].url} alt={DECK_IMAGES[3].alt} draggable={false} style={imgStyle(14)} />
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// IMPACT SECTION  (sticky-scroll wrapper)
// ══════════════════════════════════════════════════════════════

function ImpactSection() {
  const wrapperRef    = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect    = el.getBoundingClientRect();
      const total   = el.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.max(0, Math.min(1, -rect.top / total)) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={wrapperRef} style={{ height: "180vh" }} className="mobile-impact-section relative">
      <div className="sticky top-0 h-screen bg-[var(--bg-card)] border-t border-b border-[var(--border)]">
        <div className="mobile-impact-shell h-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-[1fr_560px] gap-0 items-center">

          {/* ── Left column ── */}
          <div className="mobile-impact-copy py-16 lg:py-0 lg:pr-8">
            <FadeUp once>
              <div className="text-[10px] uppercase tracking-[0.38em] text-[var(--text-secondary)] mb-10">
                The Turning Point
              </div>
            </FadeUp>

            {/* Layered text shifted ~32px right of its natural start */}
            <div className="mobile-layered-text mb-10" style={{ paddingLeft: 32 }}>
              <LayeredText textProgress={Math.max(0, Math.min(1, (scrollProgress - 0.05) / 0.8))} />
            </div>

            <FadeUp delay={180} once>
              <p className="text-[var(--text-emphasis)] text-base md:text-lg leading-relaxed mb-4 max-w-sm" style={{ fontFamily: BODY }}>
                We don't just implement AI.{" "}
                <span className="text-[var(--text-primary)] font-medium">We rewrite what's possible</span> for
                the organisations bold enough to ask for more.
              </p>
            </FadeUp>
            <FadeUp delay={280} once>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-sm" style={{ fontFamily: BODY }}>
                Every client we work with discovers the same truth: the distance between where
                you are and where AI can take you is smaller than you think — and the leap is
                more transformative than you imagined.
              </p>
            </FadeUp>

            <FadeUp delay={420} once>
              <div className="mt-10 flex items-center gap-3">
                <div className="w-6 h-px bg-[var(--border-strong)]" />
                <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--text-tertiary)]">
                  Scroll to explore
                </span>
              </div>
            </FadeUp>
          </div>

          {/* ── Right column: mosaic sits flush right ── */}
          <div className="hidden lg:flex justify-end items-center h-full">
            <ImageMosaic scrollProgress={scrollProgress} />
          </div>

          {/* Mobile */}
          <div className="mobile-impact-mosaic flex lg:hidden justify-center pb-16">
            <ImageMosaic scrollProgress={scrollProgress} />
          </div>
        </div>

        {/* Scroll progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--bg-subtle)]">
          <div
            className="h-full bg-[#4F7DFF]"
            style={{ width: `${scrollProgress * 100}%`, transition: "width 0.1s linear" }}
          />
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// LOGO
// ══════════════════════════════════════════════════════════════
function SovaLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { theme } = useTheme();
  const hMap = { sm: 20, md: 24, lg: 32 };
  const subSz = { sm: "text-[10px]", md: "text-[11px]", lg: "text-sm" };
  const h = hMap[size];
  return (
    <div className="flex items-center select-none">
      <img
        src={sovaLogo}
        alt="SOVA"
        draggable={false}
        style={{
          height: h, width: "auto", display: "block",
          mixBlendMode: theme === "dark" ? ("screen" as const) : ("normal" as const),
          filter: theme === "dark" ? "none" : "invert(1)",
        }}
      />
      <div className="w-px bg-[var(--text-primary)]/35 mx-2.5 flex-shrink-0" style={{ height: Math.round(h * 0.72) }} />
      <span className={`text-[var(--text-primary)] font-light uppercase tracking-[0.18em] ${subSz[size]}`} style={{ fontFamily: DISPLAY }}>
        Intelligence
      </span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// LOADING SCREEN  — SOVA left · line · Intelligence right
// ══════════════════════════════════════════════════════════════
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 350);
    const t2 = setTimeout(() => setPhase(2), 850);
    const t3 = setTimeout(() => setPhase(3), 2400);
    const t4 = setTimeout(onComplete, 3150);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
      style={{ opacity: phase === 3 ? 0 : 1, transition: "opacity 0.75s ease", pointerEvents: phase === 3 ? "none" : "all", fontFamily: DISPLAY }}
    >
      <div className="flex items-center">

        {/* ── SOVA — LEFT of the centre line ── */}
        <div style={{
          opacity:    phase >= 2 ? 1 : 0,
          transform:  `translateX(${phase >= 2 ? 0 : 36}px)`,
          transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          paddingRight: 28,
        }}>
          <img
            src={sovaLogo}
            alt="SOVA"
            draggable={false}
            style={{ height: "clamp(52px, 10vw, 90px)", width: "auto", mixBlendMode: "screen" as const, display: "block" }}
          />
        </div>

        {/* Centre line */}
        <div style={{
          width: 1.5, background: "white",
          height: phase >= 1 ? 72 : 0,
          transition: "height 0.55s cubic-bezier(0.16,1,0.3,1)",
          flexShrink: 0,
        }} />

        {/* ── Intelligence — RIGHT of the centre line ── */}
        <div style={{
          opacity:    phase >= 2 ? 1 : 0,
          // starts just left of its final position (near the line) → slides right to final
          transform:  `translateX(${phase >= 2 ? 0 : -36}px)`,
          transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          fontWeight: 300,
          fontSize:   "clamp(15px, 3.2vw, 24px)",
          letterSpacing: "0.24em",
          textTransform: "uppercase" as const,
          color:      "rgba(255,255,255,0.85)",
          paddingLeft: 28,
        }}>
          Intelligence
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// CONNECTIVE LAYER  — particles assemble into the SOVA wordmark,
// stitched together by a live mesh; the cursor disturbs it, a click scatters it.
// ══════════════════════════════════════════════════════════════
type MeshParticle = {
  x: number; y: number; vx: number; vy: number;
  tx: number; ty: number; form: boolean; delay: number; seed: number; col: string;
};

function ConnectiveLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, raf = 0, visible = true, start = performance.now();
    let ps: MeshParticle[] = [];
    let links: [number, number][] = [];
    let formCount = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const colour = (c: number, a: number) => {
      const k = Math.max(0, Math.min(1, c));
      return `rgba(${Math.round(79 + 60 * k)},${Math.round(125 - 33 * k)},${Math.round(255 - 9 * k)},${a})`;
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Sample the wordmark (desktop only — on small screens the headline needs the room)
      type T = { x: number; y: number; gx: number; gy: number };
      let targets: T[] = [];
      links = [];
      const regionX = W * 0.56, regionW = W * 0.39;
      if (W >= 1024) {
        const off = document.createElement("canvas");
        const o = off.getContext("2d", { willReadFrequently: true })!;
        const font = (s: number) => `900 ${s}px 'Barlow Condensed', sans-serif`;
        o.font = font(200);
        let fs = Math.min(200 * regionW / o.measureText("SOVA").width, H * 0.55);
        off.width = Math.ceil(regionW); off.height = Math.ceil(fs * 1.05);
        o.font = font(fs); o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#fff";
        o.fillText("SOVA", off.width / 2, off.height / 2 + fs * 0.04);
        const data = o.getImageData(0, 0, off.width, off.height).data;
        const top = H * 0.52 - off.height / 2;
        const sample = (s: number) => {
          const out: T[] = [];
          for (let y = 0; y < off.height; y += s) for (let x = 0; x < off.width; x += s)
            if (data[(y * off.width + x) * 4 + 3] > 140) out.push({ x: regionX + x, y: top + y, gx: (x / s) | 0, gy: (y / s) | 0 });
          return out;
        };
        let step = Math.max(5, Math.round(fs / 42));
        targets = sample(step);
        while (targets.length > 1100) targets = sample(++step);

        // Mesh: link each point to its grid neighbours — the "connective layer"
        const idx = new Map<string, number>();
        targets.forEach((t, i) => idx.set(`${t.gx},${t.gy}`, i));
        targets.forEach((t, i) => {
          for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) {
            const j = idx.get(`${t.gx + dx},${t.gy + dy}`);
            if (j !== undefined && (dx === 0 || dy === 0 || Math.random() < 0.22)) links.push([i, j]);
          }
        });
      }

      // 2. Particles: formation points first (indices match `links`), then ambient drifters
      formCount = targets.length;
      ps = targets.map(t => {
        const c = (t.x - regionX) / regionW;
        return {
          x: reduce ? t.x : Math.random() * W, y: reduce ? t.y : Math.random() * H,
          vx: 0, vy: 0, tx: t.x, ty: t.y, form: true,
          delay: reduce ? 0 : 250 + c * 1100 + Math.random() * 450,
          seed: Math.random() * Math.PI * 2, col: colour(c, 0.95),
        };
      });
      const ambient = Math.round(Math.min(85, (W * H) / 17000));
      for (let i = 0; i < ambient; i++) {
        const c = Math.random();
        ps.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          tx: 0, ty: 0, form: false, delay: 0, seed: Math.random() * 6.28, col: colour(c, 0.7),
        });
      }
      start = performance.now();
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = now - start;
      const light = themeRef.current === "light";
      ctx.clearRect(0, 0, W, H);

      // Soft light pool under the cursor
      if (mouse.active && !reduce) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
        g.addColorStop(0, light ? "rgba(79,125,255,0.10)" : "rgba(79,125,255,0.13)");
        g.addColorStop(1, "rgba(79,125,255,0)");
        ctx.fillStyle = g; ctx.fillRect(mouse.x - 220, mouse.y - 220, 440, 440);
      }

      // Physics
      const R = 130;
      for (const p of ps) {
        if (p.form) {
          if (t > p.delay) {
            const bx = Math.sin(now * 0.0011 + p.seed) * 1.2;
            const by = Math.cos(now * 0.0009 + p.seed) * 1.2;
            p.vx += (p.tx + bx - p.x) * 0.042;
            p.vy += (p.ty + by - p.y) * 0.042;
            p.vx *= 0.83; p.vy *= 0.83;
          } else { p.vx *= 0.97; p.vy *= 0.97; }
        } else {
          const sp = Math.hypot(p.vx, p.vy);
          if (sp > 0.5) { p.vx *= 0.96; p.vy *= 0.96; }
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
        if (mouse.active && !reduce) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) * (p.form ? 2.4 : 0.5);
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        p.x += p.vx; p.y += p.vy;
      }

      // Wordmark mesh (only short links render, so a scattered mesh dissolves and re-knits)
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = light ? "rgba(79,125,255,0.30)" : "rgba(110,135,255,0.22)";
      ctx.beginPath();
      for (const [i, j] of links) {
        const a = ps[i], b = ps[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        if (dx * dx + dy * dy < 1100) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
      }
      ctx.stroke();

      // Ambient network
      for (let i = formCount; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 140) {
          ctx.strokeStyle = `rgba(79,125,255,${(light ? 0.16 : 0.12) * (1 - d / 140)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }

      // Cursor threads — the cursor becomes a node in the network
      if (mouse.active && !reduce) {
        let n = 0;
        for (let i = 0; i < ps.length && n < 46; i += 3) {
          const p = ps[i];
          const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (d < 190) {
            ctx.strokeStyle = `rgba(139,92,246,${0.45 * (1 - d / 190)})`;
            ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y); ctx.stroke();
            n++;
          }
        }
      }

      // Nodes
      for (const p of ps) {
        ctx.fillStyle = p.col;
        const s = p.form ? 1.8 : 1.4;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= W && mouse.y <= H && e.pointerType === "mouse";
    };
    const onLeave = () => { mouse.active = false; };
    const onDown = (e: PointerEvent) => {
      if (reduce) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > W || y > H) return;
      if ((e.target as HTMLElement).closest("button, a, input, textarea")) return;
      for (const p of ps) {
        const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
        const kick = (p.form ? 14 : 4) + Math.random() * 16;
        p.vx += (dx / d) * kick * (0.4 + 300 / (d + 300));
        p.vy += (dy / d) * kick * (0.4 + 300 / (d + 300));
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 180); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });

    build();
    document.fonts?.load("900 100px 'Barlow Condensed'").then(build).catch(() => {});
    raf = requestAnimationFrame(frame);
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ══════════════════════════════════════════════════════════════
// TICKER
// ══════════════════════════════════════════════════════════════
const TICKER_WORDS = [
  "Applied AI","Automation & Ecosystem Designs","Johor Bahru · KL","Zhejiang University MOU",
  "Cyberjaya AI-Exchange","SOVA Rise™","Graphen Partnership","Digital Workflows",
  "Workforce Development","Digital Nation","Data Intelligence","Innovation",
];

function Ticker() {
  const items = [...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS];
  return (
    <div className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-page)] py-3">
      <div className="flex whitespace-nowrap" style={{ animation: "ticker 34s linear infinite" }}>
        {items.map((w, i) => (
          <span key={i} className="inline-flex items-center text-[10px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
            <span className="px-5">{w}</span>
            <span className="text-[var(--text-tertiary)] mx-1">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// SHARED ATOMS
// ══════════════════════════════════════════════════════════════
function Label({ children }: { children: string }) {
  return (
    <div className="text-[10px] uppercase tracking-[0.38em] text-[var(--text-secondary)] mb-8">
      {children}
    </div>
  );
}

function Statement({ lines }: { lines: string[] }) {
  return (
    <div className="px-6 md:px-16 py-20 md:py-28 border-y border-[var(--border)] bg-[var(--bg-page)]">
      <div className="max-w-5xl space-y-1">
        {lines.map((line, i) => (
          <TextBlockReveal key={i} blockColor="#2d2d2d" delay={i * 130} duration={880}>
            <p style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: "calc(var(--sf) * 2.8)", lineHeight: 1.1, color: "white" }}>
              {line}
            </p>
          </TextBlockReveal>
        ))}
      </div>
    </div>
  );
}

function ThreadsIcon({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
    </svg>
  );
}

// ══════════════════════════════════════════════════════════════
// NAVBAR
// ══════════════════════════════════════════════════════════════
function Navbar({ page, go }: { page: Page; go: (p: Page) => void }) {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links: [string, Page][] = [["About","about"],["Services","services"],["Products","products"]];
  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[var(--bg-page)]/92 backdrop-blur-md border-b border-[var(--border)]" : ""}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-[72px]">
          <button onClick={() => { go("home"); setOpen(false); }} className="flex-shrink-0 hover:opacity-80 transition-opacity">
            <SovaLogo />
          </button>
          <div className="hidden md:flex items-center gap-7">
            {links.map(([label, p]) => (
              <button key={p} onClick={() => go(p)} className={`text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-[var(--text-primary)] ${page === p ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}>{label}</button>
            ))}
            <button onClick={() => go("rsvp")} className="ml-3 px-5 py-2 rounded-full border border-[var(--text-primary)]/25 text-[var(--text-primary)] text-[11px] uppercase tracking-[0.16em] hover:bg-[var(--text-primary)] hover:text-[var(--bg-page)] hover:border-[var(--text-primary)] transition-all duration-200">
              Contact
            </button>
            <ThemeToggle className="ml-1" />
          </div>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => setOpen(!open)} className="text-[var(--text-primary)] p-1 min-h-[48px] min-w-[48px] flex items-center justify-center">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 bg-[var(--bg-page)] flex flex-col pt-20 px-8 md:hidden transition-all duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col gap-6 pt-6">
          {links.map(([label, p]) => (
            <button key={p} onClick={() => { go(p); setOpen(false); }} className="text-left text-4xl font-black text-[var(--text-primary)] uppercase tracking-tight hover:text-[var(--text-emphasis)] transition-colors" style={{ fontFamily: DISPLAY }}>{label}</button>
          ))}
          <button onClick={() => { go("rsvp"); setOpen(false); }} className="text-left text-4xl font-black text-[var(--text-primary)] uppercase tracking-tight hover:text-[var(--text-emphasis)] transition-colors" style={{ fontFamily: DISPLAY }}>Contact</button>
        </div>
        <div className="mt-auto pb-10 border-t border-[var(--border)] pt-8">
          <p className="text-[var(--text-secondary)] text-xs uppercase tracking-[0.2em]">Cyberjaya · Johor Bahru, Malaysia</p>
        </div>
      </div>
    </>
  );
}

// ══════════════════════════════════════════════════════════════
// FOOTER
// ══════════════════════════════════════════════════════════════
function Footer({ go }: { go: (p: Page) => void }) {
  return (
    <footer className="bg-[var(--bg-page-alt)] border-t border-[var(--border)] px-6 md:px-16 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <SovaLogo size="lg" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--text-tertiary)] mb-5">Navigate</p>
            <div className="flex flex-col gap-3">
              {([['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Products', 'products'], ['Contact', 'rsvp']] as [string, Page][]).map(([l, p]) => (
                <button key={p} onClick={() => go(p)} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-left" style={{ fontFamily: BODY }}>{l}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--text-tertiary)] mb-5">Connect</p>
            <div className="flex flex-wrap gap-3 mb-5">
              {[
                { href: "https://www.linkedin.com/company/sovaintelligence/", label: "LinkedIn", Icon: Linkedin },
                { href: "https://www.facebook.com/SOVAintell/", label: "Facebook", Icon: Facebook },
                { href: "https://www.instagram.com/sovaintell/", label: "Instagram", Icon: Instagram },
                { href: "https://x.com/SOVAintell", label: "X", Icon: Twitter },
                { href: "https://www.threads.com/@sovaintell", label: "Threads", Icon: ThreadsIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={label}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]/20 transition-all duration-200"
                >
                  <Icon size={16} className="shrink-0" />
                </a>
              ))}
            </div>
            <p className="text-[var(--text-tertiary)] text-sm leading-relaxed max-w-xs" style={{ fontFamily: BODY }}>
              SOVA Intelligence (M) Sdn Bhd<br />
              Level 1, CoPlace 10<br />
              Block 2330, Century Square, Jalan Usahawan,<br />
              Off Persiaran Multimedia, 63000 CYBERJAYA.
            </p>
          </div>
        </div>
        <div className="border-t border-[var(--border)] pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-[10px] text-[var(--text-tertiary)] uppercase tracking-[0.18em]">© 2026 SOVA. All rights reserved.</p>
          <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-[0.18em]">CYBERJAYA · Johor Bahru, Malaysia</p>
        </div>
      </div>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════
// HOME PAGE
// ══════════════════════════════════════════════════════════════
const PARTNER_NAMES = [
  "Zhejiang University","Graphen","SustNET","KUSKOP",
  "Cyberview","UTM","UTHM","SIRIM CALIBRATION",
  "JLG Corporate Edge","Press KL",
];

const HOME_SERVICES = [
  { icon: Brain,         title: "AI & Advanced Analytics",          desc: "Generative AI, machine learning, predictive analytics and RPA — turning data into decisive action." },
  { icon: Zap,           title: "Intelligent Automation",           desc: "Engineering connected automation paths tailored around your existing operational software." },
  { icon: BarChart3,     title: "Enterprise Intelligence",          desc: "Executive dashboards, data warehousing and real-time analytics that transform raw data into clarity." },
  { icon: Shield,        title: "Cybersecurity & Digital Resilience", desc: "Cybersecurity frameworks, security monitoring and threat intelligence to protect your operations." },
  { icon: Globe,         title: "IoT & Smart Infrastructure",       desc: "IoT sensors, edge computing and remote monitoring for intelligent, connected environments." },
  { icon: Cpu,           title: "Digital Twins & Emerging Tech",    desc: "Digital twin platforms, simulation modelling and scenario analysis for future-ready decision-making." },
  { icon: Ruler,         title: "Measurement & Calibration",        desc: "Accredited measurement, metrology and on-site capabilities supporting precision, traceability and reliability through SIRIM Calibration." },
];

const WHY_US = [
  { tag: "Enterprise Solutions",  title: "Workflow automation that delivers.",      desc: "Eliminating fragmented manual tracking to slash back-office reporting delays. We build connected automation paths engineered around your existing operational software." },
  { tag: "Decision Intelligence", title: "From raw data to real-time insight.",     desc: "Transforming raw institutional data into predictive dashboards that give leadership the clarity to act — not just report." },
  { tag: "Ecosystem Activation",  title: "Scalable blueprints for growth.",         desc: "Designing compliant technical blueprints built for corporate and ministry infrastructure, with Cyberjaya AI-Exchange and KPYPJ as anchors." },
  { tag: "Personal Solutions",    title: "AI literacy that sticks.",                desc: "Mastery of applied AI tools, smart prompting frameworks, and automated workflows — transitioning your team from awareness to execution." },
];

function HomePage({ go }: { go: (p: Page) => void }) {
  const logoItems = [...PARTNER_NAMES, ...PARTNER_NAMES, ...PARTNER_NAMES, ...PARTNER_NAMES, ...PARTNER_NAMES];

  return (
    <div style={{ fontFamily: BODY }}>

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col bg-[var(--bg-page)] overflow-hidden">
        <div className="relative flex-1 flex flex-col min-h-[88vh]">
        <ConnectiveLayer />
        <div className="hidden lg:flex absolute right-16 bottom-4 z-10 items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[var(--text-tertiary)] pointer-events-none select-none">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inset-0 rounded-full bg-[#4F7DFF]" style={{ animation: "statusPing 1.8s cubic-bezier(0,0,0.2,1) infinite" }} />
            <span className="relative w-1.5 h-1.5 rounded-full bg-[#4F7DFF]" />
          </span>
          The connective layer · move to disturb · click to scatter
        </div>
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 md:px-16 pt-28 pb-0 pointer-events-none [&_button]:pointer-events-auto">
          <div className="text-[10px] uppercase tracking-[0.38em] text-[var(--text-secondary)] mb-8">
            Cyberjaya · Johor Bahru, Malaysia
          </div>
          <h1 className="mobile-hero-title font-black leading-[0.91] tracking-tight text-[var(--text-primary)] mb-8" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 9.2)", letterSpacing: "0.02em", wordSpacing: "0.14em" }}>
            Applied AI.
            <br />
            <span style={{ background: GRAD, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "0.01em", wordSpacing: "0.12em" }}>
              Real-World<br />Execution.
            </span>
          </h1>
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-10 max-w-md font-light">
            Practical, inclusive AI for organisations that need more than strategy — they need results. 
          </p>
          <div>
            <button onClick={() => go("about")} className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--text-primary)] text-[var(--bg-page)] font-bold text-xs uppercase tracking-[0.16em] rounded-full hover:bg-[var(--text-primary)]/90 transition-all">
              Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
        </div>
        <div className="relative z-10 mt-14">
          <video autoPlay loop muted playsInline className="w-full h-[60vh] md:h-[80vh] object-cover">
            <source src={heroClip} type="video/mp4" />
          </video>
        </div>
        <div className="relative z-10 mt-20"><Ticker /></div>
      </section>

      {/* ── MILESTONE ─────────────────────────────────────────── */}
      <section className="bg-[var(--bg-page)] py-24 md:py-36 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>The Impact</Label></FadeUp>
          <TextBlockReveal blockColor="#2d2d2d" duration={920} className="mb-16">
            <h2 className="mobile-impact-title font-black text-[var(--text-primary)] leading-tight max-w-4xl" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 4.8)", lineHeight: 1.08 }}>
              Most organisations aren't lacking technology — they're struggling with execution. SOVA builds the connective layer that turns investment into measurable impact.
            </h2>
          </TextBlockReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--bg-subtle)]">
            {([["100%","Client-Focused"],["7","Core Capabilities"],["25+","Years of Leadership Experience"]] as [string,string][]).map(([v, l], i) => (
              <FadeUp key={l} delay={i * 100} className="bg-[var(--bg-page)]">
                <div className="p-10 md:p-14">
                  <div className="font-black text-[var(--text-primary)] mb-2" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 5)", lineHeight: 1 }}>{v}</div>
                  <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--text-secondary)]">{l}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATEMENT 1 ───────────────────────────────────────── */}
      <Statement lines={[
        "Most organisations are not lacking technology.",
        "They are struggling with execution.",
      ]} />

      {/* ── WHO WE ARE ────────────────────────────────────────── */}
      <section className="bg-[var(--bg-card)] py-24 md:py-36 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>Who We Are</Label></FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <TextBlockReveal blockColor="#2d2d2d" duration={880} className="mb-6">
                <h2 className="mobile-section-title font-black text-[var(--text-primary)] leading-tight" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.4)", lineHeight: 1.1 }}>
                  Bridging global AI research with local operational needs.
                </h2>
              </TextBlockReveal>
              <FadeUp delay={200}><p className="text-[var(--text-secondary)] leading-relaxed mb-4 text-sm md:text-base">SOVA Intelligence (M) Sdn Bhd is a Malaysian Applied AI, Automation & Ecosystem Designs company. We build the connective layer between advanced global research and on-the-ground operational realities — fixing the fundamentals first, then scaling intelligently.</p></FadeUp>
              <FadeUp delay={320}><p className="text-[var(--text-secondary)] leading-relaxed mb-8 text-sm md:text-base">From Johor Bahru to Kuala Lumpur, we turn technology investments into structured execution, measurable impact, and real-world outcomes for enterprises, governments, and communities alike.</p></FadeUp>
              <FadeUp delay={440}>
                <button onClick={() => go("about")} className="text-sm text-[#4F7DFF] hover:text-[var(--text-primary)] transition-colors flex items-center gap-2 group">
                  Our full story <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </FadeUp>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Brain,         title: "Applied AI",          desc: "Generative AI, ML and predictive analytics for real outcomes" },
                { icon: Zap,           title: "Automation",          desc: "Connected workflow automation built around your existing systems" },
                { icon: BarChart3,     title: "Data Intelligence",   desc: "Executive dashboards and real-time analytics platforms" },
                { icon: Shield,        title: "Digital Resilience",  desc: "Cybersecurity frameworks and threat intelligence" },
                { icon: Ruler,         title: "Measurement & Calibration", desc: "ISO/IEC 17025-accredited measurement capabilities through SIRIM Calibration" },
              ].map(({ icon: Icon, title, desc }, i) => (
                <FadeUp key={title} delay={i * 110} distance={20}>
                  <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-lg p-5 md:p-6 hover:border-[#4F7DFF]/40 hover:-translate-y-0.5 transition-all cursor-default h-full">
                    <Icon size={20} className="text-[#4F7DFF] mb-4" />
                    <h3 className="text-[var(--text-primary)] font-bold text-sm mb-1">{title}</h3>
                    <p className="text-[var(--text-secondary)] text-xs leading-relaxed">{desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND FILM ────────────────────────────────────────── */}
      <section className="bg-[var(--bg-page)] py-20 md:py-28 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeUp once>
            <div className="text-[10px] uppercase tracking-[0.38em] text-[var(--text-secondary)] mb-6">Our Story</div>
          </FadeUp>
          <FadeUp delay={80} once>
            <div style={{
              position: "relative",
              paddingTop: "56.25%", // 16:9
              borderRadius: 16,
              overflow: "hidden",
              background: "#0d0d0d",
              border: "1px solid #1e1e1e",
              boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
            }}>
              <iframe
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                src="https://www.youtube.com/embed/_CR03OZaIrQ?si=9ZVh-cN3_qaeWQyG"
                title="SOVA — Our Story"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────── */}
      <section className="bg-[var(--bg-page)] py-24 md:py-36 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>What We Do</Label></FadeUp>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <FadeUp delay={80}>
              <h2 className="mobile-section-title font-black text-[var(--text-primary)] leading-tight max-w-xl" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.4)", lineHeight: 1.1 }}>
                Capabilities built for Malaysia's AI era.
              </h2>
            </FadeUp>
            <FadeUp delay={160}>
              <button onClick={() => go("services")} className="mt-6 md:mt-0 flex-shrink-0 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors flex items-center gap-2 group">
                All services <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </FadeUp>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOME_SERVICES.map(({ icon: Icon, title, desc }, i) => (
              <FadeUp key={title} delay={i * 70} distance={18}>
                <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-7 hover:border-[#4F7DFF]/30 hover:bg-[var(--bg-card-hover)] transition-all cursor-default group h-full">
                  <div className="w-10 h-10 rounded-md bg-[#4F7DFF]/10 flex items-center justify-center mb-5 group-hover:bg-[#4F7DFF]/20 transition-colors">
                    <Icon size={18} className="text-[#4F7DFF]" />
                  </div>
                  <h3 className="text-[var(--text-primary)] font-bold text-sm mb-2">{title}</h3>
                  <p className="text-[var(--text-tertiary)] text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATEMENT 2 ───────────────────────────────────────── */}
      <Statement lines={[
        "Fix the fundamentals. Build the connective layer.",
        "Then scale — without friction.",
      ]} />

      {/* ── PARTNERS ──────────────────────────────────────────── */}
      <section className="bg-[var(--bg-card)] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-16 mb-10">
          <FadeUp><Label>Our Partners</Label></FadeUp>
          <FadeUp delay={100}>
            <h2 className="font-black text-[var(--text-primary)] mb-4" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3)", lineHeight: 1.1 }}>
              Strategic partners driving applied AI across Malaysia and the region.
            </h2>
          </FadeUp>
          <FadeUp delay={200}>
            <p className="text-[var(--text-tertiary)] max-w-lg text-sm leading-relaxed">
              From Zhejiang University to Cyberjaya AI-Exchange, our ecosystem of partners enables technology transfer, applied innovation, and scalable AI deployment across Southeast Asia.
            </p>
          </FadeUp>
        </div>

        <div className="overflow-hidden border-y border-[var(--border)] py-5">
          <div className="flex w-max whitespace-nowrap items-center" style={{ animation: "ticker 83s linear infinite", willChange: "transform" }}>
            {[...logoItems, ...logoItems, ...logoItems].map((name, i) => (
              <div key={`${name}-${i}`} className="inline-flex items-center px-4 shrink-0">
                <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded px-8 py-4 min-w-[140px] text-center">
                  <span className="text-[var(--text-tertiary)] text-[10px] uppercase tracking-[0.22em] font-semibold">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <FadeUp delay={100} className="max-w-7xl mx-auto px-6 md:px-16 pt-10">
          <p className="text-[var(--text-tertiary)] text-sm leading-relaxed max-w-2xl">
            Through Memoranda of Understanding with leading government bodies, universities, and industry consortiums, SOVA formalises its commitment to long-term, transformative AI partnerships across Malaysia and the region.
          </p>
        </FadeUp>
      </section>

      {/* ── IMPACT SECTION (new) ──────────────────────────────── */}
      <ImpactSection />

      {/* ── WHY US ────────────────────────────────────────────── */}
      <section className="bg-[var(--bg-page)] py-24 md:py-36 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>What can we do for you?</Label></FadeUp>
          <FadeUp delay={80}>
            <h2 className="mobile-section-title font-black text-[var(--text-primary)] mb-12 max-w-xl" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.4)", lineHeight: 1.1 }}>
              Something meaningful for everyone.
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHY_US.map(({ tag, title, desc }, i) => (
              <FadeUp key={tag} delay={i * 90} distance={20}>
                <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-8 md:p-10 hover:border-[var(--border-strong)] hover:-translate-y-0.5 transition-all h-full">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#4F7DFF] mb-3">{tag}</div>
                  <h3 className="font-black text-[var(--text-primary)] mb-4" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 1.9)", lineHeight: 1.1 }}>{title}</h3>
                  <p className="text-[var(--text-tertiary)] text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN US ───────────────────────────────────────────── */}
      <section className="bg-[var(--bg-page)] py-32 md:py-48 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>Work With Us</Label></FadeUp>
          <TextBlockReveal blockColor="#2d2d2d" duration={1000} className="mb-10">
            <h2 className="mobile-join-title font-black text-[var(--text-primary)] leading-none" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 8.75)", lineHeight: 0.92 }}>
              Be part of<br />the movement.
            </h2>
          </TextBlockReveal>
          <FadeUp delay={200}>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => go("rsvp")} className="px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90" style={{ background: GRAD }}>
                Get in Touch
              </button>
              <button onClick={() => go("services")} className="px-8 py-4 rounded-full border border-[var(--text-primary)]/25 text-[var(--text-primary)] font-bold text-sm uppercase tracking-[0.14em] hover:bg-[var(--text-primary)] hover:text-[var(--bg-page)] hover:border-[var(--text-primary)] transition-all">
                Explore Services
              </button>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// ABOUT PAGE
// ══════════════════════════════════════════════════════════════
function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <div className="bg-[var(--bg-page)] pt-16" style={{ fontFamily: BODY }}>
      <section className="py-24 md:py-36 px-6 md:px-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>About Us</Label></FadeUp>
          <TextBlockReveal blockColor="#2d2d2d" duration={1000}>
            <h1 className="mobile-page-title font-black text-[var(--text-primary)] leading-tight" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 6.25)", lineHeight: 1.05 }}>
              Applied AI, Automation & Ecosystem Designs.
            </h1>
          </TextBlockReveal>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 bg-[var(--bg-card)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <FadeUp><Label>Our Mission</Label></FadeUp>
            <FadeUp delay={100}><p className="text-[var(--text-emphasis)] text-base md:text-lg leading-relaxed mb-5">SOVA Intelligence (M) Sdn Bhd (1651222-H) was built around one operational truth: most organisations are not lacking technology — they are struggling with execution. Manual reporting, disconnected systems, and fragmented workflows create costly friction long before AI can deliver value.</p></FadeUp>
            <FadeUp delay={200}><p className="text-[var(--text-secondary)] leading-relaxed mb-5 text-sm md:text-base">We build the connective layer that bridges advanced global research with local operational needs. By fixing the fundamentals first, we turn technology investments into structured execution, measurable impact, and real-world outcomes.</p></FadeUp>
            <FadeUp delay={300}><p className="text-[var(--text-secondary)] leading-relaxed text-sm md:text-base">Headquartered in Johor Bahru with operations across Kuala Lumpur, we work with enterprises, government ministries, and communities — delivering AI-powered, data-driven, outcome-focused transformation.</p></FadeUp>
          </div>
          <div className="space-y-5">
            {[
              { title: "Global to Local to the World", text: "We embrace global perspectives — through partnerships with Zhejiang University, Graphen, and SustNET — while creating solutions that generate value beyond borders." },
              { title: "Impact",                       text: "We measure success by the positive and lasting outcomes we create for people, organisations, and society. A 40–60% manual efficiency gain is a baseline, not a ceiling." },
              { title: "Responsible Innovation",       text: "Deploying secure, reliable systems that uphold corporate and data governance. Every solution we deliver is built to be compliant, auditable, and trustworthy." },
            ].map(({ title, text }, i) => (
              <FadeUp key={title} delay={i * 100} distance={16}>
                <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-lg p-7">
                  <h3 className="text-[var(--text-primary)] font-bold text-sm mb-3" style={{ fontFamily: DISPLAY }}>{title}</h3>
                  <p className="text-[var(--text-tertiary)] text-sm leading-relaxed">{text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 bg-[var(--bg-page)]">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>Leadership</Label></FadeUp>

          <div className="flex flex-col divide-y divide-[var(--border)]">
            {[
              { src: salasiahPic, name: "Dr. Salasiah Abbas",  role: "Chief Executive Officer",          alt: "Dr. Salasiah Abbas" },
              { src: fadillahPic, name: "Fadillah Iskandar",   role: "Director of Technology Integration", alt: "Fadillah Iskandar" },
              { src: waynePic,    name: "Wayne Yap",           role: "Director of International Business", alt: "Wayne Yap" },
            ].map(({ src, name, role, alt }, i) => (
              <FadeUp key={name} delay={i * 80} distance={32} className="py-20">
                <div className="flex flex-col items-center text-center max-w-sm mx-auto">
                  <div className="w-full rounded-2xl overflow-hidden mb-8" style={{ aspectRatio: "3/4" }}>
                    <ImageWithFallback
                      src={src}
                      alt={alt}
                      className="w-full h-full object-cover object-top"
                      style={name === "Wayne Yap" ? { transform: "scale(1.12)", transformOrigin: "top center" } : undefined}
                    />
                  </div>
                  <TextBlockReveal blockColor="#2d2d2d" duration={700}>
                    <h2 className="font-black text-[var(--text-primary)]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 2.75)" }}>{name}</h2>
                  </TextBlockReveal>
                  <FadeUp delay={120}>
                    <p className="text-[#4F7DFF] text-[10px] uppercase tracking-[0.28em] mt-2">{role}</p>
                  </FadeUp>
                </div>
              </FadeUp>
            ))}
          </div>

        </div>
      </section>

      <Statement lines={[
        "From strategy to deployment — we stand beside",
        "our partners at every stage of execution.",
      ]} />

      <section className="py-24 px-6 md:px-16 bg-[var(--bg-card)]">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>SOVA Rise™</Label></FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <TextBlockReveal blockColor="#2d2d2d" duration={880} className="mb-6">
                <h2 className="font-black text-[var(--text-primary)]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.25)" }}>AI upskilling built for real-world execution.</h2>
              </TextBlockReveal>
              <FadeUp delay={150}><p className="text-[var(--text-secondary)] leading-relaxed mb-5 text-sm md:text-base">SOVA Rise™ is our personal solutions programme — designed to transition participants from theoretical technology awareness into hands-on execution skills through applied AI tools, smart prompting frameworks, and automated workflow mastery.</p></FadeUp>
              <FadeUp delay={250}><p className="text-[var(--text-secondary)] leading-relaxed mb-8 text-sm md:text-base">Built around three core outcomes: Future Workforce Readiness, Core Capability & Resilience, and Productivity Optimisation — eliminating repetitive administrative overhead through smart digital assistants.</p></FadeUp>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[["Future Readiness","Applied AI tools & smart prompting frameworks"],["Core Capability","Hands-on execution & digital resilience"],["Productivity","Smart automation of daily administrative overhead"]].map(([track, desc], i) => (
                  <FadeUp key={track} delay={300 + i * 80} distance={14}>
                    <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-lg p-4 h-full">
                      <div className="text-[var(--text-primary)] text-xs font-bold mb-1" style={{ fontFamily: DISPLAY }}>{track}</div>
                      <div className="text-[var(--text-secondary)] text-xs leading-relaxed">{desc}</div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
            <FadeUp delay={120} distance={16}>
              <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-xl p-8">
                <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--text-secondary)] mb-6">Programme Highlights</p>
                <div className="space-y-5">
                  {[
                    "Delivered across Johor Bahru, Kuala Lumpur - Malaysia, Singapore and Indonesia with SIRIM CALIBRATION partnership framework",
                    "Rapid workflow assessments targeting 40–60% manual efficiency gains",
                    "Zhejiang University MOU enabling joint global-to-local technology deployment",
                    "Corporate cohorts aligned to enterprise workflow and automation needs",
                    "KUSKOP policy dialogue — AI literacy for entrepreneurs and women",
                    "Modular growth frameworks adaptable to ministry and corporate infrastructure",
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <CheckCircle size={14} className="text-[#4F7DFF] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--text-secondary)] text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 bg-[var(--bg-page)]">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>International Partnerships</Label></FadeUp>
          <FadeUp delay={80}><h2 className="font-black text-[var(--text-primary)] mb-12 max-w-2xl" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.25)" }}>Building bridges between Malaysian AI and the world.</h2></FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[
              { partner: "Zhejiang University", country: "People's Republic of China", desc: "MOU partnership enabling joint global-to-local technology deployment. The Zhejiang Business Station ASEAN Headquarters in Johor Bahru anchors our technology transfer and applied research collaboration." },
              { partner: "Graphen & SustNET",   country: "Strategic Technology Partners", desc: "Forming strategic ties to drive technology transfer and applied AI innovation across Malaysia — spanning intelligent data platforms, sustainable infrastructure, and ecosystem activation." },
              { partner: "SIRIM CALIBRATION", country: "Strategic Industry Collaboration", desc: "Strategic collaboration strengthening SOVA’s industrial capabilities through nationally recognised measurement and calibration expertise. The partnership connects SIRIM’s technical capabilities with SOVA’s market access, technology integration and growing industry network." },
            ].map(({ partner, country, desc }, i) => (
              <FadeUp key={partner} delay={i * 120} distance={18}>
                <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-8 h-full">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)] mb-3">{country}</div>
                  <h3 className="font-black text-[var(--text-primary)] mb-4" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 1.875)" }}>{partner}</h3>
                  <p className="text-[var(--text-tertiary)] text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
          <FadeUp><h2 className="font-black text-[var(--text-primary)]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 2.75)" }}>Ready to start your AI transformation?</h2></FadeUp>
          <FadeUp delay={150}><button onClick={() => go("rsvp")} className="flex-shrink-0 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.14em] text-white hover:opacity-90 transition-opacity" style={{ background: GRAD }}>Get in Touch</button></FadeUp>
        </div>
      </section>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// SERVICES PAGE
// ══════════════════════════════════════════════════════════════
const FULL_SERVICES = [
  { num: "01", icon: Brain,         title: "AI & Advanced Analytics",              headline: "From data to decision — at operational speed.",                      desc: "We deploy Generative AI, machine learning, predictive analytics and robotic process automation to transform how your organisation processes information and makes decisions. Every solution is engineered around your existing data infrastructure.", deliverables: ["Generative AI Integration","Machine Learning Model Deployment","Predictive Analytics Pipelines","Robotic Process Automation (RPA)","Natural Language Processing","AI Performance Monitoring"] },
  { num: "02", icon: Zap,           title: "Intelligent Automation & Digital Workflows", headline: "Less friction. More execution.",                              desc: "We engineer connected automation paths tailored directly around your existing operational software — eliminating fragmented manual tracking, slashing reporting delays, and building process orchestration that scales with your organisation.", deliverables: ["Workflow Automation Design","Process Orchestration Platforms","Legacy System Integration","Intelligent Document Processing","Back-office Reporting Automation","Cross-system Data Synchronisation"] },
  { num: "03", icon: BarChart3,     title: "Enterprise Intelligence & Data Platforms", headline: "Transform raw data into real-time predictive clarity.",          desc: "Executive dashboards, data warehousing, and real-time analytics that give leadership the information they need, the moment they need it — built to the scale and governance standards of enterprise and ministry environments.", deliverables: ["Executive Dashboard Development","Data Warehouse Architecture","Real-Time Analytics Infrastructure","Decision Intelligence Systems","KPI Monitoring & Alerting","Data Governance Frameworks"] },
  { num: "04", icon: Shield,        title: "Cybersecurity & Digital Resilience",   headline: "Secure the foundation. Protect the mission.",                       desc: "Deploying secure, reliable systems that uphold corporate and data governance. Our cybersecurity practice builds frameworks, monitors threats, and ensures the AI systems you deploy remain trustworthy, compliant, and resilient.", deliverables: ["Cybersecurity Framework Design","Security Monitoring Systems","Threat Intelligence Integration","Data Protection Compliance","AI System Security Audits","Incident Response Planning"] },
  { num: "05", icon: Globe,         title: "IoT & Smart Infrastructure",           headline: "Connect the physical. Command the digital.",                        desc: "IoT sensors, edge computing, and remote monitoring solutions that transform physical environments into intelligent, data-generating infrastructure — from smart offices to government facilities and industrial operations.", deliverables: ["IoT Sensor Network Deployment","Edge Computing Architecture","Remote Monitoring Dashboards","Smart Building Integration","Predictive Maintenance Systems","Infrastructure Digital Twins"] },
  { num: "06", icon: Cpu,           title: "Digital Twins & Emerging Technologies", headline: "Simulate today. Optimise tomorrow.",                              desc: "Digital twin platforms, simulation modelling, and scenario analysis tools that let your organisation test decisions, model futures, and deploy emerging technologies — from ASEAN technology transfer initiatives to Cyberjaya AI-Exchange ecosystem activation.", deliverables: ["Digital Twin Platform Development","Simulation & Scenario Modelling","Technology Transfer Programmes","Ecosystem Activation Blueprints","Emerging Tech Pilot Design","Zhejiang University Joint Deployments"] },
];

function ServicesPage({ go }: { go: (p: Page) => void }) {
  return (
    <div className="bg-[var(--bg-page)] pt-16" style={{ fontFamily: BODY }}>
      <section className="py-24 md:py-36 px-6 md:px-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <FadeUp><Label>What We Do</Label></FadeUp>
          <TextBlockReveal blockColor="#2d2d2d" duration={1000} className="mb-6">
            <h1 className="mobile-page-title font-black text-[var(--text-primary)] leading-[0.92]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 8.1)", lineHeight: 0.92 }}>
              A choice that<br />
              <span style={{ background: GRAD, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>changes everything.</span>
            </h1>
          </TextBlockReveal>
          <FadeUp delay={150}><p className="text-[var(--text-secondary)] text-base md:text-lg max-w-xl leading-relaxed">Six integrated capabilities — AI-powered, data-driven, outcome-focused — built to take Malaysian organisations from operational friction to structured execution.</p></FadeUp>
        </div>
      </section>

      {FULL_SERVICES.map(({ num, icon: Icon, title, headline, desc, deliverables }, i) => (
        <section key={num} className={`py-20 md:py-28 px-6 md:px-16 border-b border-[var(--border)] ${i % 2 === 1 ? "bg-[var(--bg-card)]" : "bg-[var(--bg-page)]"}`}>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <FadeUp><div className="flex items-center gap-4 mb-6"><span className="text-[10px] text-[var(--text-secondary)] tracking-[0.35em] font-mono">{num}</span><Icon size={17} className="text-[#4F7DFF]" /></div></FadeUp>
                <TextBlockReveal blockColor="#2d2d2d" duration={780} className="mb-3"><h2 className="font-black text-[var(--text-primary)]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 2.5)" }}>{title}</h2></TextBlockReveal>
                <FadeUp delay={100}><p className="text-lg text-[var(--text-secondary)] font-light italic mb-5 leading-relaxed">"{headline}"</p></FadeUp>
                <FadeUp delay={200}><p className="text-[var(--text-tertiary)] text-sm leading-relaxed">{desc}</p></FadeUp>
              </div>
              <FadeUp delay={120} distance={16}>
                <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-xl p-8 h-full">
                  <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--text-secondary)] mb-6">Deliverables</p>
                  <div className="space-y-4">
                    {deliverables.map((d, j) => (
                      <div key={j} className="flex gap-3 items-center">
                        <div className="w-1 h-1 rounded-full bg-[#4F7DFF] flex-shrink-0" />
                        <span className="text-[var(--text-secondary)] text-sm">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 md:py-28 px-6 md:px-16 border-b border-[var(--border)] bg-[var(--bg-page)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <FadeUp><div className="flex items-center gap-4 mb-6"><Ruler size={17} className="text-[#4F7DFF]" /><Label>Strategic Collaboration</Label></div></FadeUp>
              <TextBlockReveal blockColor="#2d2d2d" duration={780} className="mb-3"><h2 className="font-black text-[var(--text-primary)]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 2.5)" }}>SIRIM CALIBRATION × SOVA</h2></TextBlockReveal>
              <FadeUp delay={100}><p className="text-lg text-[var(--text-secondary)] font-light italic mb-5 leading-relaxed">"Precision. Traceability. Measurement confidence."</p></FadeUp>
              <FadeUp delay={200}><p className="text-[var(--text-tertiary)] text-sm leading-relaxed">As SIRIM Calibration's appointed Market Access Collaborator, SOVA provides industry access to ISO/IEC 17025-accredited calibration and measurement capabilities, supporting metrological traceability, measurement accuracy and reliability of critical test and measuring equipment (T&ME).</p></FadeUp>
            </div>
            <FadeUp delay={120} distance={16}>
              <div className="bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-xl p-8 h-full">
                <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--text-secondary)] mb-6">Deliverables</p>
                <div className="space-y-4">
                  {["Electrical · DC/LF · Time & Frequency","RF & Microwave","Temperature","Force · Pressure · Torque","Dimensional & 3D Measurement","Mass · Volumetric · Density","On-Site Services","Measurement & Metrology Training"].map((d, j) => (
                    <div key={j} className="flex gap-3 items-center">
                      <div className="w-1 h-1 rounded-full bg-[#4F7DFF] flex-shrink-0" />
                      <span className="text-[var(--text-secondary)] text-sm">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-16 bg-[var(--bg-page)] text-center">
        <div className="max-w-2xl mx-auto">
          <TextBlockReveal blockColor="#2d2d2d" duration={900} className="mb-6"><h2 className="font-black text-[var(--text-primary)]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 5)" }}>Not sure where to start?</h2></TextBlockReveal>
          <FadeUp delay={100}><p className="text-[var(--text-tertiary)] mb-10 leading-relaxed">Let us help you identify the right entry point for your organisation's AI journey.</p></FadeUp>
          <FadeUp delay={200}><button onClick={() => go("rsvp")} className="px-10 py-5 rounded-full font-bold text-sm uppercase tracking-[0.15em] text-white hover:opacity-90 transition-opacity" style={{ background: GRAD }}>Get in Touch</button></FadeUp>
        </div>
      </section>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// PRODUCTS PAGE
// ══════════════════════════════════════════════════════════════
type ProductMotif = "tide" | "cite" | "scan" | "geo" | "family";

const PRODUCTS: {
  id: string;
  name: string;
  tagline: string;
  screenshot: string;
  framedScreenshot?: boolean;
  accent: string;
  motif: ProductMotif;
  status: string;
  chips?: string[];
  description: string;
  features: { title: string; desc: string }[];
  builtFor: string;
}[] = [
  {
    id: "anchor-time",
    name: "Anchor Time",
    tagline: "Safe Diving Starts With The Right Window",
    screenshot: screenshotAnchorTime,
    accent: "#22B8CF",
    motif: "tide",
    status: "GO · Slack window open",
    description: "ANCHOR TIME is a field-ready decision support system for marine operations, built for Supervisors, Dive Teams, and Shipowners operating in Eastern Anchorage. Commercial diving is high-risk when the current is wrong — ANCHOR TIME removes the guesswork by fusing live environmental telemetry, vessel data, and compliance standards into one simple, tactile dashboard, designed for use on deck.",
    features: [
      { title: "Real-Time Go / No-Go Status", desc: "Instant traffic-light status for the anchorage — e.g. GREEN (Safe for Divers & ROV), current 0.95 kt, bearing 76° (Flood ENE). Clear, defensible, and compliant with IMCA D014 & SS511 standards." },
      { title: "Operational Dive Window", desc: "Automatically calculates the active safe slack window, so supervisors can plan the dive, standby, and recovery around the exact window — not an estimate." },
      { title: "Environmental Telemetry — 24h Curve", desc: "Live, synced tide height, underwater visibility, water temperature, and surface swell data over 4G LTE, with 100% sync status." },
      { title: "Active Vessel On Berth", desc: "Full vessel profile at a glance — IMO, type, dimensions, class, and fouling rating — ideal for planning hull cleaning, inspection scope, and ETA." },
      { title: "Supervisor Operations Hub", desc: "One-tap navigation to the ETA & Standby Calculator, Dual-Mode Scanner (Drydock / ROV), and One-Click Shipowner Report (PDF)." },
    ],
    builtFor: "Dive Supervisors, Marine Operations Managers, Port Authorities, Shipowners, and ROV Teams who need a fast, compliant, and auditable decision before anyone enters the water.",
  },
  {
    id: "i-cosec",
    name: "i-CoSec AI",
    tagline: "The Future of Company Secretarial Work in Malaysia",
    screenshot: screenshotICosec,
    accent: "#E0A82E",
    motif: "cite",
    status: "Statutory compliance verified",
    chips: ["Companies Act 2016 · Act 777", "AMLA 2001", "PDPA 2010", "Audit trail · immutable"],
    description: "I-CoSec AI is SOVA's proprietary AI system built specifically for Malaysian corporate secretarial practice. Unlike generic AI tools, I-CoSec AI does not guess — it is grounded in a verified vector index of the Malaysian Companies Act 2016 (Act 777), AMLA 2001, and PDPA 2010, and every generation is backed by a live, immutable audit trail.",
    features: [
      { title: "Client Request Portal", desc: "A streamlined intake for statutory instructions. Select a preset scenario — opening a foreign currency account, appointing directors, changing registered office — or type a custom instruction, and the system auto-fills, drafts, and structures the document for you." },
      { title: "Auditor & Governance Trace", desc: "Every document comes with a real-time statutory audit trace — see exactly which sections were retrieved and how compliance was verified. No black box, full transparency." },
      { title: "Generated Statutory Output", desc: "Each output includes the full Resolution, Letterhead, Reasoning, and Citations, with a unique reference ID, marked \"Statutory Compliance Verified\" before circulation." },
      { title: "Selective Executive Switcher", desc: "Switch securely between roles — Company Secretary, Director, or Compliance Auditor — with role-based access and workspace security." },
      { title: "Zero-Retention Sovereign Storage", desc: "Built for confidentiality: Zero Central Retention and Zero Holding storage on a local on-premise server. Your data stays with you." },
    ],
    builtFor: "Company Secretaries, Directors, Compliance Auditors, and SMEs who need fast, accurate, and legally grounded secretarial documents — without the risk of generic AI hallucinations.",
  },
  {
    id: "gauge-ai",
    name: "Gauge AI",
    tagline: "From Manual Gauging to AI-Verified Classification",
    screenshot: screenshotGaugeAi,
    framedScreenshot: true,
    accent: "#84CC16",
    motif: "scan",
    status: "IACS 531 verified",
    description: "GaugeAI is the ultrasonic terminal for modern drydocking. Every drydock survey depends on one thing: accurate plate thickness. If a plate is wasted beyond limit, it must be renewed — if the reading is wrong, the vessel is either at risk, or the owner pays for steel that didn't need replacing. GaugeAI removes that risk.",
    features: [
      { title: "Launch AI Camera Scanner", desc: "One tap opens AI capture mode. The surveyor points the camera at the ultrasonic gauge display — GaugeAI reads the thickness, validates it, and classifies the wastage instantly. No manual transcription, no typing errors." },
      { title: "Active Survey Directory", desc: "All live surveys listed in one place, each linked to its blueprint, so every reading maps to the correct plate location, frame, and strake from the moment it's captured." },
      { title: "IACS 531 Verified", desc: "Every classification is checked against IACS 531 standards for ultrasonic gauging and wastage assessment — output is class-ready, suitable for submission to Class, shipowner, and yard." },
    ],
    builtFor: "Marine Surveyors, Drydock Managers, Class Surveyors, Shipowners, and Superintendents who need fast, accurate, and auditable gauging data.",
  },
  {
    id: "e-sanctuary",
    name: "E-Sanctuary",
    tagline: "From Retreat Planning to HRD Corp Claim, In One System",
    screenshot: screenshotESanctuary,
    accent: "#10B981",
    motif: "geo",
    status: "Attendance geofenced · claim ready",
    description: "Corporate retreats are complex — transport, itinerary, accreditation, attendance, and HRD Corp filing all have to line up perfectly, or the claim gets rejected. E-Sanctuary removes that complexity with one console for the whole retreat lifecycle. No spreadsheets. No manual attendance sheets. No claim delays.",
    features: [
      { title: "3D2N Itinerary Management", desc: "Modify day-by-day retreat schedules, logistics, and session timing in real time, with updates reflecting live on participant concierges." },
      { title: "VIP & Transit Coordination", desc: "Coordinate executive packages and transit logistics for every participant, from corporate HQ transfers to on-site facilitation." },
      { title: "GPS Geofenced Attendance", desc: "Verify attendance records automatically against accredited session hours, with no manual sign-in sheets." },
      { title: "Batch HRD Corp Claims", desc: "Generate compliant batch claim dossiers, pre-approved and ready for submission." },
    ],
    builtFor: "Retreat Coordinators, HR Compliance Teams, and Executive Offsite Organisers who need proof-ready, HRD Corp-compliant retreat administration.",
  },
  {
    id: "ibupintar",
    name: "IbuPintar Pro",
    tagline: "Because Being A Mom Is A Full-Time Operation",
    screenshot: screenshotIbuPintar,
    accent: "#F472B6",
    motif: "family",
    status: "No schedule conflicts today",
    chips: ["07:15 · School drop-off", "09:00 · Board meeting", "17:00 · Pickup → driver", "21:00 · Night prep"],
    description: "IbuPintar Pro was built for one person: the mom who does everything. She is a VP in the boardroom at 9am, and the pickup coordinator at 5pm — managing shifts, school memos, uniforms, snacks, drivers, and a transit coordinator, all from WhatsApp and memory. Until now.",
    features: [
      { title: "Shift Conflict Overlap Detection", desc: "Watches your work calendar and your children's school schedules together, flagging clashes days earlier with a clear action — WhatsApp or Ticket." },
      { title: "Registered Children", desc: "Manage up to 6 children, each with their own school, grade, transit, and notes — exam seminars, sports attire, and more — updated in seconds." },
      { title: "Action & Page Tickets", desc: "Four tools, one tap away: Zero-Entry OCR Scanner for teacher memos, WhatsApp Dispatch for 1-click caregiver handovers, Master Timeline to sync work and school schedules, and Night Prep checklists." },
      { title: "Built For Real Malaysian Family Life", desc: "Multiple schools, multiple shifts, one mom — with a Family Transit Coordinator keeping the driver or helper in the loop." },
    ],
    builtFor: "Working Moms, C-Suite Moms, Single Moms, and any mom managing work, school, and family logistics without a PA.",
  },
];

// Mouse-driven 3D tilt with a soft glare that follows the cursor
function TiltFrame({ children, accent, className = "" }: { children: ReactNode; accent: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0, active: false });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setT({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5, active: true });
  };
  return (
    <div style={{ perspective: 1600 }} className={className}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setT({ x: 0, y: 0, active: false })}
        className="product-tilt relative"
        style={{
          transform: `rotateY(${t.x * 7}deg) rotateX(${-t.y * 7}deg)`,
          transition: t.active ? "transform 0.12s ease-out" : "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
          transformStyle: "preserve-3d",
        }}
      >
        {children}
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[inherit]" style={{
          opacity: t.active ? 1 : 0,
          transition: "opacity 0.4s ease",
          background: `radial-gradient(600px circle at ${(t.x + 0.5) * 100}% ${(t.y + 0.5) * 100}%, ${accent}22, transparent 45%)`,
          zIndex: 3,
        }} />
      </div>
    </div>
  );
}

function StatusChip({ text, accent }: { text: string; accent: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] border"
      style={{ borderColor: `${accent}55`, background: `${accent}14`, color: "var(--text-primary)" }}>
      <span className="relative flex w-2 h-2">
        <span className="absolute inset-0 rounded-full" style={{ background: accent, animation: "statusPing 1.8s cubic-bezier(0,0,0.2,1) infinite" }} />
        <span className="relative w-2 h-2 rounded-full" style={{ background: accent }} />
      </span>
      {text}
    </span>
  );
}

function TideWaves({ accent }: { accent: string }) {
  const wave = "M0 40 Q 150 0 300 40 T 600 40 T 900 40 T 1200 40 V 120 H 0 Z";
  return (
    <div aria-hidden className="absolute left-0 right-0 bottom-0 h-40 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {[{ o: 0.10, d: 18, y: 30 }, { o: 0.07, d: 26, y: 10 }].map((w, i) => (
        <svg key={i} viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-full"
          style={{ width: "200%", animation: `waveDrift ${w.d}s linear infinite${i ? " reverse" : ""}`, transform: `translateY(${w.y}px)` }}>
          <path d={wave} fill={accent} fillOpacity={w.o} />
          <path d={wave} fill={accent} fillOpacity={w.o} transform="translate(1200 0)" />
        </svg>
      ))}
    </div>
  );
}

function GeoRings({ accent }: { accent: string }) {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 0 }}>
      {[0, 1, 2].map(i => (
        <div key={i} className="absolute rounded-full border" style={{
          width: "70%", aspectRatio: "1", borderColor: accent,
          animation: `ringPulse 4.5s ease-out ${i * 1.5}s infinite`, opacity: 0,
        }} />
      ))}
    </div>
  );
}

function FloatingChips({ chips, accent }: { chips: string[]; accent: string }) {
  const spots: React.CSSProperties[] = [
    { top: "-14px", left: "-28px" }, { top: "22%", right: "-36px" },
    { bottom: "26%", left: "-44px" }, { bottom: "-14px", right: "8%" },
  ];
  return (
    <>
      {chips.slice(0, 4).map((c, i) => (
        <div key={c} aria-hidden className="hidden lg:block absolute px-3.5 py-2 rounded-lg text-[11px] font-medium backdrop-blur-md border shadow-xl whitespace-nowrap"
          style={{
            ...spots[i], zIndex: 4, color: "var(--text-primary)",
            background: "color-mix(in srgb, var(--bg-card) 82%, transparent)",
            borderColor: `${accent}55`,
            animation: `floatY ${5 + i}s ease-in-out ${i * 0.6}s infinite`,
            transform: "translateZ(40px)",
          }}>
          <span className="inline-block w-1.5 h-1.5 rounded-full mr-2 align-middle" style={{ background: accent }} />
          {c}
        </div>
      ))}
    </>
  );
}

function ProductShowcase({ product }: { product: typeof PRODUCTS[number] }) {
  const { name, screenshot, framedScreenshot, accent, motif, chips } = product;
  const scanLine = motif === "scan" && (
    <div aria-hidden className="absolute inset-x-0 top-0 h-1/5 pointer-events-none" style={{
      zIndex: 2, animation: "scanLine 3.2s cubic-bezier(0.45,0,0.55,1) infinite",
      background: `linear-gradient(to bottom, transparent, ${accent}33 70%, ${accent})`,
      boxShadow: `0 6px 18px ${accent}88`,
    }} />
  );

  if (framedScreenshot) {
    return (
      <div className="relative flex justify-center py-6">
        <div aria-hidden className="absolute inset-0 m-auto w-[70%] aspect-square rounded-full blur-3xl" style={{ background: `${accent}1f` }} />
        <TiltFrame accent={accent} className="w-full max-w-[340px]">
          <div className="relative overflow-hidden rounded-[52px] border-[6px] shadow-2xl"
            style={{ borderColor: "var(--border-strong)", background: "var(--bg-page)", boxShadow: `0 40px 90px -30px ${accent}66` }}>
            <img src={screenshot} alt={`${name} app screenshot`} className="w-full h-auto block" draggable={false} />
            {scanLine}
          </div>
        </TiltFrame>
      </div>
    );
  }

  return (
    <div className="relative">
      {motif === "geo" && <GeoRings accent={accent} />}
      <TiltFrame accent={accent} className="relative" >
        <div className="relative rounded-xl overflow-hidden border bg-[var(--bg-card)]"
          style={{ borderColor: "var(--border-strong)", boxShadow: `0 50px 120px -40px ${accent}55, 0 0 0 1px ${accent}14` }}>
          <div className="flex items-center gap-2 px-4 h-9 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            {["#ff5f57", "#febc2e", "#28c840"].map(c => <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.8 }} />)}
            <span className="ml-3 text-[10px] tracking-[0.12em] text-[var(--text-tertiary)] font-mono truncate">
              sovaintell.com/{product.id}
            </span>
          </div>
          <img src={screenshot} alt={`${name} app screenshot`} className="w-full h-auto block" draggable={false} />
          {scanLine}
        </div>
        {chips && <FloatingChips chips={chips} accent={accent} />}
      </TiltFrame>
    </div>
  );
}

function ProductsPage({ go }: { go: (p: Page) => void }) {
  const [active, setActive] = useState(PRODUCTS[0].id);

  useEffect(() => {
    const els = PRODUCTS.map(p => document.getElementById(p.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const activeAccent = PRODUCTS.find(p => p.id === active)?.accent ?? "#4F7DFF";

  return (
    <div className="bg-[var(--bg-page)] pt-16" style={{ fontFamily: BODY }}>
      {/* ── Hero + product index ── */}
      <section className="relative py-24 md:py-32 px-6 md:px-16 border-b border-[var(--border)] overflow-hidden">
        <div aria-hidden className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full blur-3xl opacity-60 pointer-events-none"
          style={{ background: "conic-gradient(from 90deg, #22B8CF22, #E0A82E22, #84CC1622, #10B98122, #F472B622, #22B8CF22)" }} />
        <div className="relative max-w-7xl mx-auto">
          <FadeUp><Label>Our Products</Label></FadeUp>
          <TextBlockReveal blockColor="var(--bg-subtle)" duration={1000} className="mb-6">
            <h1 className="mobile-page-title font-black text-[var(--text-primary)] leading-[0.92]" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 8.1)", lineHeight: 0.92 }}>
              Intelligent SOVA,<br />
              <span style={{ background: GRAD, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>built for the job.</span>
            </h1>
          </TextBlockReveal>
          <FadeUp delay={150}><p className="text-[var(--text-secondary)] text-base md:text-lg max-w-xl leading-relaxed mb-16">Five purpose-built applications — each solving one hard operational problem, from the anchorage to the boardroom to the school run.</p></FadeUp>

          <div className="border-t border-[var(--border)]">
            {PRODUCTS.map((p, i) => (
              <FadeUp key={p.id} delay={200 + i * 70} distance={12} once>
                <button onClick={() => jump(p.id)}
                  className="product-index-row group w-full grid grid-cols-[48px_1fr_auto] md:grid-cols-[72px_1fr_1.2fr_auto] items-center gap-4 py-5 md:py-6 border-b border-[var(--border)] text-left relative"
                  style={{ ["--accent" as string]: p.accent }}>
                  <span className="text-[11px] font-mono tracking-[0.2em] text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-black text-[var(--text-primary)] uppercase transition-transform duration-300 group-hover:translate-x-2" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 2.1)", lineHeight: 1 }}>{p.name}</span>
                  <span className="hidden md:block text-sm text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)] transition-colors">{p.tagline}</span>
                  <ArrowRight size={18} className="text-[var(--text-tertiary)] -rotate-45 group-hover:rotate-0 group-hover:text-[var(--accent)] transition-all duration-300" />
                </button>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sticky product switcher ── */}
      <div className="sticky top-16 md:top-[72px] z-30 bg-[var(--bg-page)]/85 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex gap-1 overflow-x-auto no-scrollbar">
          {PRODUCTS.map(p => {
            const on = p.id === active;
            return (
              <button key={p.id} onClick={() => jump(p.id)}
                className="relative flex-shrink-0 px-4 py-4 text-[11px] uppercase tracking-[0.16em] transition-colors"
                style={{ color: on ? "var(--text-primary)" : "var(--text-tertiary)" }}>
                <span className="inline-block w-1.5 h-1.5 rounded-full mr-2 align-middle transition-opacity" style={{ background: p.accent, opacity: on ? 1 : 0.35 }} />
                {p.name}
                <span className="absolute left-3 right-3 bottom-0 h-[2px] rounded-full transition-transform duration-300 origin-left"
                  style={{ background: p.accent, transform: `scaleX(${on ? 1 : 0})` }} />
              </button>
            );
          })}
        </div>
        <div className="h-px transition-colors duration-500" style={{ background: `linear-gradient(90deg, transparent, ${activeAccent}88, transparent)` }} />
      </div>

      {/* ── Product chapters ── */}
      {PRODUCTS.map((product, i) => {
        const { id, name, tagline, accent, motif, status, description, features, builtFor } = product;
        return (
          <section key={id} id={id} className="relative scroll-mt-32 py-20 md:py-32 px-6 md:px-16 border-b border-[var(--border)] overflow-hidden"
            style={{ background: `radial-gradient(900px 500px at ${i % 2 ? "15%" : "85%"} 20%, ${accent}12, transparent 70%)` }}>
            {/* Giant outlined chapter number */}
            <div aria-hidden className="absolute top-6 md:top-10 select-none pointer-events-none font-black leading-none"
              style={{ [i % 2 ? "left" : "right"]: "2%", fontFamily: DISPLAY, fontSize: "clamp(140px, 22vw, 340px)", color: "transparent", WebkitTextStroke: `1.5px ${accent}`, opacity: 0.16 }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            {motif === "tide" && <TideWaves accent={accent} />}

            <div className="relative max-w-7xl mx-auto" style={{ zIndex: 1 }}>
              <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12">
                <div>
                  <FadeUp once>
                    <div className="text-[10px] uppercase tracking-[0.38em] mb-5" style={{ color: accent }}>{tagline}</div>
                  </FadeUp>
                  <TextBlockReveal blockColor={accent} duration={820}>
                    <h2 className="font-black text-[var(--text-primary)] uppercase" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 5)", lineHeight: 0.95 }}>{name}</h2>
                  </TextBlockReveal>
                  <FadeUp delay={200} once><div className="mt-5"><StatusChip text={status} accent={accent} /></div></FadeUp>
                </div>
                <FadeUp delay={150} once>
                  <a href={`mailto:fadillah@sovaintell.com?subject=${encodeURIComponent(`Demo Request: ${name}`)}`}
                    className="group inline-flex items-center gap-2 flex-shrink-0 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-[0.16em] border transition-all duration-300 hover:-translate-y-0.5"
                    style={{ borderColor: accent, color: "var(--text-primary)", background: `${accent}18`, boxShadow: `0 10px 30px -12px ${accent}` }}>
                    Request a Demo <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </FadeUp>
              </div>

              <FadeUp delay={100} distance={30} once>
                <div className="mb-16 md:mb-20"><ProductShowcase product={product} /></div>
              </FadeUp>

              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
                <div>
                  <FadeUp once>
                    <p className="text-[var(--text-emphasis)] text-base md:text-lg leading-relaxed mb-10">{description}</p>
                  </FadeUp>
                  <FadeUp delay={120} once>
                    <div className="rounded-xl p-6 border" style={{ borderColor: `${accent}40`, background: `${accent}0d` }}>
                      <div className="text-[10px] uppercase tracking-[0.3em] mb-3" style={{ color: accent }}>Built for</div>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{builtFor}</p>
                    </div>
                  </FadeUp>
                </div>
                <div className="border-t border-[var(--border)]">
                  {features.map(({ title, desc }, fi) => (
                    <FadeUp key={title} delay={fi * 70} distance={14} once>
                      <div className="group grid grid-cols-[44px_1fr] gap-4 py-6 border-b border-[var(--border)]">
                        <span className="font-black leading-none pt-0.5 transition-colors" style={{ fontFamily: DISPLAY, fontSize: 22, color: accent }}>{String(fi + 1).padStart(2, "0")}</span>
                        <div>
                          <h3 className="font-bold text-[var(--text-primary)] text-base mb-2 transition-transform duration-300 group-hover:translate-x-1">{title}</h3>
                          <p className="text-[var(--text-tertiary)] text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    </FadeUp>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="py-28 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
          <FadeUp><h2 className="font-black text-[var(--text-primary)] max-w-2xl" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.5)", lineHeight: 1 }}>Have a problem these don't solve yet?</h2></FadeUp>
          <FadeUp delay={150}><button onClick={() => go("rsvp")} className="flex-shrink-0 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.14em] text-white hover:opacity-90 transition-opacity" style={{ background: GRAD }}>Let's Build It</button></FadeUp>
        </div>
      </section>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// CONTACT / RSVP PAGE
// ══════════════════════════════════════════════════════════════
const QUERY_TYPES = [
  "Partnership Opportunity","SOVA Rise™ Programme",
  "AI Consulting","Government Solutions","Media & Press","General Enquiry",
];

function RSVPPage() {
  const [form, setForm]           = useState({ name:"", org:"", title:"", email:"", phone:"", queryType:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `New Enquiry${form.queryType ? `: ${form.queryType}` : ""} — ${form.name || "Website Contact Form"}`;
    const body = [
      `Name: ${form.name}`,
      `Organisation: ${form.org}`,
      `Job Title: ${form.title}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "—"}`,
      `Nature of Enquiry: ${form.queryType || "—"}`,
      "",
      "Message:",
      form.message || "—",
    ].join("\n");
    window.location.href = `mailto:fadillah@sovaintell.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[var(--bg-page)] min-h-screen flex items-center justify-center pt-16 px-6">
        <div className="text-center max-w-md">
          <div className="w-14 h-14 rounded-full border border-[#4F7DFF] flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={26} className="text-[#4F7DFF]" />
          </div>
          <h2 className="font-black text-[var(--text-primary)] mb-4" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 3.5)" }}>Thank you.</h2>
          <p className="text-[var(--text-tertiary)] leading-relaxed" style={{ fontFamily: BODY }}>The SOVA team will be in touch within 48 hours.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--bg-page)] min-h-screen pt-16" style={{ fontFamily: BODY }}>
      <div className="max-w-3xl mx-auto px-6 py-24">
        <FadeUp><Label>Get in Touch</Label></FadeUp>
        <TextBlockReveal blockColor="#2d2d2d" duration={1000} className="mb-4">
          <h1 className="mobile-page-title font-black text-[var(--text-primary)] leading-none" style={{ fontFamily: DISPLAY, fontSize: "calc(var(--sf) * 6.25)", lineHeight: 1 }}>
            Let us know<br />anything.
          </h1>
        </TextBlockReveal>
        <FadeUp delay={150}><p className="text-[var(--text-tertiary)] mb-16 leading-relaxed text-sm md:text-base max-w-md">Whether you're exploring a partnership or simply want to learn more about SOVA — we'd love to hear from you.</p></FadeUp>

        <form onSubmit={handleSubmit} className="border-t border-[var(--border)]">
          {[
            { key:"name",  label:"Full Name",     type:"text",  req:true  },
            { key:"org",   label:"Organisation",  type:"text",  req:true  },
            { key:"title", label:"Job Title",     type:"text",  req:true  },
            { key:"email", label:"Email Address", type:"email", req:true  },
            { key:"phone", label:"Phone Number",  type:"tel",   req:false },
          ].map(({ key, label, type, req }, i) => (
            <FadeUp key={key} delay={i * 60} distance={12}>
              <div className="border-b border-[var(--border)] py-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="text-[var(--text-secondary)] text-[10px] uppercase tracking-[0.28em] sm:w-44 flex-shrink-0">
                  {label}{req && <span className="text-[#4F7DFF] ml-1">*</span>}
                </label>
                <input type={type} required={req} value={(form as Record<string,string>)[key]} onChange={e => set(key, e.target.value)}
                  placeholder={`Enter your ${label.toLowerCase()}`}
                  className="flex-1 bg-transparent text-[var(--text-primary)] placeholder-gray-700 text-sm outline-none border-none focus:outline-none min-h-[44px]" />
              </div>
            </FadeUp>
          ))}

          <FadeUp delay={300} distance={12}>
            <div className="border-b border-[var(--border)] py-6 flex flex-col sm:flex-row sm:items-start gap-3">
              <label className="text-[var(--text-secondary)] text-[10px] uppercase tracking-[0.28em] sm:w-44 flex-shrink-0 pt-1">
                Nature of Enquiry <span className="text-[#4F7DFF]">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {QUERY_TYPES.map(qt => (
                  <button key={qt} type="button" onClick={() => set("queryType", qt)}
                    className={`px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.16em] border transition-all min-h-[44px] ${form.queryType === qt ? "border-[#4F7DFF] text-[#4F7DFF] bg-[#4F7DFF]/10" : "border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--border-strong-hover)] hover:text-[var(--text-emphasis)]"}`}>
                    {qt}
                  </button>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={360} distance={12}>
            <div className="border-b border-[var(--border)] py-6 flex flex-col sm:flex-row sm:items-start gap-3">
              <label className="text-[var(--text-secondary)] text-[10px] uppercase tracking-[0.28em] sm:w-44 flex-shrink-0 pt-1">Message</label>
              <textarea value={form.message} onChange={e => set("message", e.target.value)} rows={4}
                placeholder="Anything you'd like us to know..."
                className="flex-1 bg-transparent text-[var(--text-primary)] placeholder-gray-700 text-sm outline-none resize-none" />
            </div>
          </FadeUp>

          <FadeUp delay={420}>
            <div className="pt-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <p className="text-[var(--text-secondary)] text-xs leading-relaxed max-w-xs">
                The SOVA team will be in touch within 48 hours.
              </p>
              <button type="submit" className="flex-shrink-0 flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-[0.15em] text-white group hover:opacity-90 transition-opacity" style={{ background: GRAD }}>
                Submit <Send size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </FadeUp>
        </form>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// APP ROOT
// ══════════════════════════════════════════════════════════════
export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}

function AppShell() {
  const [loaded,  setLoaded]  = useState(false);
  const [page,    setPage]    = useState<Page>("home");
  const [visible, setVisible] = useState(true);

  const go = (p: Page) => {
    if (p === page) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    setVisible(false);
    setTimeout(() => { setPage(p); window.scrollTo(0, 0); setVisible(true); }, 160);
  };

  if (!loaded) return <LoadingScreen onComplete={() => setLoaded(true)} />;

  return (
    <div className="mobile-app-root bg-[var(--bg-page)] min-h-screen">
      <style>{`
        @media (max-width: 767px) {
          html, body {
            overflow-x: clip;
            width: 100%;
          }

          .mobile-app-root section,
          .mobile-app-root footer {
            min-width: 0;
          }

          .mobile-app-root section,
          .mobile-app-root footer {
            padding-left: 1.25rem;
            padding-right: 1.25rem;
          }

          .mobile-app-root nav > div {
            padding-left: 1.25rem;
            padding-right: 1.25rem;
          }

          .mobile-hero-title {
            font-size: clamp(3.25rem, 15.5vw, 5.25rem) !important;
            line-height: 0.9 !important;
            letter-spacing: 0.01em !important;
            word-spacing: 0.12em !important;
            overflow-wrap: break-word;
          }

          .mobile-impact-title,
          .mobile-section-title {
            font-size: clamp(2.25rem, 9vw, 3.5rem) !important;
            line-height: 1.04 !important;
            overflow-wrap: break-word;
          }

          .mobile-page-title {
            font-size: clamp(3.2rem, 13vw, 5rem) !important;
            line-height: 0.95 !important;
            letter-spacing: -0.025em !important;
            overflow-wrap: break-word;
          }

          .mobile-join-title {
            font-size: clamp(3.6rem, 17vw, 6rem) !important;
            line-height: 0.9 !important;
            letter-spacing: -0.03em !important;
          }

          .mobile-impact-section {
            height: auto !important;
          }

          .mobile-impact-section > .sticky {
            position: relative;
            height: auto;
          }

          .mobile-impact-shell {
            height: auto !important;
            display: block;
          }

          .mobile-impact-copy {
            padding-top: 4.5rem;
            padding-bottom: 3.5rem;
          }

          .mobile-layered-text {
            padding-left: 0 !important;
            margin-bottom: 2.5rem;
          }

          .mobile-layered-text ul {
            align-items: center !important;
            margin: 0 !important;
          }

          .mobile-layered-text li,
          .mobile-layered-text li > div {
            transform: none !important;
          }

          .mobile-layered-text p {
            width: 100%;
            text-align: center;
            font-size: clamp(2rem, 9vw, 3.4rem) !important;
            letter-spacing: -0.035em !important;
          }

          .mobile-impact-mosaic {
            display: none;
          }

          .mobile-app-root .grid-cols-2 {
            grid-template-columns: 1fr;
          }

          .mobile-app-root button,
          .mobile-app-root input,
          .mobile-app-root textarea {
            max-width: 100%;
          }

          .mobile-app-root form input,
          .mobile-app-root form textarea {
            min-width: 0;
            width: 100%;
          }

          .mobile-app-root form button {
            min-height: 48px;
          }

          .mobile-app-root footer .grid {
            gap: 2.5rem;
          }

          .sova-whatsapp-float {
            right: 1rem !important;
            bottom: 1rem !important;
          }
        }

        @media (max-width: 380px) {
          .mobile-hero-title {
            font-size: 3rem !important;
          }

          .mobile-page-title {
            font-size: 2.9rem !important;
          }
        }
      `}</style>
      <WhatsAppButton />
      <Navbar page={page} go={go} />
      <div className="transition-opacity duration-150" style={{ opacity: visible ? 1 : 0 }}>
        {page === "home"     && <HomePage     go={go} />}
        {page === "about"    && <AboutPage    go={go} />}
        {page === "services" && <ServicesPage go={go} />}
        {page === "products" && <ProductsPage go={go} />}
        {page === "rsvp"     && <RSVPPage />}
        <Footer go={go} />
      </div>
    </div>
  );
}
