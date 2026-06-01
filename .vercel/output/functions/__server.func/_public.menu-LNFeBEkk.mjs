import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { L as Link } from "./_libs/tanstack__react-router.mjs";
import { M as MenuItemCard } from "./_ssr/MenuItemCard-CIUDTKZy.mjs";
import { u as useMenu } from "./_ssr/menuStore-Btb-r5Jc.mjs";
import { u as useCart } from "./_ssr/cartStore-D0g2p7ZQ.mjs";
import { C as CATEGORIES } from "./_ssr/menu-08r77R51.mjs";
import { m as ChevronRight, f as Clock } from "./_libs/lucide-react.mjs";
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
import "./_ssr/config-DHmd1Pho.mjs";
import "./_libs/framer-motion.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
import "./_libs/zustand.mjs";
function MenuPage() {
  const items = useMenu((s) => s.items);
  const addToCart = useCart((s) => s.add);
  const [active, setActive] = reactExports.useState(CATEGORIES[0]);
  const todaySpecial = items.find((i) => i.badges?.includes("Spécial du jour")) ?? items.find((i) => i.badges?.includes("Signature du Chef"));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[55vh] min-h-[400px] flex items-center justify-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/55" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm opacity-80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-terracotta", children: "Accueil" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "inline w-3 h-3" }),
          " Menu"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-6xl md:text-7xl mt-2", children: "Notre Carte" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta mt-2", children: "Saveurs d'Europe" })
      ] })
    ] }),
    todaySpecial && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-terracotta text-white py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 flex items-center justify-center gap-3 flex-wrap text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-xl", children: "Spécial du jour :" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: todaySpecial.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-80", children: "— offre limitée jusqu'à la fin du service" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-20 z-30 bg-[var(--ivory)]/95 backdrop-blur border-b border-[var(--border)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-5 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 py-3 min-w-max", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActive(c), className: `px-5 py-2 rounded-full text-sm whitespace-nowrap transition-colors relative ${active === c ? "text-terracotta" : "hover:bg-[var(--ivory-dark)]"}`, children: [
      c,
      active === c && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-3 left-4 right-4 h-0.5 bg-terracotta" })
    ] }, c)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl mb-8", children: active }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: items.filter((i) => i.category === active && i.available).map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: it, onAdd: addToCart, addLabel: "Commander" }, it.id)) })
    ] })
  ] });
}
export {
  MenuPage as component
};
