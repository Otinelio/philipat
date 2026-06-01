import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useSettings, P as PinLogin } from "./settingsStore-CH6jrk6N.mjs";
import { u as useOrders } from "./ordersStore-FkIXWjbF.mjs";
import { f as formatFCFA } from "./config-DHmd1Pho.mjs";
import { L as LogOut, C as CircleCheck, a as ChefHat, b as Coffee } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "./OliveBranch-BC3lDCqf.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const STATUS = {
  Pending: {
    label: "En attente",
    color: "bg-orange-500",
    bg: "bg-orange-50 border-orange-200"
  },
  Confirmed: {
    label: "Confirmée",
    color: "bg-blue-500",
    bg: "bg-blue-50 border-blue-200"
  },
  Ready: {
    label: "Prête",
    color: "bg-green-500",
    bg: "bg-green-50 border-green-200"
  },
  Served: {
    label: "Servie",
    color: "bg-gray-400",
    bg: "bg-gray-50 border-gray-200"
  }
};
function playBell() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.type = "sine";
    o.frequency.setValueAtTime(880, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);
    g.gain.setValueAtTime(0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.6);
    o.start();
    o.stop(ctx.currentTime + 0.6);
  } catch {
  }
}
function ReceptionPage() {
  const expected = useSettings((s) => s.receptionPin);
  const [authed, setAuthed] = reactExports.useState(false);
  const orders = useOrders((s) => s.orders);
  const updateStatus = useOrders((s) => s.updateStatus);
  const [filter, setFilter] = reactExports.useState("all");
  const [tableFilter, setTableFilter] = reactExports.useState("");
  const seenIds = reactExports.useRef(/* @__PURE__ */ new Set());
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  reactExports.useEffect(() => {
    const id = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(id);
  }, []);
  reactExports.useEffect(() => {
    if (!authed) return;
    if (seenIds.current.size === 0) {
      orders.forEach((o) => seenIds.current.add(o.id));
      return;
    }
    const newOnes = orders.filter((o) => !seenIds.current.has(o.id) && o.status === "Pending");
    if (newOnes.length > 0) {
      playBell();
      newOnes.forEach((o) => seenIds.current.add(o.id));
    }
  }, [orders, authed]);
  const pending = orders.filter((o) => o.status === "Pending").length;
  reactExports.useEffect(() => {
    if (!authed) return;
    document.title = pending > 0 ? `(${pending}) Commandes — Réception Le Philipat` : "Réception — Le Philipat";
  }, [pending, authed]);
  const today = reactExports.useMemo(() => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0);
    return orders.filter((o) => new Date(o.time) >= d);
  }, [orders]);
  const todayRevenue = today.filter((o) => o.status === "Served").reduce((s, o) => s + o.total, 0);
  const topDish = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    today.forEach((o) => o.items.forEach((i) => map.set(i.item.name, (map.get(i.item.name) ?? 0) + i.quantity)));
    let best = null;
    map.forEach((qty, name) => {
      if (!best || qty > best.qty) best = {
        name,
        qty
      };
    });
    return best;
  }, [today]);
  const visible = orders.filter((o) => filter === "all" || o.status === filter).filter((o) => !tableFilter || o.table.includes(tableFilter)).sort((a, b) => +new Date(b.time) - +new Date(a.time));
  if (!authed) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinLogin, { expectedPin: expected, title: "Réception", onSuccess: () => setAuthed(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--ivory)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between sticky top-0 z-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-2xl", children: "Réception · Le Philipat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)]", children: now.toLocaleString("fr-FR") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        pending > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-orange-500 animate-pulse" }),
          pending,
          " nouvelle",
          pending > 1 ? "s" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAuthed(false), className: "p-2 hover:bg-black/5 rounded-full", "aria-label": "Déconnexion", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-5 h-5" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-3 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-[var(--muted-foreground)]", children: "Commandes du jour" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-4xl text-olive mt-1", children: today.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-[var(--muted-foreground)]", children: "Chiffre d'affaires" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-4xl text-terracotta mt-1", children: formatFCFA(todayRevenue) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-[var(--muted-foreground)]", children: "Plat le plus commandé" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-xl mt-1 truncate", children: topDish ? `${topDish.name} (×${topDish.qty})` : "—" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 flex flex-wrap items-center gap-2", children: [
      ["all", "Pending", "Confirmed", "Ready", "Served"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(f), className: `px-4 py-1.5 rounded-full text-sm ${filter === f ? "bg-olive text-white" : "bg-white hover:bg-[var(--ivory-dark)]"}`, children: f === "all" ? "Toutes" : STATUS[f].label }, f)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: tableFilter, onChange: (e) => setTableFilter(e.target.value), placeholder: "N° table", className: "ml-auto px-3 py-1.5 rounded-full bg-white text-sm w-32 outline-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
      visible.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "col-span-full text-center text-[var(--muted-foreground)] py-20", children: "Aucune commande" }),
      visible.map((o) => {
        const st = STATUS[o.status];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, className: `rounded-2xl border-2 p-5 ${st.bg}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)]", children: "Table" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-4xl", children: o.table })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)]", children: new Date(o.time).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit"
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1.5 mt-1 text-xs font-medium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${st.color}` }),
                " ",
                st.label
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 space-y-1 text-sm border-t border-black/10 pt-3", children: o.items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              i.item.name,
              " ×",
              i.quantity
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[var(--muted-foreground)]", children: formatFCFA(i.item.price * i.quantity) })
          ] }, i.item.id)) }),
          o.note && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs italic mt-2 px-3 py-2 bg-white/60 rounded-lg", children: [
            "Note : ",
            o.note
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-3 pt-3 border-t border-black/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-terracotta", children: formatFCFA(o.total) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4", children: [
            o.status === "Pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => updateStatus(o.id, "Confirmed"), className: "flex-1 bg-blue-500 text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-blue-600", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
              " Confirmer"
            ] }),
            o.status === "Confirmed" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => updateStatus(o.id, "Ready"), className: "flex-1 bg-green-600 text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-green-700", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChefHat, { className: "w-4 h-4" }),
              " Prête"
            ] }),
            o.status === "Ready" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => updateStatus(o.id, "Served"), className: "flex-1 bg-gray-500 text-white py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-gray-600", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Coffee, { className: "w-4 h-4" }),
              " Servie"
            ] }),
            o.status === "Served" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-center text-sm text-[var(--muted-foreground)] py-2", children: "Archivée" })
          ] })
        ] }, o.id);
      })
    ] })
  ] });
}
export {
  ReceptionPage as component
};
