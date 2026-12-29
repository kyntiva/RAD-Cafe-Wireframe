import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ArrowUpRight, MapPin, Phone, Clock, Instagram, Coffee, Croissant, Leaf } from "lucide-react";
import { mountPlaceListMap, mapsDirectionsUrl } from "@meta-ai/artifact-maps/helpers";
import "@meta-ai/artifact-maps/index.css";
import heroImg from "container:///mnt/data/src/assets/7b7459f8f01c0796-image_search_1_rad_cafe_auckland_interior_coffee_brunch_d2cp.jpg";
import storyImg from "container:///mnt/data/src/assets/d8c024c9cc77ff25-image_search_0_rad_cafe_mt_eden_auckland_cafe_food_2j1s.jpg";

const NAV = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Our Story", href: "#story", id: "story" },
  { label: "Menu", href: "#menu", id: "menu" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Visit Us", href: "#visit", id: "visit" },
];

const MENU: Record<string, { name: string; desc: string; tag?: string }[]> = {
  Brunch: [
    { name: "Eggs Benedict", desc: "A Kiwi brunch staple — including a pulled pork option.", tag: "Local favourite" },
    { name: "Cornflake-crusted French toast", desc: "Crisp, golden and made for slow mornings." },
    { name: "Kimchi bacon omurice", desc: "Where the brunch menu leans into RAD's Asian-inspired side." },
    { name: "Korean fried chicken burger", desc: "Crunchy, generous, and not for the faint-hearted." },
    { name: "Scallion pancake", desc: "Savoury, crisp-edged and made to share — or not." },
    { name: "Cabinet baking", desc: "Lemon loaf, cheese scones and whatever's fresh in the cabinet today.", tag: "Daily" },
  ],
  "Vietnamese-inspired": [
    { name: "Banh mi", desc: "Generously stuffed, and the sandwich that put RAD on the map.", tag: "Signature" },
    { name: "Vietnamese vermicelli bowl", desc: "Fresh, bright and satisfying." },
    { name: "Pho", desc: "A comforting bowl, RAD style." },
    { name: "Korean cheese kimchi fried rice", desc: "Rich, tangy and properly filling." },
    { name: "Soba bowl", desc: "Light, fresh and full of flavour." },
  ],
  "Coffee & Drinks": [
    { name: "Flat white & espresso range", desc: "Poured with Rocket coffee, made to perfection.", tag: "Rocket roast" },
    { name: "Vietnamese coffee", desc: "Strong, sweet and unmistakable." },
    { name: "Iced coffee", desc: "For warm Mt Eden afternoons." },
    { name: "Hot chocolate", desc: "Properly chocolatey, topped the RAD way." },
    { name: "Smoothies & juices", desc: "Fresh and fruity, made to order." },
    { name: "Green smoothie", desc: "The virtuous option that still tastes like a treat." },
  ],
};
const TABS = Object.keys(MENU);

const PLACE = { label: "RAD Cafe · 397 Mt Eden Road", lat: -36.88086, lng: 174.76182 };

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [tab, setTab] = useState(TABS[0]);
  const [mapGone, setMapGone] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useReveal();

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    let map: { destroy: () => void } | undefined;
    try {
      map = mountPlaceListMap(
        mapRef.current,
        { places: [PLACE], rows: rowRef.current ? [rowRef.current] : [] },
        () => setMapGone(true)
      );
    } catch { setMapGone(true); }
    return () => { try { map?.destroy(); } catch { /* noop */ } };
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let n: number | null = null;
    if (e.key === "ArrowRight") n = (i + 1) % TABS.length;
    if (e.key === "ArrowLeft") n = (i - 1 + TABS.length) % TABS.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = TABS.length - 1;
    if (n !== null) { e.preventDefault(); setTab(TABS[n]); tabRefs.current[n]?.focus(); }
  };

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[var(--cream)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>

      {/* NAV */}
      <header data-safe-area-sticky-top className="sticky z-40 border-b border-[var(--line)] bg-[var(--cream)]/95 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3.5 sm:px-8">
          <a href="#home" className="flex items-baseline gap-2.5" aria-label="RAD Cafe home">
            <span className="font-display text-[32px] font-semibold leading-none tracking-tight">RAD</span>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--ink-soft)]">Cafe · Mt Eden</span>
          </a>
          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={n.href}
                className={`text-[15px] font-semibold transition-colors hover:text-[var(--terra)] ${active === n.id ? "text-[var(--terra)] underline decoration-2 underline-offset-8" : "text-[var(--ink)]"}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#menu" className="ml-auto hidden rounded-full bg-[var(--sage)] px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-[var(--sage-dark)] sm:block lg:ml-0">
            View Menu
          </a>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] sm:ml-0 lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-[var(--line)] px-5 py-3 lg:hidden" aria-label="Mobile">
            {NAV.map((n) => (
              <a key={n.id} href={n.href} onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-[var(--line)]/60 py-3.5 font-display text-2xl last:border-0 ${active === n.id ? "text-[var(--terra)]" : ""}`}>
                {n.label}<ArrowUpRight size={20} className="text-[var(--sage)]" />
              </a>
            ))}
            <a href="#menu" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-[var(--sage)] py-3.5 text-center font-bold text-white">View Menu</a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[var(--terra)]">
              <span className="h-px w-10 bg-[var(--terra)]" /> Mt Eden Village, Auckland
            </p>
            <h1 className="mt-6 font-display font-medium leading-[0.98] tracking-tight text-[clamp(2.9rem,9vw,5.6rem)]">
              GOOD FOOD.<br />GOOD <em className="text-[var(--sage-dark)]">COFFEE.</em><br />GOOD TIMES.
            </h1>
            <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-[var(--ink-soft)]">
              Your neighbourhood cafe on Mt Eden Road — known for Rocket coffee, generously stuffed
              banh mi, and Asian-inspired brunch sitting happily alongside the Kiwi staples.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-[var(--sage)] px-7 py-3.5 font-bold text-white transition-colors hover:bg-[var(--sage-dark)]">
                Explore Menu <ArrowRight size={18} />
              </a>
              <a href="#visit" className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-7 py-3.5 font-bold transition-colors hover:bg-[var(--ink)] hover:text-[var(--cream)]">
                <MapPin size={18} /> Find Us
              </a>
            </div>
            <p className="mt-10 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-[var(--ink-soft)]">
              <span>397 Mt Eden Road</span><span className="text-[var(--terra)]">·</span><span>Open 7 days</span>
            </p>
          </div>
          <figure className="relative lg:col-span-6 lg:pl-8">
            <div className="absolute -left-2 top-8 hidden h-full w-full border border-[var(--sage)] lg:block" aria-hidden />
            <img src={heroImg} alt="Inside RAD Cafe, Mt Eden — the counter and cafe interior"
              className="relative aspect-[4/3] w-full object-cover" />
            <figcaption className="relative mt-3 flex items-center justify-between text-[13px] font-semibold text-[var(--ink-soft)]">
              <span>Inside RAD, Mt Eden</span><span className="uppercase tracking-[0.18em]">Est. village local</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="border-y border-[var(--line)] bg-[var(--paper)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
          <figure className="reveal lg:col-span-5">
            <img src={storyImg} alt="A hot chocolate at RAD Cafe, Mt Eden"
              className="aspect-[4/5] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/5]" />
            <figcaption className="mt-3 text-[13px] font-semibold text-[var(--ink-soft)]">Hot chocolate, done properly — at RAD.</figcaption>
          </figure>
          <div className="reveal lg:col-span-7 lg:pl-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[var(--terra)]">Our Story</p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5.5vw,3.6rem)] font-medium leading-[1.05]">
              A village local,<br />through and through.
            </h2>
            <div className="mt-7 max-w-[62ch] space-y-5 text-[17px] leading-relaxed text-[var(--ink-soft)]">
              <p>
                RAD is the kind of place you can cruise into for a quick coffee on your way through
                the village — or settle in and linger all day. Either way, the coffee is made to
                perfection and nobody's rushing you out the door.
              </p>
              <p>
                With Vietnamese-Kiwi roots, the kitchen moves easily between both worlds: a banh mi
                that became the signature, Asian-inspired brunch plates, and the cabinet and classics
                every neighbourhood cafe needs. It's that mix — familiar, generous, a little
                unexpected — that keeps Mt Eden coming back.
              </p>
            </div>
            <dl className="mt-11 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-8 min-[480px]:grid-cols-3">
              {[
                { icon: Clock, k: "Open 7 days", v: "Every day of the week" },
                { icon: Coffee, k: "Rocket coffee", v: "Poured with care" },
                { icon: Croissant, k: "Banh mi, brunch & cabinet", v: "Something for everyone" },
              ].map((f) => (
                <div key={f.k}>
                  <f.icon size={22} className="text-[var(--sage-dark)]" />
                  <dt className="mt-3 font-display text-xl leading-snug">{f.k}</dt>
                  <dd className="mt-1 text-sm text-[var(--ink-soft)]">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[var(--terra)]">Menu</p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5.5vw,3.6rem)] font-medium leading-[1.05]">What's cooking</h2>
          </div>
          <p className="max-w-[38ch] text-[15px] leading-relaxed text-[var(--ink-soft)]">
            Brunch, Vietnamese-inspired plates, and coffee worth crossing the village for.
          </p>
        </div>

        <div role="tablist" aria-label="Menu categories" className="mt-10 flex flex-wrap gap-2 border-b border-[var(--line)] pb-5">
          {TABS.map((t, i) => (
            <button key={t} role="tab" id={`tab-${i}`} aria-selected={tab === t} aria-controls={`panel-${i}`}
              tabIndex={tab === t ? 0 : -1}
              ref={(el) => { tabRefs.current[i] = el; }}
              onClick={() => setTab(t)} onKeyDown={(e) => onTabKey(e, i)}
              className={`rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors ${tab === t ? "bg-[var(--ink)] text-[var(--cream)]" : "border border-[var(--line)] bg-[var(--paper)] hover:border-[var(--sage)] hover:text-[var(--sage-dark)]"}`}>
              {t}
            </button>
          ))}
        </div>

        {TABS.map((t, i) => (
          <div key={t} role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`} hidden={tab !== t}>
            <ul className="grid gap-x-14 md:grid-cols-2">
              {MENU[t].map((item) => (
                <li key={item.name} className="group border-b border-[var(--line)]/80 py-6">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-[22px] leading-snug transition-colors group-hover:text-[var(--sage-dark)]">{item.name}</h3>
                    {item.tag && <span className="rounded-full bg-[var(--sage-pale)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--sage-dark)]">{item.tag}</span>}
                  </div>
                  <p className="mt-1.5 max-w-[52ch] leading-relaxed text-[var(--ink-soft)]">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-8 flex items-start gap-2 text-sm leading-relaxed text-[var(--ink-soft)]">
          <Leaf size={16} className="mt-0.5 shrink-0 text-[var(--sage)]" />
          Concept menu — items drawn from public listings and reviews; final menu and prices to be confirmed with RAD.
        </p>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="border-y border-[var(--line)] bg-[var(--ink)] text-[var(--cream)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#D89A76]">Gallery</p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,5.5vw,3.6rem)] font-medium leading-[1.05]">Life at RAD</h2>
            </div>
            <a href="https://www.instagram.com/rad_cafe/" target="_blank" rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--cream)]/40 px-5 py-2.5 font-bold transition-colors hover:bg-[var(--cream)] hover:text-[var(--ink)]">
              <Instagram size={18} /> @rad_cafe
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <figure className="reveal col-span-2 row-span-2">
              <img src={heroImg} alt="RAD Cafe interior and counter, Mt Eden" className="h-full min-h-[260px] w-full object-cover object-[70%_center]" />
            </figure>
            <figure className="reveal">
              <img src={storyImg} alt="Hot chocolate at RAD Cafe" className="aspect-square w-full object-cover object-top" />
            </figure>
            {["food", "coffee"].map((k) => (
              <div key={k} className="reveal flex aspect-square flex-col items-center justify-center gap-2 bg-[var(--sage-pale)] p-5 text-center text-[var(--sage-dark)]">
                <span className="font-display text-xl capitalize">{k}</span>
                <span className="text-[13px] font-semibold leading-snug">RAD photo to be supplied — {k}</span>
              </div>
            ))}
            <figure className="reveal">
              <img src={storyImg} alt="Hot chocolate detail at RAD Cafe" className="aspect-square w-full object-cover object-bottom" />
            </figure>
            <figure className="reveal">
              <img src={heroImg} alt="Inside RAD Cafe, a closer crop of the counter" className="aspect-square w-full object-cover object-left" />
            </figure>
            {["interior", "cabinet"].map((k) => (
              <div key={k} className="reveal flex aspect-square flex-col items-center justify-center gap-2 bg-[var(--cream-2)] p-5 text-center text-[var(--ink-soft)]">
                <span className="font-display text-xl capitalize">{k}</span>
                <span className="text-[13px] font-semibold leading-snug">RAD photo to be supplied — {k}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[var(--cream)]/60">
            Real RAD photographs shown; labelled tiles mark where RAD's own food, interior, coffee and cabinet photos will sit.
          </p>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[var(--terra)]">Visit Us</p>
        <h2 className="reveal mt-4 font-display text-[clamp(2.1rem,5.5vw,3.6rem)] font-medium leading-[1.05]">Find us in the village</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="reveal space-y-9 lg:col-span-5">
            <div>
              <h3 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--ink-soft)]"><MapPin size={15} className="text-[var(--terra)]" /> Address</h3>
              <address className="mt-3 font-display text-2xl not-italic leading-snug">
                397 Mt Eden Road,<br />Mt Eden, Auckland 1024,<br />New Zealand
              </address>
              <a href="https://www.google.com/maps/dir/?api=1&destination=RAD+Cafe+397+Mt+Eden+Road+Auckland+1024"
                target="_blank" rel="noopener"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--sage)] px-6 py-3 font-bold text-white transition-colors hover:bg-[var(--sage-dark)]">
                Get directions <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="border-t border-[var(--line)] pt-7">
              <h3 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--ink-soft)]"><Phone size={15} className="text-[var(--terra)]" /> Phone</h3>
              <p className="mt-3 flex flex-wrap items-center gap-3">
                <a href="tel:+64220566160" className="font-display text-2xl transition-colors hover:text-[var(--sage-dark)]">+64 22 056 6160</a>
                <span className="rounded-full border border-[var(--terra)]/50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--terra)]">Please confirm</span>
              </p>
            </div>
            <div className="border-t border-[var(--line)] pt-7">
              <h3 className="flex flex-wrap items-center gap-3 text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--ink-soft)]">
                <span className="flex items-center gap-2"><Clock size={15} className="text-[var(--terra)]" /> Opening hours</span>
                <span className="rounded-full border border-[var(--terra)]/50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--terra)]">Hours to be confirmed</span>
              </h3>
              <dl className="mt-4 space-y-2.5 text-[17px]">
                <div className="flex flex-wrap justify-between gap-x-6 border-b border-dotted border-[var(--line)] pb-2.5">
                  <dt className="font-semibold">Monday – Friday</dt><dd>6:30am – 3:00pm</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-6 border-b border-dotted border-[var(--line)] pb-2.5">
                  <dt className="font-semibold">Saturday – Sunday</dt><dd>8:00am – 3:30pm</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            {mapGone && <p className="mb-3 text-sm font-semibold text-[var(--ink-soft)]">Map unavailable</p>}
            {!mapGone && <div ref={mapRef} className="h-[420px] w-full overflow-hidden border border-[var(--line)]" aria-label="Map showing RAD Cafe" />}
            <div ref={rowRef} className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border border-[var(--line)] bg-[var(--paper)] px-5 py-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--terra)] font-display font-semibold text-white">1</span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg leading-snug">RAD Cafe · 397 Mt Eden Road</p>
                <p className="text-sm text-[var(--ink-soft)]">Mt Eden, Auckland 1024</p>
              </div>
              <a href={mapsDirectionsUrl(PLACE)} target="_blank" rel="noopener"
                className="inline-flex items-center gap-1.5 font-bold text-[var(--sage-dark)] hover:text-[var(--terra)]">
                Directions <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--ink)] text-[var(--cream)]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <p className="flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-semibold leading-none">RAD</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cream)]/60">Cafe · Mt Eden</span>
              </p>
              <address className="mt-5 text-[15px] not-italic leading-relaxed text-[var(--cream)]/70">
                397 Mt Eden Road, Mt Eden,<br />Auckland 1024, New Zealand
              </address>
              <a href="tel:+64220566160" className="mt-2 block text-[15px] font-semibold hover:text-white">+64 22 056 6160</a>
            </div>
            <nav className="flex flex-col gap-2.5" aria-label="Footer">
              {NAV.map((n) => (
                <a key={n.id} href={n.href} className="font-semibold text-[var(--cream)]/80 transition-colors hover:text-white">{n.label}</a>
              ))}
            </nav>
            <a href="https://www.instagram.com/rad_cafe/" target="_blank" rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--cream)]/40 px-5 py-2.5 font-bold transition-colors hover:bg-[var(--cream)] hover:text-[var(--ink)]">
              <Instagram size={18} /> @rad_cafe
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cream)]/15 pt-6 text-[13px] text-[var(--cream)]/50">
            <span>RAD Cafe — good food, good coffee, good times.</span>
            <span>Website concept by Kyntiva — Build • Test • Improve</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
