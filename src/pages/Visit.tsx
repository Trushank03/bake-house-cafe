import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "../assets";
import { CONTACT, hours } from "../data";
import { useOpenStatus } from "../lib/useOpen";
import { Arrow, Btn, EASE, Eyebrow, OpenBadge, PageHero, Reveal, Words } from "../components/ui";

const faqs = [
  { q: "Do you take reservations?", a: "Yes — use the Reserve page, or call us. We'll ring back to confirm. Walk-ins are always welcome, though evenings and weekends fill up." },
  { q: "Are there vegetarian, vegan and gluten-free options?", a: "Plenty. Our menu marks vegetarian, egg and non-veg dishes, and vegan and gluten-free choices are available — just ask your server." },
  { q: "Where exactly are you?", a: "In a quiet bylane of Kala Ghoda, behind Rhythm House and opposite the synagogue. Look for the olive-green façade, the glowing door and the painted tea-drinkers on the wall." },
  { q: "Can we sit outside?", a: "There's outdoor seating beside the garden bench at the entrance, plus two floors indoors — the tiled ground-floor dining room and the velvet lounge upstairs." },
  { q: "How late are you open?", a: "Every day from 8 AM to 1 AM. Breakfast is served all day." },
  { q: "How do I get here?", a: "Kala Ghoda is walkable from Churchgate and CSMT stations, and a short taxi ride from Colaba. Lanes in the area are narrow — a taxi or a walk is easier than parking." },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-cream/10 border-y border-cream/10">
      {faqs.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? null : i)} data-hover className="flex w-full items-center justify-between gap-6 py-6 text-left">
            <span className={`font-serif text-2xl transition-colors md:text-3xl ${open === i ? "text-gold" : "text-cream"}`}>{f.q}</span>
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-3xl text-gold">
              +
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="overflow-hidden">
                <p className="max-w-3xl pb-7 font-serif text-xl leading-relaxed text-cream/65">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Visit() {
  const { dayIdx } = useOpenStatus();
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const cls = "w-full border-b border-cream/30 bg-transparent py-3 font-serif text-xl text-cream placeholder:text-cream/25 transition focus:border-gold focus:outline-none";

  return (
    <>
      <PageHero eyebrow="Find the lane" title="Visit" script="the green door" image={img.facade}>
        Kala Ghoda, Fort — behind Rhythm House, opposite the synagogue. Follow the painted gentlemen.
      </PageHero>

      <section className="bg-moss px-6 pb-24 pt-4">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-5">
            <Reveal>
              <Eyebrow>Address</Eyebrow>
              <address className="mt-5 font-serif text-3xl not-italic leading-snug text-cream">
                {CONTACT.address.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </address>
              <div className="mt-6 flex flex-wrap gap-4">
                <Btn href={CONTACT.maps}>
                  Directions <Arrow />
                </Btn>
                <Btn href={CONTACT.phoneHref} variant="ghost">
                  Call us
                </Btn>
              </div>
              <div className="mt-6 space-y-1 font-serif text-xl text-cream/70">
                <a href={CONTACT.phoneHref} className="block hover:text-gold">
                  {CONTACT.phone}
                </a>
                <a href="tel:+912222020145" className="block hover:text-gold">
                  {CONTACT.phone2}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex items-center justify-between">
                <Eyebrow>Opening hours</Eyebrow>
                <OpenBadge />
              </div>
              <ul className="mt-6 divide-y divide-cream/10 border-y border-cream/10">
                {hours.map((h, i) => (
                  <li key={h.day} className={`relative flex items-center justify-between py-4 font-serif text-xl ${i === dayIdx ? "text-gold" : "text-cream/70"}`}>
                    {i === dayIdx && <motion.span layoutId="today" className="absolute -left-4 h-2 w-2 rounded-full bg-gold" />}
                    <span>{h.day}</span>
                    <span className="tabular-nums">{h.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" y={60}>
            <div className="relative h-full min-h-[480px]">
              <div className="absolute -bottom-4 -right-4 h-full w-full border border-gold/40" />
              <div className="relative h-full min-h-[480px] overflow-hidden bg-forest">
                <iframe
                  title="Map to Bake House Café"
                  src="https://www.google.com/maps?q=Bake+House+Cafe+Kala+Ghoda+Mumbai&output=embed"
                  className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.55)_saturate(0.8)_hue-rotate(15deg)_brightness(0.85)_contrast(1.05)]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(23,19,13,0.6)]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-6 font-black text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] text-cream">
              <Words text="Before you" /> <span className="font-script text-gold sign-glow">come by</span>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-moss px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>Write to us</Eyebrow>
            <h2 className="mt-6 font-black text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] text-cream">
              <Words text="Say" /> <span className="font-script text-gold sign-glow">hello</span>
            </h2>
            <p className="mt-6 max-w-md font-serif text-xl leading-relaxed text-cream/70">Private bookings, birthday cakes, feedback or a lost scarf — drop us a line and we'll write back.</p>
          </div>
          <div>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="s" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="border border-gold/40 p-10 text-center">
                  <div className="font-script text-6xl text-gold sign-glow">Posted!</div>
                  <p className="mt-4 font-serif text-xl text-cream/75">Thank you{f.name ? `, ${f.name.split(" ")[0]}` : ""}. Your note is in the post-box. For anything urgent, ring {CONTACT.phone}.</p>
                  <button onClick={() => { setSent(false); setF({ name: "", email: "", msg: "" }); }} className="mt-6 text-[0.66rem] uppercase tracking-[0.3em] text-gold underline underline-offset-4" data-hover>
                    Write another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="f"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (f.name && f.msg) setSent(true);
                  }}
                  className="space-y-8"
                >
                  <input className={cls} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
                  <input className={cls} type="email" placeholder="Email (optional)" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
                  <textarea className={`${cls} resize-none`} rows={4} placeholder="Your message" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} required />
                  <Btn type="submit">
                    Send message <Arrow />
                  </Btn>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
