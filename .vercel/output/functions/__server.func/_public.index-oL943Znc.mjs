import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { L as Link } from "./_libs/tanstack__react-router.mjs";
import { O as OliveBranch } from "./_ssr/OliveBranch-BC3lDCqf.mjs";
import { M as MenuItemCard } from "./_ssr/MenuItemCard-CIUDTKZy.mjs";
import { u as useMenu } from "./_ssr/menuStore-Btb-r5Jc.mjs";
import { u as useCart } from "./_ssr/cartStore-D0g2p7ZQ.mjs";
import { R as RESTAURANT, w as waLink } from "./_ssr/config-DHmd1Pho.mjs";
import { m as motion, u as useInView } from "./_libs/framer-motion.mjs";
import { k as Flame, U as UtensilsCrossed, W as Wine, l as Trees, m as ChevronRight, j as MessageCircle, n as Star } from "./_libs/lucide-react.mjs";
import "./_libs/tanstack__router-core.mjs";
import "./_libs/tanstack__history.mjs";
import "./_libs/cookie-es.mjs";
import "./_libs/seroval.mjs";
import "./_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "./_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "./_libs/isbot.mjs";
import "./_libs/zustand.mjs";
import "./_ssr/menu-08r77R51.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
function useTypewriter(text, speed = 80) {
  const [out, setOut] = reactExports.useState("");
  reactExports.useEffect(() => {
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
function Counter({
  to,
  label
}) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-100px"
  });
  const [n, setN] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!inView) return;
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-heading text-5xl md:text-6xl text-olive font-semibold", children: n }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm uppercase tracking-wider text-[var(--muted-foreground)] mt-1", children: label })
  ] });
}
const reviews = [{
  name: "Aïcha K.",
  text: "Une expérience inoubliable. Pizzas extraordinaires, ambiance chaleureuse.",
  rating: 5
}, {
  name: "Marc D.",
  text: "Le meilleur restaurant français de Lomé. Service impeccable et terrasse magnifique.",
  rating: 5
}, {
  name: "Fatou A.",
  text: "Les cocktails maison sont une merveille. Je recommande le Philipat Sunset.",
  rating: 5
}, {
  name: "Pierre L.",
  text: "La côte de bœuf est divine. Un vrai moment de gastronomie au cœur de Lomé.",
  rating: 5
}];
function Home() {
  const items = useMenu((s) => s.items);
  const addToCart = useCart((s) => s.add);
  const [activeCat, setActiveCat] = reactExports.useState("Entrées");
  const title = useTypewriter("Bienvenue au Philipat", 70);
  const [resName, setResName] = reactExports.useState("");
  const [resDate, setResDate] = reactExports.useState("");
  const [resTime, setResTime] = reactExports.useState("");
  const [resGuests, setResGuests] = reactExports.useState(2);
  const sendReservation = () => {
    const msg = [`RESERVATION — ${RESTAURANT.name}`, "--------------------------------", `Nom: ${resName}`, `Date: ${resDate}`, `Heure: ${resTime}`, `Couverts: ${resGuests}`, "--------------------------------"].join("\n");
    window.open(waLink(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80", alt: "Terrasse du Philipat", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center text-white px-5 max-w-4xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-green-400 animate-pulse" }),
          "Ouvert maintenant"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-heading text-5xl sm:text-7xl md:text-8xl mt-6 text-balance", children: [
          title,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-1 h-12 md:h-20 bg-terracotta ml-2 animate-pulse" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 1.6,
          duration: 0.8
        }, className: "mt-5 text-lg md:text-xl opacity-90 max-w-2xl mx-auto", children: "Restaurant · Bar · Pizzeria au Feu de Bois — Lomé, Togo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          delay: 2,
          duration: 0.8
        }, className: "font-accent text-2xl md:text-3xl text-terracotta mt-2", children: "European Garden Dining" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 2.3,
          duration: 0.6
        }, className: "mt-10 flex flex-wrap justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "bg-olive hover:bg-[var(--olive-dark)] px-8 py-3.5 rounded-full font-medium transition-colors", children: "Voir le Menu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "border-2 border-terracotta text-terracotta hover:bg-terracotta hover:text-white px-8 py-3.5 rounded-full font-medium transition-colors", children: "Réserver une Table" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
        y: [0, -10, 0]
      }, transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }, className: "absolute bottom-8 left-8 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OliveBranch, { className: "w-24 h-24 text-terracotta/70" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative -mt-12 z-20 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto bg-[var(--ivory)] rounded-2xl shadow-xl px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4", children: [{
      Icon: Flame,
      label: "Pizzeria au Feu de Bois"
    }, {
      Icon: UtensilsCrossed,
      label: "Cuisine Française & Italienne"
    }, {
      Icon: Wine,
      label: "Bar & Cocktails Maison"
    }, {
      Icon: Trees,
      label: "Terrasse Conviviale"
    }].map(({
      Icon,
      label
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-terracotta/10 grid place-items-center text-terracotta shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: label })
    ] }, label)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Nos Spécialités" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-1", children: "Une cuisine, trois univers" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-7", children: [{
        title: "La Pizzeria",
        desc: "Nos pizzas cuites au feu de bois, parmi les meilleures de Lomé.",
        img: "photo-1604068549290-dea0e4a305ca",
        to: "/pizzeria"
      }, {
        title: "Les Plats du Chef",
        desc: "Langouste, poissons frais, viandes grillées, pâtes maison.",
        img: "photo-1559737558-2f5a35f4523b",
        to: "/menu"
      }, {
        title: "Le Bar",
        desc: "Cocktails maison, vins sélectionnés, ambiance lounge.",
        img: "photo-1551024506-0bccd828d307",
        to: "/bar"
      }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 40
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.12,
        duration: 0.6
      }, className: `group relative ${i === 1 ? "md:mt-12" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/5] overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${s.img}?auto=format&fit=crop&w=800&q=80`, alt: s.title, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-3xl", children: s.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-2", children: s.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: s.to, className: "inline-flex items-center gap-1 mt-3 text-terracotta font-medium hover:gap-2 transition-all", children: [
            "Découvrir ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          ] })
        ] })
      ] }, s.title)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Notre Carte" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-1", children: "Un aperçu du menu" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mb-10", children: ["Entrées", "Plats Principaux", "Pizzas", "Desserts", "Cocktails"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActiveCat(c), className: `px-5 py-2 rounded-full text-sm transition-colors ${activeCat === c ? "bg-olive text-white" : "bg-[var(--ivory)] hover:bg-[var(--ivory-dark)]"}`, children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: items.filter((i) => i.category === activeCat).slice(0, 4).map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: it, onAdd: addToCart }, it.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/menu", className: "inline-flex items-center gap-2 bg-terracotta text-white px-7 py-3 rounded-full hover:bg-[var(--terracotta-dark)] transition-colors", children: [
        "Voir le Menu Complet ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        x: -40
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, className: "aspect-[4/5] overflow-hidden rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80", alt: "Intérieur du restaurant", className: "w-full h-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Notre Histoire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-1", children: "Un coin d'Europe au cœur de Lomé" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-5 text-lg leading-relaxed", children: "Depuis son ouverture, Le Philipat accueille familles, couples et amis autour d'une cuisine généreuse et d'une ambiance chaleureuse. Notre four à bois napolitain, notre sélection de vins et nos cocktails maison font de chaque visite un moment d'exception." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6 mt-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 12, label: "Années d'expérience" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 850, label: "Pizzas / mois" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 24, label: "Tables terrasse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: 920, label: "Avis 5 étoiles" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[var(--ivory-dark)] py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Galerie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-1", children: "Un avant-goût" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3", children: ["photo-1414235077428-338989a2e8c0", "photo-1555396273-367ea4eb4db5", "photo-1559339352-11d035aa65de", "photo-1551024506-0bccd828d307", "photo-1571066811602-716837d681de", "photo-1559737558-2f5a35f4523b"].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `overflow-hidden rounded-xl group cursor-pointer ${i === 0 ? "row-span-2 aspect-square md:aspect-[3/4]" : "aspect-square"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${p}?auto=format&fit=crop&w=700&q=80`, alt: "", className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" }) }, p)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/gallery", className: "inline-flex items-center gap-2 border-2 border-olive text-olive px-7 py-3 rounded-full hover:bg-olive hover:text-white transition-colors", children: [
        "Voir la Galerie ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-olive text-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl", children: "Réservez votre table dès maintenant" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 opacity-80", children: "Service de 12h à 15h et de 19h à 23h — Fermé le lundi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid md:grid-cols-5 gap-3 max-w-3xl mx-auto bg-white/10 backdrop-blur p-3 rounded-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: resName, onChange: (e) => setResName(e.target.value), placeholder: "Votre nom", className: "md:col-span-2 px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: resDate, onChange: (e) => setResDate(e.target.value), className: "px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", value: resTime, onChange: (e) => setResTime(e.target.value), className: "px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 20, value: resGuests, onChange: (e) => setResGuests(Number(e.target.value)), className: "px-4 py-3 rounded-xl bg-white text-[var(--charcoal)] outline-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendReservation, disabled: !resName || !resDate || !resTime, className: "mt-5 inline-flex items-center gap-2 bg-terracotta hover:bg-[var(--terracotta-dark)] disabled:opacity-50 px-8 py-3.5 rounded-full font-medium transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
        " Envoyer via WhatsApp"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Témoignages" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-1", children: "Ils ont aimé" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
        x: ["0%", "-50%"]
      }, transition: {
        duration: 30,
        repeat: Infinity,
        ease: "linear"
      }, className: "flex gap-6 w-max", children: [...reviews, ...reviews].map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[340px] bg-white rounded-2xl p-6 shadow-sm shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 text-terracotta", children: Array.from({
          length: r.rating
        }).map((_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 fill-current" }, j)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-[var(--muted-foreground)] italic", children: [
          '"',
          r.text,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-medium", children: r.name })
      ] }, i)) }) })
    ] })
  ] });
}
export {
  Home as component
};
