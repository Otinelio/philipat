import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { Q as QRCodeSVG, a as QRCodeCanvas } from "../_libs/qrcode.react.mjs";
import { u as useSettings, P as PinLogin } from "./settingsStore-CH6jrk6N.mjs";
import { u as useMenu } from "./menuStore-Btb-r5Jc.mjs";
import { u as useOrders } from "./ordersStore-FkIXWjbF.mjs";
import { C as CATEGORIES } from "./menu-08r77R51.mjs";
import { f as formatFCFA } from "./config-DHmd1Pho.mjs";
import { L as LogOut, P as Plus, S as SquarePen, T as Trash2, D as Download, c as Printer, d as Save, X } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, B as BarChart, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, P as PieChart, b as Pie, C as Cell, L as Legend } from "../_libs/recharts.mjs";
import "./OliveBranch-BC3lDCqf.mjs";
import "../_libs/zustand.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/clsx.mjs";
import "../_libs/es-toolkit.mjs";
import "../_libs/reselect.mjs";
import "../_libs/react-is.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/reduxjs__toolkit.mjs";
import "../_libs/redux.mjs";
import "../_libs/immer.mjs";
import "../_libs/redux-thunk.mjs";
import "../_libs/react-redux.mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const TABS = ["Menu", "Commandes", "Analytiques", "QR Codes", "Paramètres"];
function AdminPage() {
  const expected = useSettings((s) => s.adminPin);
  const [authed, setAuthed] = reactExports.useState(false);
  const [tab, setTab] = reactExports.useState("Menu");
  if (!authed) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinLogin, { expectedPin: expected, title: "Administration", onSuccess: () => setAuthed(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--ivory)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between sticky top-0 z-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-2xl", children: "Administration · Le Philipat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAuthed(false), className: "p-2 hover:bg-black/5 rounded-full", "aria-label": "Déconnexion", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pt-4 flex flex-wrap gap-1 border-b border-[var(--border)] bg-white", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(t), className: `px-5 py-3 text-sm font-medium relative ${tab === t ? "text-terracotta" : "text-[var(--muted-foreground)] hover:text-[var(--charcoal)]"}`, children: [
      t,
      tab === t && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-2 right-2 h-0.5 bg-terracotta" })
    ] }, t)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "p-6", children: [
      tab === "Menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuTab, {}),
      tab === "Commandes" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersTab, {}),
      tab === "Analytiques" && /* @__PURE__ */ jsxRuntimeExports.jsx(AnalyticsTab, {}),
      tab === "QR Codes" && /* @__PURE__ */ jsxRuntimeExports.jsx(QRTab, {}),
      tab === "Paramètres" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsTab, {})
    ] })
  ] });
}
function MenuTab() {
  const {
    items,
    addItem,
    updateItem,
    deleteItem
  } = useMenu();
  const [editing, setEditing] = reactExports.useState(null);
  const [creating, setCreating] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-3xl", children: "Gestion du menu" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setCreating(true), className: "bg-olive text-white px-5 py-2.5 rounded-full text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
        " Nouvel article"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-[var(--ivory-dark)] text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Article" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Catégorie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Prix" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Dispo." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Spécial" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[var(--border)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.imageUrl, alt: "", className: "w-10 h-10 rounded-md object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: it.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[var(--muted-foreground)]", children: it.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: formatFCFA(it.price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: it.available, onChange: (e) => updateItem(it.id, {
          available: e.target.checked
        }), className: "w-4 h-4 accent-olive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: it.badges?.includes("Spécial du jour") ?? false, onChange: (e) => {
          const others = (it.badges ?? []).filter((b) => b !== "Spécial du jour");
          const next = e.target.checked ? [...others, "Spécial du jour"] : others;
          updateItem(it.id, {
            badges: next
          });
        }, className: "w-4 h-4 accent-terracotta" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(it), className: "p-2 hover:bg-black/5 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            if (confirm(`Supprimer "${it.name}" ?`)) deleteItem(it.id);
          }, className: "p-2 hover:bg-red-50 text-red-500 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
        ] })
      ] }, it.id)) })
    ] }) }),
    (editing || creating) && /* @__PURE__ */ jsxRuntimeExports.jsx(ItemModal, { item: editing, onClose: () => {
      setEditing(null);
      setCreating(false);
    }, onSave: (data) => {
      if (editing) updateItem(editing.id, data);
      else addItem({
        ...data,
        id: crypto.randomUUID()
      });
      setEditing(null);
      setCreating(false);
    } })
  ] });
}
function ItemModal({
  item,
  onClose,
  onSave
}) {
  const [name, setName] = reactExports.useState(item?.name ?? "");
  const [description, setDescription] = reactExports.useState(item?.description ?? "");
  const [price, setPrice] = reactExports.useState(item?.price ?? 0);
  const [category, setCategory] = reactExports.useState(item?.category ?? CATEGORIES[0]);
  const [imageUrl, setImageUrl] = reactExports.useState(item?.imageUrl ?? "");
  const [available, setAvailable] = reactExports.useState(item?.available ?? true);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/50 z-50 grid place-items-center p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl max-w-lg w-full p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-heading text-2xl", children: [
        item ? "Modifier" : "Nouvel",
        " article"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "p-2 hover:bg-black/5 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Nom", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: description, onChange: (e) => setDescription(e.target.value), placeholder: "Description", rows: 2, className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none resize-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: price, onChange: (e) => setPrice(Number(e.target.value)), placeholder: "Prix (FCFA)", className: "px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: category, onChange: (e) => setCategory(e.target.value), className: "px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: imageUrl, onChange: (e) => setImageUrl(e.target.value), placeholder: "URL image", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: available, onChange: (e) => setAvailable(e.target.checked), className: "w-4 h-4 accent-olive" }),
        " Disponible"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 border border-[var(--border)] py-2.5 rounded-full text-sm", children: "Annuler" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onSave({
        name,
        description,
        price,
        category,
        imageUrl,
        available
      }), disabled: !name || !price, className: "flex-1 bg-olive text-white py-2.5 rounded-full text-sm font-medium disabled:opacity-50 flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
        " Enregistrer"
      ] })
    ] })
  ] }) });
}
function OrdersTab() {
  const orders = useOrders((s) => s.orders);
  const [from, setFrom] = reactExports.useState("");
  const [to, setTo] = reactExports.useState("");
  const visible = orders.filter((o) => {
    const d = new Date(o.time);
    if (from && d < new Date(from)) return false;
    if (to && d > /* @__PURE__ */ new Date(`${to}T23:59:59`)) return false;
    return true;
  });
  const exportCsv = () => {
    const rows = [["ID", "Table", "Date", "Heure", "Statut", "Total", "Articles"]];
    visible.forEach((o) => {
      rows.push([o.id, o.table, new Date(o.time).toLocaleDateString("fr-FR"), new Date(o.time).toLocaleTimeString("fr-FR"), o.status, String(o.total), o.items.map((i) => `${i.item.name} x${i.quantity}`).join(" | ")]);
    });
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], {
      type: "text/csv"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `commandes-philipat-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-3xl", children: "Historique des commandes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--muted-foreground)] block", children: "Du" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: from, onChange: (e) => setFrom(e.target.value), className: "px-3 py-2 rounded-lg bg-white border border-[var(--border)] text-sm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--muted-foreground)] block", children: "Au" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: to, onChange: (e) => setTo(e.target.value), className: "px-3 py-2 rounded-lg bg-white border border-[var(--border)] text-sm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCsv, className: "bg-terracotta text-white px-4 py-2 rounded-full text-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
          " Export CSV"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-2xl overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[700px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-[var(--ivory-dark)] text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Articles" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Statut" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        visible.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[var(--border)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: new Date(o.time).toLocaleString("fr-FR") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-medium", children: [
            "Table ",
            o.table
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[var(--muted-foreground)] text-xs", children: o.items.map((i) => `${i.item.name} ×${i.quantity}`).join(", ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-terracotta font-semibold", children: formatFCFA(o.total) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: o.status })
        ] }, o.id)),
        visible.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "px-4 py-10 text-center text-[var(--muted-foreground)]", children: "Aucune commande" }) })
      ] })
    ] }) })
  ] });
}
function AnalyticsTab() {
  const orders = useOrders((s) => s.orders);
  const last7 = reactExports.useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      const dayOrders = orders.filter((o) => new Date(o.time) >= d && new Date(o.time) < next);
      days.push({
        day: d.toLocaleDateString("fr-FR", {
          weekday: "short",
          day: "numeric"
        }),
        count: dayOrders.length,
        revenue: dayOrders.reduce((s, o) => s + o.total, 0)
      });
    }
    return days;
  }, [orders]);
  const byCategory = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    orders.forEach((o) => o.items.forEach((i) => map.set(i.item.category, (map.get(i.item.category) ?? 0) + i.quantity)));
    return Array.from(map.entries()).map(([name, value]) => ({
      name,
      value
    }));
  }, [orders]);
  const top5 = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    orders.forEach((o) => o.items.forEach((i) => map.set(i.item.name, (map.get(i.item.name) ?? 0) + i.quantity)));
    return Array.from(map.entries()).map(([name, qty]) => ({
      name,
      qty
    })).sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [orders]);
  const byHour = reactExports.useMemo(() => {
    const buckets = Array.from({
      length: 24
    }, (_, h) => ({
      hour: `${h}h`,
      count: 0
    }));
    orders.forEach((o) => {
      buckets[new Date(o.time).getHours()].count++;
    });
    return buckets.slice(10, 24);
  }, [orders]);
  const monthRevenue = reactExports.useMemo(() => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(1);
    d.setHours(0, 0, 0, 0);
    return orders.filter((o) => new Date(o.time) >= d).reduce((s, o) => s + o.total, 0);
  }, [orders]);
  const colors = ["#4F6B4E", "#B76E4C", "#6A4A3C", "#2E2E2E", "#a0c49d", "#e8b84a", "#8b6f5e"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase text-[var(--muted-foreground)] tracking-wider", children: "Commandes totales" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-4xl text-olive mt-1", children: orders.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase text-[var(--muted-foreground)] tracking-wider", children: "Revenus ce mois" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-3xl text-terracotta mt-1", children: formatFCFA(monthRevenue) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase text-[var(--muted-foreground)] tracking-wider", children: "Panier moyen" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-heading text-3xl mt-1", children: formatFCFA(orders.length ? Math.round(orders.reduce((s, o) => s + o.total, 0) / orders.length) : 0) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-xl mb-4", children: "Commandes 7 derniers jours" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: last7, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", stroke: "#666", fontSize: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { stroke: "#666", fontSize: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "count", fill: "#4F6B4E", radius: [8, 8, 0, 0] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-xl mb-4", children: "Répartition par catégorie" }),
        byCategory.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: byCategory, dataKey: "value", nameKey: "name", outerRadius: 90, label: true, children: byCategory.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: colors[i % colors.length] }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, {})
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--muted-foreground)] py-10 text-center", children: "Aucune donnée" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-xl mb-4", children: "Top 5 des plats" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          top5.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-7 rounded-full bg-terracotta text-white grid place-items-center text-xs font-bold", children: i + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-olive", children: [
              "×",
              t.qty
            ] })
          ] }, t.name)),
          top5.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--muted-foreground)] py-5 text-center", children: "Aucune donnée" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-xl mb-4", children: "Heures de pointe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: byHour, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "hour", stroke: "#666", fontSize: 11 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { stroke: "#666", fontSize: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "count", fill: "#B76E4C", radius: [8, 8, 0, 0] })
        ] }) })
      ] })
    ] })
  ] });
}
function QRTab() {
  const [n, setN] = reactExports.useState(10);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const printRef = reactExports.useRef(null);
  const downloadOne = (table) => {
    const canvas = document.getElementById(`qr-canvas-${table}`);
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `philipat-table-${table}.png`;
    a.click();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-3 mb-5 no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-3xl", children: "QR Codes des tables" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--muted-foreground)]", children: "Chaque QR pointe vers /table/[N]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--muted-foreground)] block", children: "Nombre de tables" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 100, value: n, onChange: (e) => setN(Math.min(100, Math.max(1, Number(e.target.value)))), className: "w-24 px-3 py-2 rounded-lg bg-white border border-[var(--border)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => window.print(), className: "bg-olive text-white px-5 py-2.5 rounded-full text-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "w-4 h-4" }),
          " Imprimer tout"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: printRef, className: "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: Array.from({
      length: n
    }, (_, i) => i + 1).map((t) => {
      const url = `${origin}/table/${t}`;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 text-center print-page-break", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta", children: "Le Philipat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-heading text-3xl", children: [
          "Table ",
          t
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid place-items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: url, size: 180, bgColor: "#ffffff", fgColor: "#2E2E2E", level: "M" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeCanvas, { id: `qr-canvas-${t}`, value: url, size: 400, className: "hidden" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[var(--muted-foreground)] mt-3 break-all", children: url }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => downloadOne(t), className: "mt-3 text-xs text-olive hover:underline flex items-center justify-center gap-1 mx-auto no-print", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
          " Télécharger PNG"
        ] })
      ] }, t);
    }) })
  ] });
}
function SettingsTab() {
  const settings = useSettings();
  const [receptionPin, setReceptionPin] = reactExports.useState(settings.receptionPin);
  const [adminPin, setAdminPin] = reactExports.useState(settings.adminPin);
  const [info, setInfo] = reactExports.useState(settings.info);
  const save = () => {
    settings.setReceptionPin(receptionPin);
    settings.setAdminPin(adminPin);
    settings.setInfo(info);
    alert("Paramètres enregistrés");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-2xl mb-4", children: "Codes d'accès" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--muted-foreground)] block mb-1", children: "Code Réception (4 chiffres)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: receptionPin, onChange: (e) => setReceptionPin(e.target.value.replace(/\D/g, "").slice(0, 4)), className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--muted-foreground)] block mb-1", children: "Code Admin (4 chiffres)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: adminPin, onChange: (e) => setAdminPin(e.target.value.replace(/\D/g, "").slice(0, 4)), className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-2xl mb-4", children: "Informations du restaurant" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.name, onChange: (e) => setInfo({
          ...info,
          name: e.target.value
        }), placeholder: "Nom", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.address, onChange: (e) => setInfo({
          ...info,
          address: e.target.value
        }), placeholder: "Adresse", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.phone, onChange: (e) => setInfo({
          ...info,
          phone: e.target.value
        }), placeholder: "Téléphone", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.whatsapp, onChange: (e) => setInfo({
          ...info,
          whatsapp: e.target.value
        }), placeholder: "WhatsApp (sans +)", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.hours.lunch, onChange: (e) => setInfo({
            ...info,
            hours: {
              ...info.hours,
              lunch: e.target.value
            }
          }), placeholder: "Déjeuner", className: "px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.hours.dinner, onChange: (e) => setInfo({
            ...info,
            hours: {
              ...info.hours,
              dinner: e.target.value
            }
          }), placeholder: "Dîner", className: "px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.social.instagram, onChange: (e) => setInfo({
          ...info,
          social: {
            ...info.social,
            instagram: e.target.value
          }
        }), placeholder: "Lien Instagram", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: info.social.facebook, onChange: (e) => setInfo({
          ...info,
          social: {
            ...info.social,
            facebook: e.target.value
          }
        }), placeholder: "Lien Facebook", className: "w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: save, className: "bg-olive text-white px-7 py-3 rounded-full text-sm font-medium flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
      " Enregistrer les modifications"
    ] })
  ] });
}
export {
  AdminPage as component
};
