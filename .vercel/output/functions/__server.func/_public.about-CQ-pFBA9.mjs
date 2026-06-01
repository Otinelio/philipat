import { j as jsxRuntimeExports } from "./_libs/react.mjs";
import { m as motion } from "./_libs/framer-motion.mjs";
import { H as Heart, A as Award, p as Sparkles, q as Users } from "./_libs/lucide-react.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
const values = [{
  Icon: Heart,
  label: "Convivialité",
  text: "Recevoir comme à la maison, chaleureusement."
}, {
  Icon: Award,
  label: "Qualité",
  text: "Produits frais, ingrédients sélectionnés avec soin."
}, {
  Icon: Sparkles,
  label: "Authenticité",
  text: "Recettes traditionnelles, sans compromis."
}, {
  Icon: Users,
  label: "Partage",
  text: "La table comme lieu de rencontre et de plaisir."
}];
const timeline = [{
  year: "Les débuts",
  text: "Un rêve : importer la chaleur des terrasses européennes au cœur de Lomé."
}, {
  year: "L'ouverture",
  text: "Le Philipat ouvre ses portes face au Lycée Français, à Nyékonakpoè."
}, {
  year: "Le four à bois",
  text: "Installation de notre four napolitain — un tournant gastronomique."
}, {
  year: "Aujourd'hui",
  text: "Une référence pour familles, expatriés et amateurs de cuisine européenne."
}];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[60vh] min-h-[450px] flex items-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/55" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl px-5 lg:px-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-3xl text-terracotta", children: "Depuis nos débuts" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-6xl md:text-7xl mt-2", children: "Notre Histoire" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-4xl mx-auto px-5 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative pl-8 border-l-2 border-terracotta/30 space-y-12", children: timeline.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      x: -20
    }, whileInView: {
      opacity: 1,
      x: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.1
    }, className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-[2.4rem] top-1 w-5 h-5 rounded-full bg-terracotta border-4 border-[var(--ivory)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: t.year }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-2xl mt-1", children: t.text })
    ] }, i)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Nos valeurs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl", children: "Ce qui nous guide" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: values.map(({
        Icon,
        label,
        text
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[var(--ivory)] rounded-2xl p-7 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 mx-auto rounded-full bg-terracotta/10 grid place-items-center text-terracotta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-2xl mt-4", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--muted-foreground)] mt-2", children: text })
      ] }, label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-5 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Notre espace" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-4xl md:text-5xl", children: "Une atmosphère unique" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: ["photo-1559339352-11d035aa65de", "photo-1414235077428-338989a2e8c0", "photo-1555396273-367ea4eb4db5", "photo-1470337458703-46ad1756a187"].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `overflow-hidden rounded-xl ${i % 2 ? "aspect-[3/4] mt-6" : "aspect-square"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${p}?auto=format&fit=crop&w=800&q=80`, alt: "", className: "w-full h-full object-cover" }) }, p)) })
    ] })
  ] });
}
export {
  AboutPage as component
};
