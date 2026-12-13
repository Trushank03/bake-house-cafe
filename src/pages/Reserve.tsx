import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "../assets";
import { CONTACT } from "../data";
import { useSlip } from "../lib/slip";
import { A } from "../lib/nav";
import { Arrow, Btn, CupMark, EASE, PageHero } from "../components/ui";

const PERIODS = [
  { k: "Breakfast", from: 8, to: 11.5 },
  { k: "Lunch", from: 12, to: 15.5 },
  { k: "Tea", from: 16, to: 18.5 },
  { k: "Supper", from: 19, to: 22.5 },
  { k: "Late", from: 23, to: 23.5 },
];
const SEATS = [
  { k: "Dining room", d: "Ground floor · tiles & portrait chairs" },
  { k: "Velvet lounge", d: "Upstairs · banquettes & lamplight" },
  { k: "By the garden bench", d: "Outside · flowers & the painted regulars" },
];
const OCCASIONS = ["Just because", "Birthday", "Date night", "Catch-up", "Work brunch"];

const fmt = (h: number) => {
  const hh = Math.floor(h);
  const mm = h % 1 ? "30" : "00";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${mm} ${hh >= 12 ? "PM" : "AM"}`;
};
const slotsOf = (from: number, to: number) => {
  const a: number[] = [];
  for (let h = from; h <= to; h += 0.5) a.push(h);
  return a;
};
const todayISO = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <label className="block">
      <span className="text-[0.62rem] uppercase tracking-[0.35em] text-gold">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </label>
  );
}
const inputCls = "w-full border-b border-cream/30 bg-transparent py-3 font-serif text-2xl text-cream placeholder:text-cream/25 transition focus:border-gold focus:outline-none [color-scheme:dark]";

export default function Reserve() {
  const { lines, total, count, setOpen } = useSlip();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(todayISO());
  const [period, setPeriod] = useState(0);
  const [time, setTime] = useState<number | null>(null);
  const [guests, setGuests] = useState(2);
  const [seat, setSeat] = useState(0);
  const [occ, setOcc] = useState(0);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<null | { ref: string }>(null);

  const prettyDate = useMemo(() => {
    if (!date) return "—";
    const d = new Date(date + "T12:00:00");
    return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" });
  }, [date]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (name.trim().length < 2) er.name = "Tell us who to expect.";
    if (phone.replace(/\D/g, "").length < 10) er.phone = "A 10-digit number so we can confirm.";
    if (!date || date < todayISO()) er.date = "Pick today or a future day.";
    if (time === null) er.time = "Choose a time slot.";
    setErrors(er);
    if (Object.keys(er).length) return;
    const ref = "BHC-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    setDone({ ref });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ics = () => {
    if (time === null) return;
    const [y, m, d] = date.split("-");
    const sh = Math.floor(time);
    const sm = time % 1 ? 30 : 0;
    const end = time + 1.5;
    const eh = Math.floor(end) % 24;
    const em = end % 1 ? 30 : 0;
    const p = (n: number) => String(n).padStart(2, "0");
    const text = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Bake House Cafe//EN",
      "BEGIN:VEVENT",
      `UID:${done?.ref}@bakehousecafe`,
      `DTSTART:${y}${m}${d}T${p(sh)}${p(sm)}00`,
      `DTEND:${y}${m}${d}T${p(eh)}${p(em)}00`,
      `SUMMARY:Table at Bake House Café (${guests})`,
      "LOCATION:Bake House Café\\, Kala Ghoda\\, Fort\\, Mumbai",
      `DESCRIPTION:Ref ${done?.ref} · ${SEATS[seat].k} · call ${CONTACT.phone} to change`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
    a.download = "bake-house-reservation.ics";
    a.click();
  };

  /* ───────── the ticket ───────── */
  const ticket = (
    <div className="relative">
      <div className="paper relative px-7 pb-8 pt-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]" style={{ clipPath: "polygon(0 0,100% 0,100% 97%,97% 100%,94% 97%,91% 100%,88% 97%,85% 100%,82% 97%,79% 100%,76% 97%,73% 100%,70% 97%,67% 100%,64% 97%,61% 100%,58% 97%,55% 100%,52% 97%,49% 100%,46% 97%,43% 100%,40% 97%,37% 100%,34% 97%,31% 100%,28% 97%,25% 100%,22% 97%,19% 100%,16% 97%,13% 100%,10% 97%,7% 100%,4% 97%,1% 100%,0 97%)" }}>
        <div className="flex items-center justify-between border-b-[3px] border-double border-ink/70 pb-3">
          <div>
            <div className="font-black text-3xl leading-none">Telegram</div>
            <div className="font-news text-[0.65rem] uppercase tracking-[0.3em] text-ink/60">Table request · Bake House</div>
          </div>
          <CupMark className="h-10 w-10 text-ink" steam={false} />
        </div>
        <dl className="mt-5 space-y-3 font-news text-ink">
          {[
            ["For", name.trim() || "—"],
            ["On", prettyDate],
            ["At", time === null ? "—" : fmt(time)],
            ["Party of", String(guests)],
            ["Seated", SEATS[seat].k],
            ["Occasion", OCCASIONS[occ]],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-3">
              <dt className="w-20 shrink-0 text-[0.65rem] uppercase tracking-[0.25em] text-ink/55">{k}</dt>
              <span className="min-w-3 flex-1 border-b border-dotted border-ink/40" />
              <dd className="max-w-[60%] text-right text-lg font-bold leading-tight">
                <motion.span key={String(v)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
                  {v}
                </motion.span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 border-t border-dashed border-ink/40 pt-4 font-news">
          <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.25em] text-ink/55">
            <span>Pre-planned order</span>
            <button type="button" onClick={() => setOpen(true)} className="text-wine underline underline-offset-2" data-hover>
              {count ? "Edit slip" : "Open slip"}
            </button>
          </div>
          {lines.length === 0 ? (
            <p className="mt-2 text-sm italic text-ink/55">
              Nothing yet —{" "}
              <A to="/menu" className="text-wine underline">
                fill your slip from the menu
              </A>
              .
            </p>
          ) : (
            <>
              <ul className="mt-2 space-y-1 text-sm">
                {lines.map((l) => (
                  <li key={l.id} className="flex justify-between gap-4">
                    <span>
                      {l.qty}× {l.name}
                    </span>
                    <span className="tabular-nums">₹{l.qty * l.price}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-ink/40 pt-2 text-lg font-bold">
                <span>Estimated</span>
                <span>₹{total}</span>
              </div>
            </>
          )}
        </div>
        {notes && <p className="mt-4 border-l-2 border-wine pl-3 font-news text-sm italic text-ink/70">“{notes}”</p>}
        <AnimatePresence>
          {done && (
            <motion.div key="stamp" className="pointer-events-none absolute bottom-16 right-6 -rotate-[10deg] border-[5px] border-double border-wine px-4 py-2 text-center font-black text-4xl leading-none text-wine" style={{ animation: "stamp 0.7s 0.4s both cubic-bezier(.2,.9,.3,1.2)", opacity: 0 }}>
              Received
              <div className="mt-1 font-news text-[0.6rem] font-normal uppercase tracking-[0.3em]">{done.ref}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Hold a table" title="Reserve" script="your afternoon" image={img.lounge}>
        Tell us when, how many and where you'd like to sit. We'll ring to confirm — and have the table laid.
      </PageHero>

      <section className="relative bg-moss px-6 pb-32 pt-6">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="done" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: EASE }}>
                  <div className="font-script text-7xl text-gold sign-glow">Thank you, {name.trim().split(" ")[0]}.</div>
                  <p className="mt-6 max-w-lg font-serif text-2xl leading-relaxed text-cream/75">
                    Your request is on its way to the front desk. Expect a call on <span className="text-gold">{phone}</span> to confirm. Table reference <span className="text-gold">{done.ref}</span>.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <Btn onClick={ics}>Add to calendar</Btn>
                    <Btn to="/menu" variant="ghost">
                      Browse the menu
                    </Btn>
                    <Btn
                      variant="ghost"
                      onClick={() => {
                        setDone(null);
                        setTime(null);
                      }}
                    >
                      Edit request
                    </Btn>
                  </div>
                  <p className="mt-10 text-sm text-cream/45">
                    Need to change something sooner? Call{" "}
                    <a href={CONTACT.phoneHref} className="text-gold">
                      {CONTACT.phone}
                    </a>
                    .
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} className="space-y-12" noValidate>
                  <div className="grid gap-8 md:grid-cols-2">
                    <Field label="Your name" error={errors.name}>
                      <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Eleanor Rigby" autoComplete="name" />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98xxx xxxxx" inputMode="tel" autoComplete="tel" />
                    </Field>
                    <Field label="Date" error={errors.date}>
                      <input type="date" className={inputCls} value={date} min={todayISO()} onChange={(e) => setDate(e.target.value)} />
                    </Field>
                    <Field label="Guests">
                      <div className="flex items-center gap-6 pt-1">
                        <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} data-hover className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-2xl text-cream transition hover:border-gold hover:text-gold">
                          −
                        </button>
                        <motion.span key={guests} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-10 text-center font-serif text-5xl text-gold">
                          {guests}
                        </motion.span>
                        <button type="button" onClick={() => setGuests(Math.min(12, guests + 1))} data-hover className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-2xl text-cream transition hover:border-gold hover:text-gold">
                          +
                        </button>
                        {guests >= 10 && <span className="text-xs text-cream/50">Larger group? Please call us.</span>}
                      </div>
                    </Field>
                  </div>

                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.35em] text-gold">Time of day</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {PERIODS.map((p, i) => (
                        <button type="button" key={p.k} onClick={() => setPeriod(i)} data-hover className={`border-b-2 px-4 py-2 font-serif text-xl transition ${period === i ? "border-gold text-gold" : "border-transparent text-cream/55 hover:text-cream"}`}>
                          {p.k}
                        </button>
                      ))}
                    </div>
                    <div key={period} className="mt-5 flex flex-wrap gap-3">
                      {slotsOf(PERIODS[period].from, PERIODS[period].to).map((h, i) => (
                        <motion.button
                          type="button"
                          key={h}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.04 }}
                          onClick={() => setTime(h)}
                          data-hover
                          className={`rounded-full border px-5 py-2.5 text-sm tracking-wider transition ${time === h ? "border-gold bg-gold text-ink" : "border-cream/25 text-cream/80 hover:border-gold"}`}
                        >
                          {fmt(h)}
                        </motion.button>
                      ))}
                    </div>
                    {errors.time && <span className="mt-2 block text-xs text-red-300">{errors.time}</span>}
                  </div>

                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.35em] text-gold">Where would you like to sit?</div>
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      {SEATS.map((s, i) => (
                        <button type="button" key={s.k} onClick={() => setSeat(i)} data-hover className={`border p-5 text-left transition duration-500 ${seat === i ? "border-gold bg-gold/10" : "border-cream/15 hover:border-cream/40"}`}>
                          <div className={`font-serif text-2xl ${seat === i ? "text-gold" : "text-cream"}`}>{s.k}</div>
                          <div className="mt-1 text-xs text-cream/55">{s.d}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.35em] text-gold">The occasion</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {OCCASIONS.map((o, i) => (
                        <button type="button" key={o} onClick={() => setOcc(i)} data-hover className={`rounded-full border px-5 py-2 font-serif text-lg italic transition ${occ === i ? "border-gold text-gold" : "border-cream/20 text-cream/65 hover:border-cream/50"}`}>
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Field label="Anything we should know?">
                    <textarea className={`${inputCls} resize-none text-xl`} rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Allergies, a high chair, a surprise cake…" />
                  </Field>

                  <div className="flex flex-wrap items-center gap-6">
                    <Btn type="submit">
                      Send request <Arrow />
                    </Btn>
                    <span className="text-xs text-cream/45">We'll call to confirm. No payment needed to hold a table.</span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.2, delay: 0.6, ease: EASE }}>
                {ticket}
              </motion.div>
              <p className="mt-6 text-center text-[0.62rem] uppercase tracking-[0.3em] text-cream/40">Your telegram updates as you type</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
