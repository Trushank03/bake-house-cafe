import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { A } from "../lib/nav";
import { useOpenStatus } from "../lib/useOpen";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ───────────── Reveal on scroll ───────────── */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className = "",
  x = 0,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Headline: words rise from a mask ───────────── */
export function Words({
  text,
  className = "",
  delay = 0,
  stagger = 0.07,
  immediate = false,
  wordClass = "",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  wordClass?: string;
}) {
  const words = text.split(" ");
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const show = immediate || inView;
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.18em] -mb-[0.18em] align-bottom" aria-hidden>
          <motion.span
            className={`inline-block ${wordClass}`}
            initial={{ y: "115%", rotate: 4 }}
            animate={show ? { y: "0%", rotate: 0 } : {}}
            transition={{ duration: 1.1, delay: delay + i * stagger, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ───────────── Image that drifts inside its frame ───────────── */
export function ParallaxImg({
  src,
  alt,
  className = "",
  imgClassName = "",
  amount = 12,
  position = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  amount?: number;
  position?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, objectPosition: position }}
        className={`absolute inset-x-0 -top-[14%] h-[128%] w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/* ───────────── Logo ───────────── */
export function CupMark({ className = "h-8 w-8", steam = true }: { className?: string; steam?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {steam && (
        <g>
          <path className="steam-line" d="M25 17c-4-4 4-6 0-11" />
          <path className="steam-line" d="M33 17c-4-4 4-6 0-11" />
          <path className="steam-line" d="M41 17c-4-4 4-6 0-11" />
        </g>
      )}
      <path d="M13 26h34v7a17 15 0 0 1-34 0z" />
      <path d="M47 29h3.5a5.5 5.5 0 0 1 0 11H44" />
      <path d="M8 53c9 4.5 39 4.5 48 0" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3 text-gold">
      <CupMark className="h-9 w-9 flicker" />
      {!compact && (
        <span className="leading-none">
          <span className="block font-serif font-bold text-[1.55rem] text-cream tracking-wide">Bake House</span>
          <span className="mt-0.5 block text-[0.6rem] uppercase tracking-[0.5em] text-gold/90">Café · Kala Ghoda</span>
        </span>
      )}
    </span>
  );
}

/* ───────────── Section label ───────────── */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.42em] text-gold ${className}`}>
      <span className="h-px w-10 bg-gold/70" />
      {children}
    </div>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold/80 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/70" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  );
}

/* ───────────── Buttons (magnetic) ───────────── */
export function Btn({
  children,
  to,
  href,
  onClick,
  variant = "gold",
  className = "",
  type,
  disabled,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "gold" | "ghost" | "dark";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const base =
    "btn-shine relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.3em] transition-colors duration-500 disabled:opacity-40 disabled:pointer-events-none";
  const styles = {
    gold: "bg-gold text-ink hover:bg-gold-soft shadow-[0_10px_40px_-10px_rgba(226,169,59,0.7)]",
    ghost: "border border-cream/40 text-cream hover:border-gold hover:text-gold",
    dark: "bg-ink text-cream hover:bg-wood",
  }[variant];
  const cls = `${base} ${styles} ${className}`;
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </>
  );
  const move = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span style={{ x: sx, y: sy }} className="inline-block" onMouseMove={move} onMouseLeave={reset}>
      {to ? (
        <A to={to} className={cls} data-hover>
          {inner}
        </A>
      ) : href ? (
        <a href={href} target="_blank" rel="noreferrer" className={cls} data-hover>
          {inner}
        </a>
      ) : (
        <button type={type || "button"} onClick={onClick} className={cls} disabled={disabled} data-hover>
          {inner}
        </button>
      )}
    </motion.span>
  );
}

export const Arrow = () => (
  <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
    <path d="M0 5h20M16 1l4 4-4 4" />
  </svg>
);

/* ───────────── Marquee ───────────── */
export function Marquee({ items, className = "", speed = 40 }: { items: string[]; className?: string; speed?: number }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-8">{t}</span>
          <span className="text-gold/80">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max" style={{ animation: `marquee ${speed}s linear infinite` }}>
        {row}
        {row}
      </div>
    </div>
  );
}

/* ───────────── Count-up ───────────── */
export function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: EASE, onUpdate: (n) => setV(n) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ───────────── Scroll-linked word fade ───────────── */
function Word({ w, p, range, hi }: { w: string; p: MotionValue<number>; range: [number, number]; hi?: boolean }) {
  const o = useTransform(p, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity: o }} className={`inline-block ${hi ? "italic gold-text" : ""}`}>
      {w}&nbsp;
    </motion.span>
  );
}
export function ScrollWords({ text, highlight = [], className = "" }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const s = i / words.length;
        const e = Math.min(1, s + 1.6 / words.length);
        return <Word key={i} w={w} p={scrollYProgress} range={[s, e]} hi={highlight.includes(w.replace(/[.,]/g, ""))} />;
      })}
    </p>
  );
}

/* ───────────── Open / closed pill ───────────── */
export function OpenBadge({ className = "" }: { className?: string }) {
  const { open, label } = useOpenStatus();
  return (
    <span className={`inline-flex items-center gap-3 rounded-full border border-cream/20 bg-black/25 px-4 py-2 text-[0.66rem] uppercase tracking-[0.25em] backdrop-blur ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${open ? "bg-emerald-400" : "bg-red-400"}`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-red-400"}`} />
      </span>
      {label}
    </span>
  );
}

/* ───────────── Page hero used by inner pages ───────────── */
export function PageHero({
  eyebrow,
  title,
  script,
  children,
  image,
  light = false,
}: {
  eyebrow: string;
  title: string;
  script?: string;
  children?: ReactNode;
  image?: string;
  light?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const o = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  return (
    <section ref={ref} className={`relative overflow-hidden px-6 pb-20 pt-40 md:pb-28 md:pt-52 ${light ? "" : "bg-moss"}`}>
      {image && (
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={image} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-moss/60 via-moss/70 to-moss" />
        </motion.div>
      )}
      {!image && !light && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(95,97,64,0.5),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(226,169,59,0.12),transparent_50%)]" />
      )}
      <motion.div style={{ opacity: o }} className="relative mx-auto max-w-7xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-8 font-black text-[clamp(3.4rem,10vw,9rem)] leading-[0.92] text-cream">
          <Words text={title} immediate delay={0.7} />
          {script && (
            <span className="block font-script text-[0.62em] leading-none text-gold sign-glow -mt-1 md:-mt-3 md:ml-[1.4em]">
              <Words text={script} immediate delay={1.1} stagger={0.1} />
            </span>
          )}
        </h1>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: EASE }}
            className="mt-10 max-w-xl font-serif text-xl leading-relaxed text-cream/75 md:text-2xl"
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
