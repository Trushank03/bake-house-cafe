import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "../assets";
import { Arrow, Btn, EASE, Eyebrow, Marquee, PageHero, ParallaxImg, Reveal, Words } from "../components/ui";

type Cat = "All" | "The Lane" | "Interiors" | "On the plate";
const photos: { src: string; t: string; s: string; cat: Exclude<Cat, "All">; ar: string }[] = [
  { src: img.facade, t: "The green door", s: "Dusk, Kala Ghoda", cat: "The Lane", ar: "aspect-[3/4.2]" },
  { src: img.interior, t: "The dining room", s: "Portrait chairs, woven mats", cat: "Interiors", ar: "aspect-[3/2]" },
  { src: img.florentine, t: "Eggs Florentine", s: "Hollandaise, spinach, hash brown", cat: "On the plate", ar: "aspect-[4/5]" },
  { src: img.mural, t: "The gentlemen of the lane", s: "Wall mural, outside", cat: "The Lane", ar: "aspect-[3/2]" },
  { src: img.lounge, t: "The velvet lounge", s: "Floral cushions, pendant lamps", cat: "Interiors", ar: "aspect-[3/2]" },
  { src: img.waffles, t: "Nutella waffles", s: "Served on a wooden paddle", cat: "On the plate", ar: "aspect-[2/3]" },
  { src: img.shakshouka, t: "Shakshuka", s: "Skillet-baked eggs", cat: "On the plate", ar: "aspect-[3/2]" },
  { src: img.avocado, t: "Creamy avocado toast", s: "Alfalfa & grilled baguette", cat: "On the plate", ar: "aspect-[4/5]" },
  { src: img.dessert, t: "Chocolate mud cake", s: "With a cappuccino", cat: "On the plate", ar: "aspect-[3/2]" },
];

function Lightbox({ list, index, onClose, onNav }: { list: typeof photos; index: number; onClose: () => void; onNav: (d: number) => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, onNav]);
  const p = list[index];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[88] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-xl" onClick={onClose}>
      <button onClick={onClose} className="absolute right-6 top-6 z-10 text-3xl text-cream/70 hover:text-gold" aria-label="Close">
        ×
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNav(-1);
        }}
        className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 text-cream hover:border-gold hover:text-gold md:left-8"
        aria-label="Previous"
      >
        <span className="rotate-180">
          <Arrow />
        </span>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNav(1);
        }}
        className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 text-cream hover:border-gold hover:text-gold md:right-8"
        aria-label="Next"
      >
        <Arrow />
      </button>
      <AnimatePresence mode="wait">
        <motion.figure key={p.src} initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5, ease: EASE }} className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
          <img src={p.src} alt={p.t} className="max-h-[78vh] w-auto max-w-full border-[8px] border-paper object-contain shadow-2xl" />
          <figcaption className="mt-5 text-center">
            <div className="font-serif text-3xl text-cream">{p.t}</div>
            <div className="mt-1 text-[0.66rem] uppercase tracking-[0.35em] text-gold">
              {p.s} · {index + 1}/{list.length}
            </div>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  );
}

function Room({ n, title, script, body, src, flip, details }: { n: string; title: string; script: string; body: string; src: string; flip?: boolean; details: string[] }) {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:py-32">
      <div className={`mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 ${flip ? "" : ""}`}>
        <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`} y={60}>
          <div className="relative">
            <div className={`absolute -bottom-4 h-full w-full border border-gold/40 ${flip ? "-left-4" : "-right-4"}`} />
            <ParallaxImg src={src} alt={title} className="aspect-[4/3] w-full" />
          </div>
        </Reveal>
        <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          <div className="font-serif text-8xl leading-none text-gold/20">{n}</div>
          <h3 className="-mt-8 font-black text-5xl leading-tight text-cream md:text-6xl">
            <Words text={title} />
            <span className="block font-script text-[0.9em] text-gold sign-glow">
              <Words text={script} delay={0.2} />
            </span>
          </h3>
          <Reveal delay={0.1}>
            <p className="mt-6 font-serif text-xl leading-relaxed text-cream/75">{body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {details.map((d) => (
                <li key={d} className="border border-gold/40 px-4 py-2 text-[0.62rem] uppercase tracking-[0.25em] text-gold">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function House() {
  const [cat, setCat] = useState<Cat>("All");
  const [lb, setLb] = useState<number | null>(null);
  const list = cat === "All" ? photos : photos.filter((p) => p.cat === cat);
  const nav = useCallback((d: number) => setLb((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  const close = useCallback(() => setLb(null), []);

  return (
    <>
      <PageHero eyebrow="Two storeys · one lane" title="The House" script="come on in" image={img.interior}>
        A green façade, a glowing doorway, portrait chairs and floral velvet. Here is every room we'd show you if you stopped by.
      </PageHero>

      <section className="bg-moss px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-center gap-3">
            {(["All", "The Lane", "Interiors", "On the plate"] as Cat[]).map((c) => (
              <button key={c} onClick={() => setCat(c)} data-hover className={`rounded-full border px-6 py-2.5 text-[0.66rem] uppercase tracking-[0.28em] transition-all duration-500 ${cat === c ? "border-gold bg-gold text-ink" : "border-cream/25 text-cream/70 hover:border-gold hover:text-gold"}`}>
                {c}
              </button>
            ))}
            <span className="ml-auto text-[0.62rem] uppercase tracking-[0.3em] text-cream/40">{list.length} frames</span>
          </div>
          <div key={cat} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {list.map((p, i) => (
              <motion.button
                key={p.src}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
                onClick={() => setLb(i)}
                data-hover
                className={`group relative mb-5 block w-full break-inside-avoid overflow-hidden ${p.ar}`}
              >
                <img src={p.src} alt={p.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute inset-2 border border-gold/0 transition-colors duration-700 group-hover:border-gold/60" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-left opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="font-serif text-2xl text-cream">{p.t}</div>
                  <div className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">{p.s}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Marquee className="border-y border-gold/20 bg-olive py-5 font-serif text-2xl italic text-cream md:text-3xl" items={["Prints of London", "Portrait chairs", "Moroccan tile borders", "Duck-egg plates", "Velvet cushions", "Soft rock", "A clock that's always right"]} speed={50} />

      <div className="bg-forest">
        <div className="mx-auto max-w-7xl px-6 pt-24">
          <Eyebrow>Rooms of the house</Eyebrow>
        </div>
        <Room n="01" title="The Lane" script="out front" src={img.facade} body="Olive walls, cream plaster mouldings, dark wooden shutters and a door that glows amber after dusk. Flower-boxes line a bench where two painted regulars are forever mid-sip." details={["Garden bench", "Outdoor seating", "Brass lamps"]} />
        <Room n="02" flip title="The Dining Room" script="ground floor" src={img.interior} body="Square tables dressed in woven mats and duck-egg plates, set between oval-backed armchairs printed with stags and blossoming antlers. Dark wood panelling, a hand-painted tile frieze, and a case of fresh bakes by the till." details={["Tables for two", "Group tables", "Open all day"]} />
        <Room n="03" title="The Velvet Lounge" script="upstairs" src={img.lounge} body="Take the stairs and the light drops to amber. Deep banquettes, oversized floral cushions, little trunk-stools and pendant lamps — the place for long catch-ups and later suppers." details={["Banquettes", "Evenings", "Groups & celebrations"]} flip />
      </div>

      <section className="relative overflow-hidden bg-moss px-6 py-28 text-center">
        <Reveal>
          <h2 className="font-black text-[clamp(2.6rem,6vw,5rem)] leading-tight text-cream">
            Seen enough? <span className="font-script text-gold sign-glow">Sit down.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex justify-center gap-5">
          <Btn to="/reserve">
            Reserve a table <Arrow />
          </Btn>
          <Btn to="/menu" variant="ghost">
            See the menu
          </Btn>
        </Reveal>
      </section>

      <AnimatePresence>{lb !== null && <Lightbox list={list} index={lb} onClose={close} onNav={nav} />}</AnimatePresence>
    </>
  );
}
