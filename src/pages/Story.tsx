import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { img } from "../assets";
import { Arrow, Btn, Counter, Eyebrow, Ornament, PageHero, ParallaxImg, Reveal, ScrollWords, Words } from "../components/ui";

const day = [
  { t: "8:00 AM", h: "The shutters go up", p: "The first pot of masala chai, trays of bakes out of the oven, and the day's newspapers on the bench." },
  { t: "10:30 AM", h: "Brunch begins", p: "Eggs Florentine, shakshuka sizzling in their skillets, waffles on wooden paddles." },
  { t: "1:00 PM", h: "The long lunch", p: "Thin-crust pizzas, pesto pasta, tacos and the chimichurri steak. Tables of colleagues, tables of old friends." },
  { t: "4:30 PM", h: "Tea hour", p: "The lane turns gold. Chocolate mud cake meets a cappuccino; somebody always orders the biscotti cheesecake." },
  { t: "7:30 PM", h: "Lamps low", p: "Pendant lights glow, the lounge upstairs fills with cushions and conversation, and soft rock hums along." },
  { t: "11:00 PM", h: "After hours", p: "The lane is silent. We are not. One more slice, one more cup — the green door stays open until one." },
];

const curios = [
  { f: "Prints of London", b: "Framed views of the old capital line the walls — Big Ben, the Thames, and other things you'd find on a Victorian afternoon." },
  { f: "Portrait chairs", b: "Oval-backed armchairs printed with stags, blossoming antlers and a royal crest. No two seats are quite alike." },
  { f: "Duck-egg plates", b: "Hand-glazed, rimmed in dark glaze. The pale blue makes eggs look golden and chocolate look sinful." },
  { f: "The newspaper menu", b: "Our breakfast menu is set in blackletter like a Victorian broadsheet, because the day should start with a headline." },
  { f: "Tile frieze", b: "A hand-patterned tile border runs along the dark wood panelling — Moroccan geometry in the middle of Fort." },
  { f: "Soft rock", b: "Never loud, never silent. A low soundtrack that makes the whole house feel like a lazy Sunday." },
];

function Curio({ f, b, i }: { f: string; b: string; i: number }) {
  const [flip, setFlip] = useState(false);
  return (
    <Reveal delay={(i % 3) * 0.1}>
      <button onClick={() => setFlip(!flip)} onMouseEnter={() => setFlip(true)} onMouseLeave={() => setFlip(false)} data-hover className="group block h-64 w-full text-left [perspective:1200px]" aria-label={f}>
        <motion.div animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative h-full w-full [transform-style:preserve-3d]">
          <div className="absolute inset-0 flex flex-col justify-between border border-gold/30 bg-forest p-7 [backface-visibility:hidden]">
            <div className="font-serif text-6xl text-gold/30">0{i + 1}</div>
            <div>
              <div className="font-black text-3xl leading-tight text-cream">{f}</div>
              <div className="mt-3 text-[0.6rem] uppercase tracking-[0.3em] text-gold">Turn over ↻</div>
            </div>
          </div>
          <div className="paper absolute inset-0 flex flex-col justify-center border-4 border-double border-ink/60 p-7 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="font-news text-lg font-bold">{f}</div>
            <p className="mt-3 font-news text-[0.95rem] italic leading-snug text-ink/80">{b}</p>
          </div>
        </motion.div>
      </button>
    </Reveal>
  );
}

function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative mx-auto max-w-4xl">
      <div className="absolute bottom-0 left-4 top-0 w-px bg-cream/15 md:left-1/2" />
      <motion.div style={{ height: h }} className="absolute left-4 top-0 w-px bg-gradient-to-b from-gold to-gold-soft shadow-[0_0_12px_rgba(226,169,59,0.9)] md:left-1/2" />
      {day.map((d, i) => (
        <div key={d.t} className={`relative mb-16 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}>
          <span className={`absolute top-2 flex h-3 w-3 items-center justify-center rounded-full bg-gold shadow-[0_0_0_6px_rgba(226,169,59,0.2)] left-[10px] ${i % 2 ? "md:-left-[6px]" : "md:left-auto md:-right-[6px]"}`} />
          <Reveal x={i % 2 ? 40 : -40} y={10}>
            <div className="font-serif text-4xl text-gold">{d.t}</div>
            <h3 className="mt-1 font-black text-3xl text-cream">{d.h}</h3>
            <p className="mt-3 font-serif text-lg leading-relaxed text-cream/70">{d.p}</p>
          </Reveal>
        </div>
      ))}
    </div>
  );
}

export default function Story() {
  return (
    <>
      <PageHero eyebrow="Our story" title="Old-world" script="warmth, all day" image={img.mural}>
        We wanted a place that felt like stepping into another century — then serving it a very good brunch.
      </PageHero>

      <section className="bg-forest px-6 py-28 md:py-40">
        <div className="mx-auto max-w-5xl">
          <ScrollWords
            className="font-serif text-[clamp(1.8rem,4.2vw,3.5rem)] leading-[1.22] text-cream"
            highlight={["Victorian", "lane", "slowly"]}
            text="Bake House began with a simple idea: a Victorian drawing room hidden in a Kala Ghoda lane, where the food is made fresh, the tea is poured properly and nobody ever hurries you. Two storeys, one green door, and a very long afternoon."
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-moss px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>Where we are</Eyebrow>
            <h2 className="mt-6 font-black text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.05] text-cream">
              <Words text="Kala Ghoda," /> <span className="font-script text-gold sign-glow">Mumbai's art quarter</span>
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-7 font-serif text-xl leading-relaxed text-cream/75">
                Our lane is tucked behind Rhythm House and opposite the old synagogue — a heritage neighbourhood of galleries, bookshops and Gothic arcades. Visit during the annual Kala Ghoda Arts Festival
                and the streets spill into the café.
              </p>
              <p className="mt-5 font-serif text-xl leading-relaxed text-cream/75">
                It's the sort of place you find by wandering. And once you've found it, you tell exactly one friend — who tells ten.
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream/10 pt-8">
              {[
                { n: 8, s: "AM", l: "Doors open" },
                { n: 1, s: "AM", l: "Shutters close" },
                { n: 365, s: "", l: "Days a year" },
              ].map((x) => (
                <div key={x.l}>
                  <div className="font-serif text-5xl text-gold">
                    <Counter to={x.n} suffix={x.s} />
                  </div>
                  <div className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-cream/50">{x.l}</div>
                </div>
              ))}
            </div>
          </div>
          <Reveal y={60}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full border border-gold/40" />
              <ParallaxImg src={img.facade} alt="The façade of Bake House Café" className="aspect-[4/5] w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest px-6 py-28 md:py-40">
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <Eyebrow className="justify-center">A day in the house</Eyebrow>
          <h2 className="mt-6 font-black text-[clamp(2.8rem,6vw,5rem)] leading-none text-cream">
            <Words text="Seventeen hours," /> <span className="font-script text-gold sign-glow">six moods</span>
          </h2>
        </div>
        <Timeline />
      </section>

      <section className="bg-moss px-6 py-28 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Cabinet of curiosities</Eyebrow>
              <h2 className="mt-6 font-black text-[clamp(2.8rem,6vw,5rem)] leading-none text-cream">
                <Words text="Small things," /> <span className="font-script text-gold sign-glow">noticed</span>
              </h2>
            </div>
            <p className="max-w-sm font-serif text-xl text-cream/60">Hover (or tap) each card for the story behind the detail.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {curios.map((c, i) => (
              <Curio key={c.f} {...c} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-32 text-center md:py-44">
        <ParallaxImg src={img.mural} alt="" className="absolute inset-0" amount={8} />
        <div className="absolute inset-0 bg-ink/75" />
        <div className="relative mx-auto max-w-3xl">
          <Ornament />
          <Reveal>
            <p className="mt-10 font-serif text-[clamp(1.9rem,4vw,3.2rem)] italic leading-snug text-cream">“A hidden gem. Beautiful interior, lively and lovely ambiance, and a lot of options to choose from.”</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex justify-center gap-5">
            <Btn to="/reserve">
              Join us <Arrow />
            </Btn>
            <Btn to="/menu" variant="ghost">
              Read the menu
            </Btn>
          </Reveal>
        </div>
      </section>
    </>
  );
}
