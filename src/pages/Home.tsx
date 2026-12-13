import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { img } from "../assets";
import { dishById, reviews } from "../data";
import { A } from "../lib/nav";
import { Arrow, Btn, Counter, EASE, Eyebrow, Marquee, OpenBadge, Ornament, ParallaxImg, Reveal, ScrollWords, Words } from "../components/ui";

/* ═══════════════ HERO ═══════════════ */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const dust = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: (i * 37) % 100,
        size: 2 + ((i * 7) % 4),
        dur: 14 + ((i * 5) % 16),
        delay: -((i * 3) % 20),
        dx: ((i * 13) % 80) - 40,
        o: 0.35 + ((i * 11) % 5) / 10,
      })),
    [],
  );

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-moss">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_30%,rgba(111,113,72,0.55),transparent_55%),radial-gradient(ellipse_at_5%_95%,rgba(226,169,59,0.2),transparent_45%),radial-gradient(ellipse_at_50%_-10%,rgba(61,36,22,0.7),transparent_60%)]" />
      {dust.map((d, i) => (
        <span
          key={i}
          className="pointer-events-none absolute bottom-[-10px] rounded-full bg-gold-soft"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            animation: `dust ${d.dur}s linear ${d.delay}s infinite`,
            ["--dx" as string]: `${d.dx}px`,
            ["--o" as string]: d.o,
            filter: "blur(0.5px)",
          }}
        />
      ))}

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-6 pb-24 pt-32 lg:grid-cols-12 lg:pt-28">
        <motion.div style={{ y: titleY, opacity: fade }} className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 1, ease: EASE }}>
            <Eyebrow>Kala Ghoda · Fort · Mumbai</Eyebrow>
          </motion.div>
          <h1 className="mt-8 leading-[0.82]">
            <span className="block font-serif font-bold text-[clamp(3.6rem,9.4vw,9.2rem)] whitespace-nowrap text-cream">
              <Words text="Bake" immediate delay={0.7} />
              <span className="inline-block w-[0.18em]" />
              <Words text="House" immediate delay={0.85} wordClass="gold-text" />
            </span>
            <motion.span
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.5, duration: 1.4, ease: EASE }}
              className="-mt-1 ml-[10%] block font-script text-[clamp(3rem,7vw,6.5rem)] text-gold-soft sign-glow md:-mt-4"
            >
              Café
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1, ease: EASE }}
            className="mt-8 max-w-lg font-serif text-2xl leading-relaxed text-cream/80 md:text-[1.7rem]"
          >
            A Victorian afternoon, served all day. Pull up a portrait chair behind Rhythm House and let the city go quiet.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 1, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <Btn to="/reserve">
              Reserve a table <Arrow />
            </Btn>
            <Btn to="/menu" variant="ghost">
              View the menu
            </Btn>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 1 }} className="mt-12">
            <OpenBadge />
          </motion.div>
        </motion.div>

        {/* arched window onto the lane */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9, duration: 1.6, ease: EASE }}
          style={{ y: archY }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div className="absolute -inset-4 rounded-t-[999px] border border-gold/30" />
          <div className="absolute -inset-8 rounded-t-[999px] border border-gold/10" />
          <div className="relative aspect-[3/4.1] overflow-hidden rounded-t-[999px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_80px_-20px_rgba(226,169,59,0.35)]">
            <motion.img
              src={img.main}
              alt="Bake House Café sign and painted Victorian tea-drinkers"
              initial={{ scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9, duration: 2.4, ease: EASE }}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-moss/70 via-transparent to-transparent" />
          </div>
          {/* spinning seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.2, duration: 1, ease: EASE }}
            className="absolute -bottom-8 -left-6 h-32 w-32 md:-left-14 md:h-40 md:w-40"
          >
            <div className="absolute inset-0 rounded-full bg-moss/90 backdrop-blur" />
            <svg viewBox="0 0 160 160" className="absolute inset-0 text-gold" style={{ animation: "spin-slow 22s linear infinite" }}>
              <defs>
                <path id="circ" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
              </defs>
              <text fill="currentColor" fontSize="12.5" letterSpacing="4.2" className="font-sans uppercase">
                <textPath href="#circ">All-day diner ✦ Est. Kala Ghoda ✦ 8am–1am ✦</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-script text-5xl text-gold-soft">B</div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 bottom-6 flex justify-center">
        <div className="flex flex-col items-center gap-3 text-[0.6rem] uppercase tracking-[0.5em] text-cream/50">
          Scroll
          <span className="relative h-10 w-px overflow-hidden bg-cream/20">
            <motion.span className="absolute inset-x-0 top-0 h-4 bg-gold" animate={{ y: [-16, 40] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
          </span>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════ STATEMENT ═══════════════ */
function Statement() {
  return (
    <section className="relative bg-forest px-6 py-32 md:py-44">
      <div className="mx-auto max-w-5xl text-center">
        <Eyebrow className="justify-center">The house, in a sentence</Eyebrow>
        <ScrollWords
          className="mt-12 font-serif text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[1.18] text-cream"
          highlight={["Victorian", "afternoon", "lasts"]}
          text="Step through the green door and the city quietens. Portrait chairs, prints of London, duck-egg plates and a pot of something warm — a Victorian afternoon that lasts from eight in the morning until one at night."
        />
        <Reveal delay={0.1} className="mt-14">
          <Ornament />
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════ MURAL / ABOUT ═══════════════ */
function Mural() {
  return (
    <section className="relative overflow-hidden bg-moss px-6 py-28 md:py-40">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-olive/30 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-7" y={60}>
          <div className="relative">
            <div className="absolute -bottom-5 -right-5 h-full w-full border border-gold/50" />
            <ParallaxImg src={img.mural} alt="Mural of Victorian tea drinkers on an olive wall" className="aspect-[4/3] w-full" />
            <div className="absolute inset-0 bg-gradient-to-tr from-moss/30 to-transparent" />
            <div className="absolute -left-4 top-8 -rotate-3 bg-paper px-5 py-3 font-news text-sm italic text-ink shadow-xl md:-left-10">“Tea is better with company.”</div>
          </div>
        </Reveal>
        <div className="lg:col-span-5">
          <Eyebrow>The gentlemen of the lane</Eyebrow>
          <h2 className="mt-6 font-black text-[clamp(2.8rem,6vw,5rem)] leading-[1.02] text-cream">
            <Words text="A hidden gem," />
            <br />
            <Words text="found by" delay={0.2} />
            <span className="font-script text-[1.1em] text-gold sign-glow">
              <Words text=" chance." delay={0.35} />
            </span>
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 font-serif text-xl leading-relaxed text-cream/75">
              You'll spot them first — a painted gentleman, a laughing lady and a man behind his newspaper, forever mid-sip on the wall outside. Beyond the glass door, two storeys of heirloom
              furniture, tiled floors, soft rock and the smell of something just out of the oven.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-cream/10 bg-cream/10">
            {[
              { n: 4.4, d: 1, s: "★", l: "Guest rating" },
              { n: 3, d: 0, s: "K+", l: "Google ratings" },
              { n: 2, d: 0, s: "", l: "Storeys of charm" },
              { n: 17, d: 0, s: "h", l: "Open every day" },
            ].map((x) => (
              <div key={x.l} className="bg-moss p-6">
                <div className="font-serif text-5xl text-gold">
                  <Counter to={x.n} decimals={x.d} suffix={x.s} />
                </div>
                <div className="mt-2 text-[0.64rem] uppercase tracking-[0.3em] text-cream/55">{x.l}</div>
              </div>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10">
            <A to="/story" className="group inline-flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold" data-hover>
              Read our story
              <span className="transition-transform duration-500 group-hover:translate-x-2">
                <Arrow />
              </span>
            </A>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ HORIZONTAL SIGNATURE DISHES ═══════════════ */
function Dishes() {
  const sect = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const { scrollYProgress } = useScroll({ target: sect, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -max]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useLayoutEffect(() => {
    const m = () => track.current && setMax(Math.max(0, track.current.scrollWidth - window.innerWidth));
    m();
    const ro = new ResizeObserver(m);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", m);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", m);
    };
  }, []);

  const picks = ["b5", "b2", "b8", "b9", "d2"].map((id) => dishById[id]);

  return (
    <section ref={sect} className="relative bg-forest" style={{ height: `${Math.max(280, 120 + picks.length * 45)}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(226,169,59,0.1),transparent_55%)]" />
        <motion.div ref={track} style={{ x }} className="relative flex w-max items-center gap-8 px-6 md:gap-12 md:px-[8vw]">
          <div className="w-[82vw] shrink-0 md:w-[34vw]">
            <Eyebrow>Plates we're known for</Eyebrow>
            <h2 className="mt-6 font-black text-[clamp(3rem,6.5vw,6rem)] leading-[0.98] text-cream">
              Eat like
              <br />a <span className="font-script text-gold sign-glow">regular.</span>
            </h2>
            <p className="mt-6 max-w-sm font-serif text-xl leading-relaxed text-cream/70">Five dishes the neighbourhood keeps coming back for. Keep scrolling — the table is being laid.</p>
          </div>
          {picks.map((d, i) => (
            <article key={d.id} className="group relative h-[58vh] w-[72vw] shrink-0 overflow-hidden bg-ink md:h-[66vh] md:w-[26vw] md:min-w-[330px]" data-hover>
              <img src={d.img} alt={d.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute left-6 top-5 font-serif text-6xl text-cream/25">0{i + 1}</div>
              {d.tag && <div className="absolute right-0 top-8 bg-gold px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.25em] text-ink">{d.tag}</div>}
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="font-serif text-3xl leading-tight text-cream">{d.name}</div>
                <p className="mt-3 max-h-0 overflow-hidden font-serif text-base leading-snug text-cream/75 opacity-0 transition-all duration-700 group-hover:max-h-32 group-hover:opacity-100">{d.desc}</p>
                <div className="mt-4 flex items-center justify-between border-t border-cream/20 pt-4">
                  <span className="text-gold">₹ {d.price}</span>
                  <span className="text-[0.62rem] uppercase tracking-[0.3em] text-cream/60">{d.diet === "veg" ? "Vegetarian" : d.diet === "egg" ? "Contains egg" : "Non-veg"}</span>
                </div>
              </div>
            </article>
          ))}
          <div className="flex h-[58vh] w-[70vw] shrink-0 flex-col items-center justify-center text-center md:h-[66vh] md:w-[24vw]">
            <div className="font-script text-6xl text-gold sign-glow">and more…</div>
            <p className="mt-4 max-w-xs font-serif text-xl text-cream/65">Pizzas, pastas, tacos, mud cake and a very good masala chai.</p>
            <div className="mt-8">
              <Btn to="/menu">
                Full menu <Arrow />
              </Btn>
            </div>
          </div>
        </motion.div>
        <div className="absolute inset-x-6 bottom-8 h-px bg-cream/10 md:inset-x-[8vw]">
          <motion.div style={{ width: bar }} className="h-px bg-gold" />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ HOUR OF THE DAY ═══════════════ */
const PERIODS = [
  {
    key: "morning",
    from: 8,
    name: "Slow Morning",
    line: "Eggs, toast and the first cup. The light comes through the shutters sideways.",
    id: "b5",
    pair: "with a pot of masala chai",
    bg: "linear-gradient(160deg,#f6e7bd,#d6e2cf)",
    dark: true,
  },
  {
    key: "noon",
    from: 11.5,
    name: "Long Lunch",
    line: "Duck-egg plates, grilled greens and a table by the tile border. Nobody's in a hurry.",
    id: "b8",
    pair: "with fresh lime soda",
    bg: "linear-gradient(160deg,#cfe4e4,#f1e6cf)",
    dark: true,
  },
  {
    key: "tea",
    from: 15.5,
    name: "Tea Hour",
    line: "Four o'clock gold on the wall. Time for cake, strictly speaking.",
    id: "d2",
    pair: "with a cappuccino",
    bg: "linear-gradient(160deg,#f3cd86,#c98838)",
    dark: true,
  },
  {
    key: "eve",
    from: 18.5,
    name: "Lamp-lit Supper",
    line: "Pendant lamps low, velvet cushions deep. The lounge upstairs hums along.",
    id: "b9",
    pair: "with a glass of something cold",
    bg: "linear-gradient(160deg,#5b2a33,#241710)",
    dark: false,
  },
  {
    key: "late",
    from: 22.5,
    name: "After Hours",
    line: "The street goes silent; the kitchen doesn't. One more slice before the shutters close at one.",
    id: "d2",
    pair: "with hot chocolate",
    bg: "linear-gradient(160deg,#1d1a10,#0b0a06)",
    dark: false,
  },
];

function Clock({ hour, minute, dark }: { hour: number; minute: number; dark: boolean }) {
  const hDeg = ((hour % 12) + minute / 60) * 30;
  const mDeg = minute * 6;
  const c = dark ? "#241710" : "#f1e6cf";
  const romans = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  const hand = (deg: number, len: number, w: number) => ({
    style: { transform: `rotate(${deg}deg)`, transformOrigin: "100px 100px", transition: "transform 0.9s cubic-bezier(.22,1,.36,1)" } as React.CSSProperties,
    x1: 100,
    y1: 100,
    x2: 100,
    y2: 100 - len,
    stroke: c,
    strokeWidth: w,
    strokeLinecap: "round" as const,
  });
  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[300px]">
      <circle cx="100" cy="100" r="96" fill="none" stroke="#e2a93b" strokeWidth="3" />
      <circle cx="100" cy="100" r="90" fill="none" stroke={c} strokeOpacity="0.25" strokeWidth="1" />
      {romans.map((r, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return (
          <text key={r} x={100 + Math.sin(a) * 74} y={100 - Math.cos(a) * 74 + 4} textAnchor="middle" fontSize="11" fill={c} fontFamily="Cormorant Garamond, serif" fontWeight="600">
            {r}
          </text>
        );
      })}
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i * 6 * Math.PI) / 180;
        const l = i % 5 === 0 ? 5 : 2;
        return <line key={i} x1={100 + Math.sin(a) * 88} y1={100 - Math.cos(a) * 88} x2={100 + Math.sin(a) * (88 - l)} y2={100 - Math.cos(a) * (88 - l)} stroke={c} strokeOpacity="0.5" strokeWidth="0.8" />;
      })}
      <line {...hand(hDeg, 46, 4)} />
      <line {...hand(mDeg, 68, 2.4)} />
      <circle cx="100" cy="100" r="5" fill="#e2a93b" />
    </svg>
  );
}

function HourOfDay() {
  const [step, setStep] = useState(2); // 0..34 → 8:00..1:00
  const hr = 8 + step / 2;
  const idx = PERIODS.reduce((acc, p, i) => (hr >= p.from ? i : acc), 0);
  const p = PERIODS[idx];
  const dish = dishById[p.id];
  const h24 = Math.floor(hr) % 24;
  const m = Math.round((hr % 1) * 60);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const txt = p.dark ? "text-ink" : "text-cream";

  return (
    <section className="relative bg-moss px-4 py-24 md:px-6 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>One house, five moods</Eyebrow>
            <h2 className="mt-6 font-black text-[clamp(2.8rem,6vw,5.2rem)] leading-none text-cream">
              <Words text="What time is it" /> <span className="font-script text-gold sign-glow">for you?</span>
            </h2>
          </div>
          <Reveal>
            <p className="max-w-sm font-serif text-xl leading-relaxed text-cream/65">Slide the clock. The room — and what we'd put in front of you — changes with the hour.</p>
          </Reveal>
        </div>

        <Reveal>
          <div className={`relative overflow-hidden rounded-[2px] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] ${txt}`}>
            {PERIODS.map((q, i) => (
              <div key={q.key} className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ background: q.bg, opacity: i === idx ? 1 : 0 }} />
            ))}
            <div className="relative grid gap-10 p-6 md:grid-cols-12 md:gap-6 md:p-14">
              <div className="flex flex-col items-center justify-between md:col-span-4">
                <Clock hour={h24} minute={m} dark={p.dark} />
                <div className="mt-6 text-center">
                  <div className="font-serif text-6xl tabular-nums">
                    {h12}:{String(m).padStart(2, "0")} <span className="text-3xl opacity-60">{ampm}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between md:col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div key={p.key} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease: EASE }}>
                    <div className="text-[0.66rem] uppercase tracking-[0.4em] opacity-60">Mood {idx + 1} of 5</div>
                    <h3 className="mt-4 font-black text-5xl leading-none md:text-6xl">{p.name}</h3>
                    <p className="mt-6 font-serif text-xl leading-relaxed opacity-80">{p.line}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-10">
                  <input type="range" min={0} max={34} value={step} onChange={(e) => setStep(+e.target.value)} className="time-range w-full" style={{ color: p.dark ? "#241710" : "#f1e6cf" }} aria-label="Time of day" />
                  <div className="mt-3 flex justify-between text-[0.62rem] uppercase tracking-[0.25em] opacity-60">
                    <span>8 AM</span>
                    <span>Noon</span>
                    <span>4 PM</span>
                    <span>8 PM</span>
                    <span>1 AM</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div key={p.key} initial={{ opacity: 0, rotate: -3, y: 30 }} animate={{ opacity: 1, rotate: 0, y: 0 }} exit={{ opacity: 0, rotate: 3, y: -20 }} transition={{ duration: 0.7, ease: EASE }} className="relative">
                    <div className="aspect-[4/4.4] overflow-hidden border-[10px] border-paper bg-paper shadow-2xl">
                      <img src={dish.img} alt={dish.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="absolute -bottom-5 left-4 right-4 bg-ink px-5 py-4 text-cream shadow-xl">
                      <div className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">We'd suggest</div>
                      <div className="mt-1 font-serif text-xl leading-tight">{dish.name}</div>
                      <div className="text-sm text-cream/60">{p.pair}</div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════ AMBIENCE BENTO ═══════════════ */
function Ambience() {
  const tiles = [
    { src: img.interior, t: "The dining room", s: "Portrait chairs & Moroccan tiles", cls: "md:col-span-7 md:row-span-1 aspect-[16/10]" },
    { src: img.lounge, t: "The velvet lounge", s: "Floral cushions, pendant light", cls: "md:col-span-5 aspect-[4/3] md:aspect-auto" },
    { src: img.facade, t: "The green door", s: "Find us in the lane", cls: "md:col-span-4 aspect-[3/4]" },
    { src: img.dessert, t: "Cake o'clock", s: "Mud cake, cappuccino", cls: "md:col-span-4 aspect-[3/4]" },
    { src: img.waffles, t: "Weekend waffles", s: "Nutella, honey, berries", cls: "md:col-span-4 aspect-[3/4]" },
  ];
  return (
    <section className="relative bg-forest px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Peek inside</Eyebrow>
            <h2 className="mt-6 font-black text-[clamp(2.8rem,6vw,5.2rem)] leading-none text-cream">
              <Words text="Feel the" /> <span className="font-script text-gold sign-glow">good vibes</span>
            </h2>
          </div>
          <Reveal>
            <A to="/house" data-hover className="group inline-flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.3em] text-gold">
              Wander the whole house
              <span className="transition-transform duration-500 group-hover:translate-x-2">
                <Arrow />
              </span>
            </A>
          </Reveal>
        </div>
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {tiles.map((t, i) => (
            <Reveal key={t.t} delay={(i % 3) * 0.12} className={t.cls}>
              <A to="/house" className="group relative block h-full w-full overflow-hidden" data-hover>
                <img src={t.src} alt={t.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.8s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 transition-transform duration-700 group-hover:translate-y-0">
                  <div className="font-serif text-3xl text-cream">{t.t}</div>
                  <div className="text-[0.64rem] uppercase tracking-[0.3em] text-gold">{t.s}</div>
                </div>
                <div className="absolute inset-3 border border-gold/0 transition-colors duration-700 group-hover:border-gold/50" />
              </A>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ REVIEWS ═══════════════ */
function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 6500);
    return () => clearInterval(t);
  }, [paused]);
  const r = reviews[i];
  return (
    <section className="relative overflow-hidden bg-moss px-6 py-28 md:py-40" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[100px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Eyebrow className="justify-center">Kind words</Eyebrow>
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className="font-serif text-5xl text-gold">4.4</span>
          <span className="text-xl tracking-[0.2em] text-gold">★★★★★</span>
        </div>
        <div className="relative mt-10 min-h-[320px] md:min-h-[260px]">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 font-black text-[10rem] leading-none text-gold/10">“</div>
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(6px)" }} transition={{ duration: 0.9, ease: EASE }} className="relative">
              <blockquote className="font-serif text-[clamp(1.6rem,3.4vw,2.7rem)] italic leading-[1.3] text-cream">“{r.quote}”</blockquote>
              <figcaption className="mt-8 text-[0.68rem] uppercase tracking-[0.35em] text-gold">
                {r.who} <span className="text-cream/40">— {r.src}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          {reviews.map((_, n) => (
            <button key={n} onClick={() => setI(n)} aria-label={`Review ${n + 1}`} className="group py-3" data-hover>
              <span className={`block h-px transition-all duration-700 ${n === i ? "w-14 bg-gold" : "w-6 bg-cream/30 group-hover:bg-cream/60"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ FINAL CTA ═══════════════ */
function Cta() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6 py-32 text-center">
      <ParallaxImg src={img.lounge} alt="" className="absolute inset-0" amount={10} />
      <div className="absolute inset-0 bg-ink/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(23,19,13,0.9)_85%)]" />
      <div className="relative">
        <Reveal>
          <div className="text-[0.7rem] uppercase tracking-[0.7em] text-cream/70">Feel the</div>
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="gold-text font-script text-[clamp(5rem,17vw,15rem)] leading-[0.9] sign-glow">Good Vibes</h2>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-6 max-w-lg font-serif text-2xl leading-relaxed text-cream/80">Tables fill up by evening. Hold yours — a window seat, a velvet booth, a bench by the flowers.</p>
        </Reveal>
        <Reveal delay={0.45} className="mt-10 flex flex-wrap justify-center gap-5">
          <Btn to="/reserve">
            Reserve a table <Arrow />
          </Btn>
          <Btn to="/visit" variant="ghost">
            Find the lane
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        className="border-y border-gold/20 bg-olive py-5 font-serif text-2xl italic text-cream md:text-3xl"
        items={["All-day breakfast", "Eggs Florentine", "Biscotti cheesecake", "Shakshuka", "Make-your-own pizza", "Chocolate mud cake", "Masala chai", "Open till 1 AM"]}
      />
      <Statement />
      <Mural />
      <Dishes />
      <HourOfDay />
      <Ambience />
      <Reviews />
      <Cta />
    </>
  );
}
