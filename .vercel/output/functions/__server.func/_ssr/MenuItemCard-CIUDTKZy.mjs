import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as formatFCFA } from "./config-DHmd1Pho.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { P as Plus } from "../_libs/lucide-react.mjs";
function MenuItemCard({ item, onAdd, addLabel = "Ajouter" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      whileHover: { y: -4 },
      transition: { duration: 0.2 },
      className: "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.imageUrl, alt: item.name, loading: "lazy", className: "w-full h-full object-cover hover:scale-105 transition-transform duration-700" }),
          item.badges && item.badges.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3 flex flex-wrap gap-1.5", children: item.badges.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full font-medium ${b === "Signature du Chef" ? "bg-terracotta text-white" : b === "Populaire" ? "bg-olive text-white" : b === "Spécial du jour" ? "bg-[var(--wood)] text-white" : "bg-white/90 text-[var(--charcoal)]"}`,
              children: b
            },
            b
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-xl leading-tight", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-terracotta whitespace-nowrap", children: formatFCFA(item.price) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--muted-foreground)] mt-2 flex-1", children: item.description }),
          item.pairing && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-accent text-olive mt-2", children: [
            "Se marie avec : ",
            item.pairing
          ] }),
          onAdd && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => onAdd(item),
              className: "mt-4 inline-flex items-center justify-center gap-1.5 bg-olive text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[var(--olive-dark)] transition-colors self-start",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                " ",
                addLabel
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  MenuItemCard as M
};
