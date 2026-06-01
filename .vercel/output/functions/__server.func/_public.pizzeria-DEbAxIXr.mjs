import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { M as MenuItemCard } from "./_ssr/MenuItemCard-CIUDTKZy.mjs";
import { u as useMenu } from "./_ssr/menuStore-Btb-r5Jc.mjs";
import { u as useCart } from "./_ssr/cartStore-D0g2p7ZQ.mjs";
import { m as motion } from "./_libs/framer-motion.mjs";
import { k as Flame } from "./_libs/lucide-react.mjs";
import "./_ssr/config-DHmd1Pho.mjs";
import "./_libs/zustand.mjs";
import "./_ssr/menu-08r77R51.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
const subCategories = ["Toutes", "Classiques", "Signature", "Végétariennes", "Calzones"];
function PizzeriaPage() {
  const items = useMenu((s) => s.items.filter((i) => i.category === "Pizzas"));
  const addToCart = useCart((s) => s.add);
  const [filter, setFilter] = reactExports.useState("Toutes");
  const filtered = items.filter((p) => {
    if (filter === "Toutes") return true;
    if (filter === "Signature") return p.badges?.includes("Signature du Chef");
    if (filter === "Végétariennes") return p.badges?.includes("Végétarien");
    if (filter === "Calzones") return /calzone/i.test(p.name);
    return !p.badges?.includes("Signature du Chef") && !/calzone/i.test(p.name);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[85vh] min-h-[600px] flex items-center text-white overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl px-5 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
          scale: [1, 1.15, 1]
        }, transition: {
          duration: 2,
          repeat: Infinity
        }, className: "inline-block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-14 h-14 text-terracotta" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-heading text-5xl md:text-7xl mt-4", children: [
          "La Vraie Pizzeria",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "au Feu de Bois"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-3xl text-terracotta mt-3", children: "Authentique · Artisanale" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg opacity-90 max-w-xl", children: "Pâte fraîche, cuisson traditionnelle au four à bois, saveurs authentiques. Une expérience napolitaine au cœur de Lomé." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=1000&q=80", alt: "Four à bois", className: "w-full h-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Notre Four" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-1", children: "Tradition napolitaine" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-5 leading-relaxed", children: "Notre four à bois atteint 450°C, permettant une cuisson rapide et croustillante qui préserve toutes les saveurs des ingrédients." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mt-8", children: [{
          n: "24h",
          l: "Pâte maison"
        }, {
          n: "90s",
          l: "Cuisson"
        }, {
          n: "100%",
          l: "Sélectionnés"
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center bg-[var(--ivory-dark)] rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-heading text-3xl text-olive", children: s.n }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-[var(--muted-foreground)] mt-1", children: s.l })
        ] }, s.l)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-3xl text-terracotta mt-8", children: "+200 pizzas cuites chaque semaine" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Notre carte" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl", children: "Nos pizzas" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mb-10", children: subCategories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(c), className: `px-5 py-2 rounded-full text-sm transition-colors ${filter === c ? "bg-terracotta text-white" : "bg-[var(--ivory)] hover:bg-[var(--ivory-dark)]"}`, children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: p, onAdd: addToCart, addLabel: "Commander" }, p.id)) })
    ] }) })
  ] });
}
export {
  PizzeriaPage as component
};
