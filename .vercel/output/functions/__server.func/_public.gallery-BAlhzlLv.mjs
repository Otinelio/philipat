import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { L as Lightbox } from "./_libs/yet-another-react-lightbox.mjs";
import { G as GALLERY_IMAGES } from "./_ssr/menu-08r77R51.mjs";
import { Z as ZoomIn } from "./_libs/lucide-react.mjs";
import "./_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
const filters = ["Tout", "Restaurant", "Pizzeria", "Bar", "Terrasse", "Plats"];
function GalleryPage() {
  const [filter, setFilter] = reactExports.useState("Tout");
  const [open, setOpen] = reactExports.useState(false);
  const [idx, setIdx] = reactExports.useState(0);
  const visible = GALLERY_IMAGES.filter((g) => filter === "Tout" || g.category === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[40vh] min-h-[300px] flex items-center justify-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/55" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-6xl md:text-7xl", children: "Galerie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta mt-2", children: "L'univers Philipat en images" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mb-10", children: filters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(f), className: `px-5 py-2 rounded-full text-sm transition-colors ${filter === f ? "bg-terracotta text-white" : "bg-white hover:bg-[var(--ivory-dark)]"}`, children: f }, f)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4", children: visible.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setIdx(i);
        setOpen(true);
      }, className: "group relative block w-full overflow-hidden rounded-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img.src, alt: "", loading: "lazy", className: "w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-olive/0 group-hover:bg-olive/30 transition-colors grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" }) })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbox, { open, close: () => setOpen(false), index: idx, slides: visible.map((v) => ({
      src: v.src
    })) })
  ] });
}
export {
  GalleryPage as component
};
