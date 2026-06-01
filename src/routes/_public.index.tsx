import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Flame, UtensilsCrossed, Wine, Trees, Star, MessageCircle, ChevronRight,
} from "lucide-react";
import { OliveBranch } from "@/components/OliveBranch";
import { MenuItemCard } from "@/components/MenuItemCard";
import { useMenu } from "@/store/menuStore";
import { useCart } from "@/store/cartStore";
import { CATEGORIES } from "@/constants/menu";
import { RESTAURANT, formatFCFA, waLink } from "@/constants/config";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    meta: [
      { title: "Le Philipat — European Garden Dining à Lomé" },
      { name: "description", content: "Bienvenue au Philipat. Restaurant, bar et pizzeria au feu de bois au cœur de Lomé. Cuisine française et italienne, terrasse conviviale." },
      { property: "og:title", content: "Le Philipat — European Garden Dining" },
      { property: "og:description", content: "Restaurant · Bar · Pizzeria au feu de bois à Lomé, Togo." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function useTypewriter(text: string, speed = 80) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-5xl md:text-6xl text-olive font-semibold">{n}</div>
      <div className="text-sm uppercase tracking-wider text-[var(--muted-foreground)] mt-1">{label}</div>
    </div>
  );
}

const reviews = [
  { name: "Aïcha K.", text: "Une expérience inoubliable. Pizzas extraordinaires, ambiance chaleureuse.", rating: 5 },
  { name: "Marc D.", text: "Le meilleur restaurant français de Lomé. Service impeccable et terrasse magnifique.", rating: 5 },
  { name: "Fatou A.", text: "Les cocktails maison sont une merveille. Je recommande le Philipat Sunset.", rating: 5 },
  { name: "Pierre L.", text: "La côte de bœuf est divine. Un vrai moment de gastronomie au cœur de Lomé.", rating: 5 },
];

function Home() {
  const items = useMenu((s) => s.items);
  const addToCart = useCart((s) => s.add);
  const [activeCat, setActiveCat] = useState<string>("Entrées");
  const title = useTypewriter("Bienvenue au Philipat", 70);

  // Mini reservation form
  const [resName, setResName] = useState("");
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("");
  const [resGuests, setResGuests] = useState(2);
  const sendReservation = () => {
    const msg = [
      `RESERVATION — ${RESTAURANT.name}`,
      "--------------------------------",
      `Nom: ${resName}`,
      `Date: ${resDate}`,
      `Heure: ${resTime}`,
      `Couverts: ${resGuests}`,
      "--------------------------------",
    ].join("\n");
    window.open(waLink(msg), "_blank");
  };

  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80"
            alt="Terrasse du Philipat"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white px-5 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Ouvert maintenant
          </div>
          <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl mt-6 text-balance">
            {title}
            <span className="inline-block w-1 h-12 md:h-20 bg-terracotta ml-2 animate-pulse" />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="mt-5 text-lg md:text-xl opacity-90 max-w-2xl mx-auto"
          >
            Restaurant · Bar · Pizzeria au Feu de Bois — Lomé, Togo
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="font-accent text-2xl md:text-3xl text-terracotta mt-2"
          >
            European Garden Dining
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.6 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <Link to="/menu" className="bg-olive hover:bg-[var(--olive-dark)] px-8 py-3.5 rounded-full font-medium transition-colors">
              Voir le Menu
            </Link>
            <Link to="/reserve" className="border-2 border-terracotta text-terracotta hover:bg-terracotta hover:text-white px-8 py-3.5 rounded-full font-medium transition-colors">
              Réserver une Table
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-8 z-10"
        >
          <OliveBranch className="w-24 h-24 text-terracotta/70" />
        </motion.div>
      </section>

      {/* HIGHLIGHTS BAR */}
      <section className="relative -mt-12 z-20 px-5">
        <div className="max-w-6xl mx-auto bg-[var(--ivory)] rounded-2xl shadow-xl px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { Icon: Flame, label: "Pizzeria au Feu de Bois" },
            { Icon: UtensilsCrossed, label: "Cuisine Française & Italienne" },
            { Icon: Wine, label: "Bar & Cocktails Maison" },
            { Icon: Trees, label: "Terrasse Conviviale" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 rounded-full bg-terracotta/10 grid place-items-center text-terracotta shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIALTIES */}
      <section className="max-w-7xl mx-auto px-5 py-24">
        <div className="text-center mb-14">
          <p className="font-accent text-2xl text-terracotta">Nos Spécialités</p>
          <h2 className="font-heading text-4xl md:text-5xl mt-1">Une cuisine, trois univers</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-7">
          {[
            { title: "La Pizzeria", desc: "Nos pizzas cuites au feu de bois, parmi les meilleures de Lomé.", img: "photo-1604068549290-dea0e4a305ca", to: "/pizzeria" },
            { title: "Les Plats du Chef", desc: "Langouste, poissons frais, viandes grillées, pâtes maison.", img: "photo-1559737558-2f5a35f4523b", to: "/menu" },
            { title: "Le Bar", desc: "Cocktails maison, vins sélectionnés, ambiance lounge.", img: "photo-1551024506-0bccd828d307", to: "/bar" },
          ].map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className={`group relative ${i === 1 ? "md:mt-12" : ""}`}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src={`https://images.unsplash.com/${s.img}?auto=format&fit=crop&w=800&q=80`}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-5">
                <h3 className="font-heading text-3xl">{s.title}</h3>
                <p className="text-[var(--muted-foreground)] mt-2">{s.desc}</p>
                <Link to={s.to} className="inline-flex items-center gap-1 mt-3 text-terracotta font-medium hover:gap-2 transition-all">
                  Découvrir <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MENU APERCU */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-10">
            <p className="font-accent text-2xl text-terracotta">Notre Carte</p>
            <h2 className="font-heading text-4xl md:text-5xl mt-1">Un aperçu du menu</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {(["Entrées", "Plats Principaux", "Pizzas", "Desserts", "Cocktails"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`px-5 py-2 rounded-full text-sm transition-colors ${
                  activeCat === c ? "bg-olive text-white" : "bg-[var(--ivory)] hover:bg-[var(--ivory-dark)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.filter((i) => i.category === activeCat).slice(0, 4).map((it) => (
              <MenuItemCard key={it.id} item={it} onAdd={addToCart} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/menu" className="inline-flex items-center gap-2 bg-terracotta text-white px-7 py-3 rounded-full hover:bg-[var(--terracotta-dark)] transition-colors">
              Voir le Menu Complet <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="max-w-7xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="aspect-[4/5] overflow-hidden rounded-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
            alt="Intérieur du restaurant"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div>
          <p className="font-accent text-2xl text-terracotta">Notre Histoire</p>
          <h2 className="font-heading text-4xl md:text-5xl mt-1">Un coin d'Europe au cœur de Lomé</h2>
          <p className="text-[var(--muted-foreground)] mt-5 text-lg leading-relaxed">
            Depuis son ouverture, Le Philipat accueille familles, couples et amis autour d'une
            cuisine généreuse et d'une ambiance chaleureuse. Notre four à bois napolitain, notre
            sélection de vins et nos cocktails maison font de chaque visite un moment d'exception.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            <Counter to={12} label="Années d'expérience" />
            <Counter to={850} label="Pizzas / mois" />
            <Counter to={24} label="Tables terrasse" />
            <Counter to={920} label="Avis 5 étoiles" />
          </div>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="bg-[var(--ivory-dark)] py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-10">
            <p className="font-accent text-2xl text-terracotta">Galerie</p>
            <h2 className="font-heading text-4xl md:text-5xl mt-1">Un avant-goût</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "photo-1414235077428-338989a2e8c0",
              "photo-1555396273-367ea4eb4db5",
              "photo-1559339352-11d035aa65de",
              "photo-1551024506-0bccd828d307",
              "photo-1571066811602-716837d681de",
              "photo-1559737558-2f5a35f4523b",
            ].map((p, i) => (
              <div
                key={p}
                className={`overflow-hidden rounded-xl group cursor-pointer ${
                  i === 0 ? "row-span-2 aspect-square md:aspect-[3/4]" : "aspect-square"
                }`}
              >
                <img
                  src={`https://images.unsplash.com/${p}?auto=format&fit=crop&w=700&q=80`}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/gallery" className="inline-flex items-center gap-2 border-2 border-olive text-olive px-7 py-3 rounded-full hover:bg-olive hover:text-white transition-colors">
              Voir la Galerie <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* RESERVATION BANNER */}
      <section className="bg-olive text-white py-20">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <h2 className="font-heading text-4xl md:text-5xl">Réservez votre table dès maintenant</h2>
          <p className="mt-3 opacity-80">Service de 12h à 15h et de 19h à 23h — Fermé le lundi</p>
          <div className="mt-8 grid md:grid-cols-5 gap-3 max-w-3xl mx-auto bg-white/10 backdrop-blur p-3 rounded-2xl">
            <input value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Votre nom" className="md:col-span-2 px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" />
            <input type="date" value={resDate} onChange={(e) => setResDate(e.target.value)} className="px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" />
            <input type="time" value={resTime} onChange={(e) => setResTime(e.target.value)} className="px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" />
            <input type="number" min={1} max={20} value={resGuests} onChange={(e) => setResGuests(Number(e.target.value))} className="px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" />
          </div>
          <button onClick={sendReservation} disabled={!resName || !resDate || !resTime} className="mt-5 inline-flex items-center gap-2 bg-terracotta hover:bg-[var(--terracotta-dark)] disabled:opacity-50 px-8 py-3.5 rounded-full font-medium transition-colors">
            <MessageCircle className="w-4 h-4" /> Envoyer via WhatsApp
          </button>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 overflow-hidden">
        <div className="text-center mb-12">
          <p className="font-accent text-2xl text-terracotta">Témoignages</p>
          <h2 className="font-heading text-4xl md:text-5xl mt-1">Ils ont aimé</h2>
        </div>
        <div className="relative">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 w-max"
          >
            {[...reviews, ...reviews].map((r, i) => (
              <div key={i} className="w-[340px] bg-white rounded-2xl p-6 shadow-sm shrink-0">
                <div className="flex gap-0.5 text-terracotta">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-[var(--muted-foreground)] italic">"{r.text}"</p>
                <p className="mt-4 font-medium">{r.name}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

// suppress unused
void formatFCFA;
void CATEGORIES;
