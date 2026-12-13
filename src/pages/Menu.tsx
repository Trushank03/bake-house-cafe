import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { CATEGORIES, dishes, type Category, type Diet, type Dish } from "../data";
import { useSlip } from "../lib/slip";
import { Arrow, Btn, EASE, PageHero, Reveal } from "../components/ui";
import { A } from "../lib/nav";

const DIET_LABEL: Record<Diet, string> = { veg: "Vegetarian", egg: "Contains egg", nonveg: "Non-vegetarian" };

function DietMark({ diet }: { diet: Diet }) {
  const c = diet === "veg" ? "#2f7d32" : diet === "egg" ? "#c58a12" : "#a3262a";
  return (
    <span title={DIET_LABEL[diet]} className="inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center border-[1.5px]" style={{ borderColor: c }}>
      <span className={`h-[7px] w-[7px] ${diet === "egg" ? "rounded-full" : "rounded-full"}`} style={{ background: c }} />
    </span>
  );
}

function tornEdge() {
  const pts: string[] = ["0% 100%", "0% 40%"];
  const n = 60;
  for (let i = 1; i < n; i++) {
    const y = 40 + ((i * 53) % 7) * 8 - (i % 2) * 14;
    pts.push(`${(i / n) * 100}% ${Math.max(0, Math.min(100, y))}%`);
  }
  pts.push("100% 40%", "100% 100%");
  return `polygon(${pts.join(",")})`;
}

function Item({ d }: { d: Dish }) {
  const { qty, add, dec } = useSlip();
  const q = qty[d.id] || 0;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="group flex flex-col border-t border-ink/40 pt-5"
    >
      {d.img && (
        <div className="relative mb-4 overflow-hidden border border-ink/70 p-[5px]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover grayscale-[85%] sepia-[35%] transition-all duration-[1.2s] ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:sepia-0" />
          </div>
          {d.tag && <span className="absolute left-0 top-4 bg-wine px-3 py-1 font-sans text-[0.58rem] uppercase tracking-[0.25em] text-paper">{d.tag}</span>}
        </div>
      )}
      <div className="flex items-baseline gap-2">
        <DietMark diet={d.diet} />
        <h3 className="font-news text-[1.18rem] font-bold leading-tight">{d.name}</h3>
        <span className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-ink/50" />
        <span className="font-news text-lg font-bold tabular-nums">₹{d.price}</span>
      </div>
      {!d.img && d.tag && <div className="mt-1 font-sans text-[0.58rem] uppercase tracking-[0.25em] text-wine">★ {d.tag}</div>}
      <p className="mt-2 flex-1 font-news text-[0.95rem] italic leading-snug text-ink/70">{d.desc}</p>
      <div className="mt-4 flex h-9 items-center">
        {q === 0 ? (
          <button onClick={() => add(d.id)} data-hover className="border-b border-ink/70 font-sans text-[0.64rem] uppercase tracking-[0.3em] text-ink/80 transition hover:border-wine hover:text-wine">
            + Add to slip
          </button>
        ) : (
          <div className="flex items-center gap-4 font-news">
            <button onClick={() => dec(d.id)} className="h-8 w-8 border border-ink/60 text-lg leading-none transition hover:bg-ink hover:text-paper" aria-label="Remove one">
              −
            </button>
            <motion.span key={q} initial={{ scale: 1.6, color: "#6b2631" }} animate={{ scale: 1, color: "#1d1812" }} className="w-5 text-center text-lg font-bold">
              {q}
            </motion.span>
            <button onClick={() => add(d.id)} className="h-8 w-8 border border-ink/60 text-lg leading-none transition hover:bg-ink hover:text-paper" aria-label="Add one">
              +
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}

function Butler({ pool, onClose }: { pool: Dish[]; onClose: () => void }) {
  const { add } = useSlip();
  const [pick, setPick] = useState<Dish>(pool[0]);
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setDone(false);
    setAdded(false);
    let n = 0;
    const t = setInterval(() => {
      setPick(pool[Math.floor(Math.random() * pool.length)]);
      n++;
      if (n > 16) {
        clearInterval(t);
        setDone(true);
      }
    }, 95);
    return () => clearInterval(t);
  }, [round, pool]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[88] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md" onClick={onClose}>
      <motion.div
        initial={{ y: 60, rotate: -3, scale: 0.9 }}
        animate={{ y: 0, rotate: 0, scale: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="paper relative w-full max-w-md border-[6px] border-double border-ink/70 p-8 text-center shadow-2xl"
        style={{ cursor: "auto" }}
      >
        <div className="font-sans text-[0.62rem] uppercase tracking-[0.5em] text-wine">The Butler recommends</div>
        <div className="mx-auto mt-5 aspect-[4/3] w-full overflow-hidden border border-ink/60 bg-ink/10">
          {pick.img ? (
            <img src={pick.img} alt="" className={`h-full w-full object-cover transition ${done ? "" : "blur-[2px] grayscale"}`} />
          ) : (
            <div className="flex h-full items-center justify-center font-black text-8xl text-ink/25">{pick.name[0]}</div>
          )}
        </div>
        <h3 className={`mt-6 font-news text-2xl font-bold leading-tight transition ${done ? "" : "opacity-50"}`}>{pick.name}</h3>
        <p className="mt-2 min-h-[3rem] font-news text-sm italic text-ink/70">{done ? pick.desc : "Consulting the pantry…"}</p>
        <div className="mt-2 font-news text-xl font-bold">₹{pick.price}</div>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              add(pick.id);
              setAdded(true);
            }}
            disabled={!done || added}
            className="bg-ink px-6 py-3 font-sans text-[0.64rem] uppercase tracking-[0.28em] text-paper transition hover:bg-wine disabled:opacity-40"
          >
            {added ? "On your slip ✓" : "Add to slip"}
          </button>
          <button onClick={() => setRound((r) => r + 1)} className="border border-ink/60 px-5 py-3 font-sans text-[0.64rem] uppercase tracking-[0.28em] transition hover:bg-ink/10">
            Another
          </button>
        </div>
        <div className="absolute -right-5 -top-5 flex h-16 w-16 rotate-12 items-center justify-center rounded-full bg-wine font-script text-3xl text-paper shadow-lg">B</div>
      </motion.div>
    </motion.div>
  );
}

export default function Menu() {
  const [cat, setCat] = useState<Category | "All">("All");
  const [diet, setDiet] = useState<Diet | "all">("all");
  const [q, setQ] = useState("");
  const [butler, setButler] = useState(false);
  const { count, setOpen } = useSlip();
  const edge = useMemo(tornEdge, []);
  const top = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => dishes.filter((d) => (diet === "all" || d.diet === diet) && (!q.trim() || (d.name + d.desc).toLowerCase().includes(q.trim().toLowerCase()))),
    [diet, q],
  );
  const sections = CATEGORIES.filter((c) => cat === "All" || c === cat).map((c) => ({ c, items: filtered.filter((d) => d.cat === c) })).filter((s) => s.items.length);

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

  const dietChips: { k: Diet | "all"; l: string }[] = [
    { k: "all", l: "Everything" },
    { k: "veg", l: "Vegetarian" },
    { k: "egg", l: "Egg" },
    { k: "nonveg", l: "Non-veg" },
  ];

  return (
    <>
      <PageHero eyebrow="Breakfast · Brunch · Bakes · Late supper" title="The Menu" script="printed daily">
        Everything on the table, set in type. Fill your slip as you read, then hold a table to match.
      </PageHero>

      <div className="relative">
        <div className="h-8 bg-moss" />
        <div className="paper absolute inset-x-0 top-0 h-10" style={{ clipPath: edge }} />
      </div>

      <section className="paper relative -mt-2 pb-32 pt-10">
        <div className="mx-auto max-w-7xl px-6">
          {/* masthead */}
          <div ref={top}>
            <div className="flex items-center justify-between border-b border-ink/60 pb-2 font-news text-[0.7rem] uppercase tracking-[0.25em]">
              <span>Vol. XVII · No. 1</span>
              <span className="hidden sm:block">Kala Ghoda, Mumbai</span>
              <span>Price: one good appetite</span>
            </div>
            <div className="border-b-[5px] border-double border-ink/80 py-6 text-center">
              <motion.h2 initial={{ opacity: 0, letterSpacing: "0.3em" }} animate={{ opacity: 1, letterSpacing: "0em" }} transition={{ duration: 1.6, ease: EASE, delay: 0.5 }} className="font-black text-[clamp(3.4rem,11vw,9rem)] leading-none">
                The Daily Bake
              </motion.h2>
            </div>
            <div className="flex flex-col items-center justify-between gap-1 border-b border-ink/60 py-2 text-center font-news text-xs italic sm:flex-row">
              <span>{today}</span>
              <span>“Eggs poached, plates warmed, no one rushed.”</span>
              <span>Served 8 AM – 1 AM</span>
            </div>
          </div>
        </div>

        {/* sticky controls */}
        <div className="sticky top-[68px] z-30 mt-6 border-y border-ink/30 bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-3 lg:flex-row lg:items-center lg:justify-between">
            <LayoutGroup>
              <div className="no-scrollbar -mx-2 flex gap-1 overflow-x-auto px-2">
                {(["All", ...CATEGORIES] as const).map((c) => (
                  <button key={c} onClick={() => setCat(c)} data-hover className={`relative whitespace-nowrap px-4 py-2 font-news text-[0.95rem] font-bold transition-colors ${cat === c ? "text-paper" : "text-ink/70 hover:text-ink"}`}>
                    {cat === c && <motion.span layoutId="cat" className="absolute inset-0 bg-ink" transition={{ duration: 0.5, ease: EASE }} />}
                    <span className="relative">{c === "All" ? "All sections" : c}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex gap-1.5">
                {dietChips.map((c) => (
                  <button key={c.k} onClick={() => setDiet(c.k)} data-hover className={`flex items-center gap-2 border px-3 py-1.5 font-sans text-[0.62rem] uppercase tracking-[0.2em] transition ${diet === c.k ? "border-ink bg-ink text-paper" : "border-ink/40 text-ink/70 hover:border-ink"}`}>
                    {c.k !== "all" && <DietMark diet={c.k} />}
                    {c.l}
                  </button>
                ))}
              </div>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search the menu…"
                className="w-44 border-b border-ink/50 bg-transparent py-1.5 font-news text-sm italic placeholder:text-ink/40 focus:border-wine focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-12">
          <div className="mb-12 flex flex-col items-center justify-between gap-6 border border-ink/50 p-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="font-black text-3xl">Can't decide?</div>
              <p className="font-news text-sm italic text-ink/70">Our butler has opinions, and excellent taste. Let him choose{diet !== "all" ? ` (${DIET_LABEL[diet as Diet].toLowerCase()})` : ""}.</p>
            </div>
            <button onClick={() => setButler(true)} disabled={!filtered.length} data-hover className="btn-shine relative overflow-hidden bg-ink px-8 py-4 font-sans text-[0.68rem] uppercase tracking-[0.3em] text-paper transition hover:bg-wine disabled:opacity-40">
              Ask the butler
            </button>
          </div>

          <AnimatePresence mode="popLayout">
            {sections.length === 0 && (
              <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-24 text-center font-news italic text-ink/60">
                Nothing on today's edition matches that. Try another word?
              </motion.div>
            )}
          </AnimatePresence>

          {sections.map((s) => (
            <section key={s.c} className="mb-20">
              <Reveal>
                <div className="mb-8 border-y-[3px] border-double border-ink/80 py-3 text-center">
                  <h3 className="font-black text-[clamp(2.4rem,6vw,4.6rem)] leading-none">{s.c === "Breakfast" ? "All Day Breakfast" : s.c}</h3>
                  <div className="mt-1 font-news text-xs italic text-ink/60">{s.items.length} offerings</div>
                </div>
              </Reveal>
              <motion.div layout className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {s.items.map((d) => (
                    <Item key={d.id} d={d} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>
          ))}

          <div className="mt-10 border-t-[3px] border-double border-ink/80 pt-6 text-center font-news text-xs italic text-ink/60">
            <div className="mb-2 flex flex-wrap items-center justify-center gap-6 not-italic">
              {(["veg", "egg", "nonveg"] as Diet[]).map((d) => (
                <span key={d} className="flex items-center gap-2 font-sans text-[0.6rem] uppercase tracking-[0.2em]">
                  <DietMark diet={d} /> {DIET_LABEL[d]}
                </span>
              ))}
            </div>
            Prices in rupees, exclusive of taxes, and subject to change — please confirm with the café. Vegan and gluten-free options available; ask your server.
            <div className="mt-8 flex justify-center">
              <Btn to="/reserve" variant="dark">
                Reserve a table <Arrow />
              </Btn>
            </div>
            <div className="mt-6">
              <A to="/visit" className="font-sans text-[0.62rem] uppercase tracking-[0.3em] text-wine underline underline-offset-4">
                Plan your visit
              </A>
            </div>
          </div>
        </div>
      </section>

      {/* floating slip button */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            onClick={() => setOpen(true)}
            data-hover
            className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-gold px-6 py-4 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-ink shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7)] transition hover:bg-gold-soft"
          >
            Your slip
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-gold">{count}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>{butler && filtered.length > 0 && <Butler pool={filtered} onClose={() => setButler(false)} />}</AnimatePresence>
    </>
  );
}
