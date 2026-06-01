import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { M as MenuItemCard } from "./_ssr/MenuItemCard-CIUDTKZy.mjs";
import { u as useMenu } from "./_ssr/menuStore-Btb-r5Jc.mjs";
import { u as useCart } from "./_ssr/cartStore-D0g2p7ZQ.mjs";
import { W as Wine, f as Clock } from "./_libs/lucide-react.mjs";
import "./_ssr/config-DHmd1Pho.mjs";
import "./_libs/framer-motion.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
import "./_libs/zustand.mjs";
import "./_ssr/menu-08r77R51.mjs";
const barCats = ["Cocktails", "Vins", "Bières", "Softs"];
function BarPage() {
  const items = useMenu((s) => s.items);
  const addToCart = useCart((s) => s.add);
  const [cat, setCat] = reactExports.useState("Cocktails");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[75vh] min-h-[520px] flex items-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl px-5 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wine, { className: "w-12 h-12 text-terracotta" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-5xl md:text-7xl mt-4", children: "Le Bar du Philipat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-3xl text-terracotta mt-3", children: "Cocktails Maison · Vins · Bières" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 inline-flex items-center gap-2 bg-terracotta px-4 py-1.5 rounded-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
          " Happy Hour 18h–20h"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Notre carte" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl", children: "À boire" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mb-10", children: barCats.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c), className: `px-5 py-2 rounded-full text-sm transition-colors ${cat === c ? "bg-olive text-white" : "bg-white hover:bg-[var(--ivory-dark)]"}`, children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: items.filter((i) => i.category === cat).map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: it, onAdd: addToCart, addLabel: "Commander" }, it.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[var(--charcoal)] text-[var(--ivory)] py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-3xl text-terracotta", children: "L'ambiance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl mt-2", children: "Lounge & convivialité" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl mx-auto opacity-80 italic", children: `"Pour clôturer un dîner réussi ou simplement profiter d'une soirée entre amis, le bar du Philipat est l'endroit idéal."` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3 mt-10", children: ["photo-1470337458703-46ad1756a187", "photo-1551024506-0bccd828d307", "photo-1587223962930-cb7f31384c19", "photo-1514362545857-3bc16c4c7d1b", "photo-1551538827-9c037cb4f32a", "photo-1560512823-829485b8bf24"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${p}?auto=format&fit=crop&w=600&q=80`, alt: "", className: "w-full h-full object-cover hover:scale-105 transition-transform duration-700" }) }, p)) })
    ] }) })
  ] });
}
export {
  BarPage as component
};
