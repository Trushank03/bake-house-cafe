import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { A, useNav } from "../lib/nav";
import { CupMark, EASE, Logo, OpenBadge, Ornament } from "./ui";
import { img } from "../assets";
import { CONTACT, hours } from "../data";
import { useSlip } from "../lib/slip";
import { useOpenStatus } from "../lib/useOpen";

export const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "The Menu" },
  { to: "/house", label: "The House" },
  { to: "/story", label: "Our Story" },
  { to: "/visit", label: "Visit" },
];

/* ───────────── Scroll progress ───────────── */
export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div style={{ scaleX: s }} className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-gold/0 via-gold to-gold-soft" />;
}

/* ───────────── Ambient lantern that follows the cursor ───────────── */
export function Lantern() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 20, mass: 0.6 });
  const rx = useSpring(x, { stiffness: 420, damping: 32 });
  const ry = useSpring(y, { stiffness: 420, damping: 32 });
  const [hover, setHover] = useState(false);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest?.("a,button,[data-hover],input,select,textarea,summary"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!fine) return null;
  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[70] -ml-[300px] -mt-[300px] h-[600px] w-[600px] rounded-full mix-blend-screen"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(226,169,59,0.17)_0%,rgba(226,169,59,0.06)_35%,transparent_68%)]" />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-4 -mt-4"
      >
        <motion.div
          animate={{ scale: hover ? 2.1 : 1, opacity: hover ? 0.9 : 0.6 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="h-8 w-8 rounded-full border border-gold"
        />
      </motion.div>
    </>
  );
}

/* ───────────── Victorian double doors (page transition + loader) ───────────── */
export function Doors({ closed }: { closed: boolean }) {
  const t = { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const };
  const panel = "absolute inset-y-0 w-1/2 overflow-hidden bg-moss";
  const frame = "pointer-events-none absolute inset-6 z-10 md:inset-12 border border-gold/40";
  return (
    <div className={`fixed inset-0 z-[100] ${closed ? "" : "pointer-events-none"}`} aria-hidden>
      <motion.div className={`${panel} left-0`} initial={false} animate={{ x: closed ? "0%" : "-101%" }} transition={t}>
        <img src={img.lounge} alt="" className="absolute inset-0 h-full w-full object-cover object-center opacity-75" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,19,13,0.35),rgba(28,30,18,0.08),rgba(28,30,18,0.72))]" />
        <div className={frame} />
        <div className="absolute inset-10 z-10 border border-gold/20 md:inset-[4.5rem]" />
        <div className="absolute right-0 top-0 z-10 h-full w-px bg-gold/60" />
        <div className="absolute right-4 top-1/2 z-10 h-14 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-gold-soft to-gold shadow-[0_0_20px_rgba(226,169,59,0.6)]" />
      </motion.div>
      <motion.div className={`${panel} right-0`} initial={false} animate={{ x: closed ? "0%" : "101%" }} transition={t}>
        <img src={img.interior} alt="" className="absolute inset-0 h-full w-full object-cover object-center opacity-75" />
        <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(23,19,13,0.35),rgba(28,30,18,0.08),rgba(28,30,18,0.72))]" />
        <div className={frame} />
        <div className="absolute inset-10 z-10 border border-gold/20 md:inset-[4.5rem]" />
        <div className="absolute left-0 top-0 z-10 h-full w-px bg-gold/60" />
        <div className="absolute left-4 top-1/2 z-10 h-14 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-gold-soft to-gold shadow-[0_0_20px_rgba(226,169,59,0.6)]" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 z-[15] bg-moss/10" />
      <motion.div
        className="absolute left-1/2 top-1/2 z-20 flex w-[min(88vw,510px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center border border-gold/50 bg-[#1c1e12]/90 px-8 py-9 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-lg md:px-14 md:py-11"
        initial={false}
        animate={{ opacity: closed ? 1 : 0, scale: closed ? 1 : 0.94 }}
        transition={{ duration: 0.5, delay: closed ? 0.45 : 0 }}
      >
        <div className="absolute inset-2 border border-gold/20" />
        <CupMark className="relative h-16 w-16 flicker text-gold md:h-20 md:w-20" />
        <div className="relative mt-5 font-serif text-5xl font-bold leading-none text-cream md:text-6xl">Bake House</div>
        <div className="relative mt-4 text-[0.58rem] uppercase tracking-[0.42em] text-gold/95 md:text-[0.68rem]">
          Café · Kala Ghoda
        </div>
        <div className="relative mt-7 h-px w-44 overflow-hidden bg-cream/15">
          {closed && <motion.div className="h-full w-full origin-left bg-gradient-to-r from-gold-soft to-gold" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease: "easeInOut" }} key={String(closed)} />}
        </div>
      </motion.div>
    </div>
  );
}

/* ───────────── Navigation ───────────── */
export function Nav() {
  const { path } = useNav();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: openSlip } = useSlip();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled ? "bg-moss/80 py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <A to="/" data-hover>
            <Logo />
          </A>
          <nav className="hidden items-center gap-10 lg:flex">
            {LINKS.map((l) => {
              const active = path === l.to;
              return (
                <A key={l.to} to={l.to} className={`group relative py-2 text-[0.7rem] uppercase tracking-[0.3em] transition-colors ${active ? "text-gold" : "text-cream/80 hover:text-gold"}`}>
                  {l.label}
                  {active ? (
                    <motion.span layoutId="navdot" className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />
                  ) : (
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                  )}
                </A>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => openSlip(true)}
              data-hover
              aria-label="Open your order slip"
              className="relative hidden h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream/90 transition hover:border-gold hover:text-gold sm:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
                <path d="M9 7h6M9 11h6M9 15h3" />
              </svg>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] font-medium text-ink"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <A
              to="/reserve"
              data-hover
              className="btn-shine relative hidden overflow-hidden rounded-full bg-gold px-6 py-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ink transition hover:bg-gold-soft sm:inline-block"
            >
              Reserve
            </A>
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden">
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} className="block h-px w-7 bg-cream" />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className="block h-px w-7 bg-cream" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} className="block h-px w-7 bg-cream" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-forest px-8 lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(226,169,59,0.16),transparent_55%)]" />
            <nav className="relative space-y-1">
              {[...LINKS, { to: "/reserve", label: "Reserve a Table" }].map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.7, ease: EASE }}>
                  <A to={l.to} className={`block font-black text-5xl leading-[1.25] ${path === l.to ? "text-gold" : "text-cream"}`}>
                    {l.label}
                  </A>
                </motion.div>
              ))}
            </nav>
            <div className="relative mt-10">
              <OpenBadge />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────────── Floating order slip drawer ───────────── */
export function SlipDrawer() {
  const { lines, total, add, dec, clear, open, setOpen, count } = useSlip();
  const { go } = useNav();
  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm" />
            <motion.aside
              initial={{ x: "105%", rotate: 2 }}
              animate={{ x: 0, rotate: 0 }}
              exit={{ x: "105%", rotate: 2 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="paper fixed bottom-0 right-0 top-0 z-[86] flex w-full max-w-md flex-col shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.8)]"
              style={{ cursor: "auto" }}
            >
              <div className="flex items-start justify-between border-b-4 border-double border-ink/70 px-8 pb-5 pt-8">
                <div>
                  <div className="font-black text-4xl text-ink">Your Slip</div>
                  <div className="mt-1 font-news text-xs italic text-ink/60">Plan your table — pay at the café, as ever.</div>
                </div>
                <button onClick={() => setOpen(false)} className="font-news text-3xl leading-none text-ink/70 hover:text-ink" aria-label="Close">
                  ×
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-8 py-6">
                {lines.length === 0 ? (
                  <div className="mt-16 text-center font-news text-ink/60">
                    <CupMark className="mx-auto h-14 w-14 text-ink/40" steam={false} />
                    <p className="mt-4 italic">Nothing on the slip yet.</p>
                    <button
                      onClick={() => {
                        setOpen(false);
                        go("/menu");
                      }}
                      className="mt-5 border-b border-ink font-news text-sm uppercase tracking-widest text-ink"
                    >
                      Browse the menu
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-5">
                    {lines.map((l) => (
                      <li key={l.id} className="flex items-start justify-between gap-4 font-news text-ink">
                        <div>
                          <div className="font-bold leading-snug">{l.name}</div>
                          <div className="mt-2 flex items-center gap-3 text-sm">
                            <button onClick={() => dec(l.id)} className="h-6 w-6 border border-ink/50 leading-none hover:bg-ink hover:text-paper">
                              −
                            </button>
                            <span className="w-4 text-center">{l.qty}</span>
                            <button onClick={() => add(l.id)} className="h-6 w-6 border border-ink/50 leading-none hover:bg-ink hover:text-paper">
                              +
                            </button>
                          </div>
                        </div>
                        <div className="whitespace-nowrap font-bold">₹ {l.price * l.qty}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {lines.length > 0 && (
                <div className="border-t-4 border-double border-ink/70 px-8 pb-8 pt-5">
                  <div className="flex items-end justify-between font-news text-ink">
                    <span className="text-sm uppercase tracking-widest">Estimated total</span>
                    <span className="text-3xl font-bold">₹ {total}</span>
                  </div>
                  <p className="mt-1 font-news text-[0.7rem] italic text-ink/60">Excludes taxes. {count} item{count > 1 ? "s" : ""} — we'll have the kitchen ready for you.</p>
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => {
                        setOpen(false);
                        go("/reserve");
                      }}
                      className="flex-1 bg-ink py-4 text-[0.7rem] uppercase tracking-[0.3em] text-paper transition hover:bg-wine"
                    >
                      Reserve with slip
                    </button>
                    <button onClick={clear} className="border border-ink/60 px-5 text-[0.7rem] uppercase tracking-[0.25em] text-ink/80 hover:bg-ink/10">
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────────── Footer ───────────── */
export function Footer() {
  const { dayIdx } = useOpenStatus();
  return (
    <footer className="relative overflow-hidden bg-ink pt-24 text-cream">
      <div className="pointer-events-none absolute inset-x-0 top-0 hairline" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Ornament />
        <div className="mt-10 text-center">
          <div className="font-script text-4xl text-gold sign-glow md:text-5xl">Come as you are, stay for the cake</div>
        </div>
        <div className="mt-20 grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm font-serif text-xl leading-relaxed text-cream/65">
              A two-storey Victorian all-day diner hidden in the lanes of Kala Ghoda. Slow mornings, long lunches, lamp-lit suppers.
            </p>
            <div className="mt-6">
              <OpenBadge />
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-[0.66rem] uppercase tracking-[0.4em] text-gold">Explore</h4>
            <ul className="mt-6 space-y-3 font-serif text-xl text-cream/75">
              {[...LINKS, { to: "/reserve", label: "Reserve" }].map((l) => (
                <li key={l.to}>
                  <A to={l.to} className="transition hover:text-gold">
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-[0.66rem] uppercase tracking-[0.4em] text-gold">Hours</h4>
            <ul className="mt-6 space-y-2 font-serif text-lg text-cream/75">
              <li className="text-cream">8 AM – 1 AM</li>
              <li className="text-cream/55">{hours[dayIdx].day} is today</li>
              <li className="text-cream/55">Every day of the week</li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-[0.66rem] uppercase tracking-[0.4em] text-gold">Find us</h4>
            <address className="mt-6 font-serif text-lg not-italic leading-relaxed text-cream/75">
              {CONTACT.address.map((l) => (
                <div key={l}>{l}</div>
              ))}
              <a href={CONTACT.phoneHref} className="mt-3 block text-gold hover:text-gold-soft">
                {CONTACT.phone}
              </a>
              <a href={CONTACT.facebook} target="_blank" rel="noreferrer" className="mt-1 block text-cream/60 hover:text-gold">
                Facebook ↗
              </a>
            </address>
          </div>
        </div>
        <div className="mt-20 select-none text-center font-black text-[clamp(4rem,17vw,16rem)] leading-[0.8] text-cream/[0.04]">Bake House</div>
        <div className="relative flex flex-col items-center justify-between gap-3 border-t border-cream/10 py-8 text-[0.66rem] uppercase tracking-[0.3em] text-cream/40 md:flex-row">
          <span>© {new Date().getFullYear()} Bake House Café · Kala Ghoda, Mumbai</span>
          <span>Brewed with patience & butter</span>
        </div>
      </div>
    </footer>
  );
}
