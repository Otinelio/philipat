import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useMenu } from "./menuStore-Btb-r5Jc.mjs";
import { u as useOrders } from "./ordersStore-FkIXWjbF.mjs";
import { C as CATEGORIES } from "./menu-08r77R51.mjs";
import { f as formatFCFA } from "./config-DHmd1Pho.mjs";
import { O as OliveBranch } from "./OliveBranch-BC3lDCqf.mjs";
import { R as Route$7 } from "./router-Bmfi6JZM.mjs";
import { P as Plus, e as ShoppingCart, X, i as Minus, T as Trash2, C as CircleCheck } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import "../_libs/zustand.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const statusLabel = {
  Pending: {
    label: "En attente",
    color: "bg-orange-500"
  },
  Confirmed: {
    label: "Confirmée",
    color: "bg-blue-500"
  },
  Ready: {
    label: "Prête",
    color: "bg-green-500"
  },
  Served: {
    label: "Servie",
    color: "bg-gray-400"
  }
};
function TablePage() {
  const {
    tableNumber
  } = Route$7.useParams();
  const items = useMenu((s) => s.items);
  const addOrder = useOrders((s) => s.addOrder);
  const orders = useOrders((s) => s.orders);
  const [cart, setCart] = reactExports.useState([]);
  const [cat, setCat] = reactExports.useState(CATEGORIES[0]);
  const [showCart, setShowCart] = reactExports.useState(false);
  const [note, setNote] = reactExports.useState("");
  const [sentOrderId, setSentOrderId] = reactExports.useState(null);
  const sessionId = reactExports.useMemo(() => {
    const key = `philipat_session_${tableNumber}`;
    let s = typeof window !== "undefined" ? localStorage.getItem(key) : null;
    if (!s) {
      s = crypto.randomUUID();
      if (typeof window !== "undefined") localStorage.setItem(key, s);
    }
    return s;
  }, [tableNumber]);
  const add = (id) => {
    const it = items.find((i) => i.id === id);
    if (!it) return;
    setCart((c) => {
      const ex = c.find((x) => x.item.id === id);
      if (ex) return c.map((x) => x.item.id === id ? {
        ...x,
        quantity: x.quantity + 1
      } : x);
      return [...c, {
        item: it,
        quantity: 1
      }];
    });
  };
  const setQty = (id, q) => setCart((c) => q <= 0 ? c.filter((x) => x.item.id !== id) : c.map((x) => x.item.id === id ? {
    ...x,
    quantity: q
  } : x));
  const remove = (id) => setCart((c) => c.filter((x) => x.item.id !== id));
  const total = cart.reduce((s, x) => s + x.item.price * x.quantity, 0);
  const count = cart.reduce((s, x) => s + x.quantity, 0);
  const sentOrder = sentOrderId ? orders.find((o) => o.id === sentOrderId) : null;
  const sendOrder = () => {
    const order = {
      id: crypto.randomUUID(),
      table: tableNumber,
      sessionId,
      items: cart,
      total,
      time: (/* @__PURE__ */ new Date()).toISOString(),
      status: "Pending",
      note: note || void 0
    };
    addOrder(order);
    setSentOrderId(order.id);
    setCart([]);
    setNote("");
    setShowCart(false);
  };
  const [, setTick] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 5e3);
    return () => clearInterval(id);
  }, []);
  if (sentOrder) {
    const st = statusLabel[sentOrder.status];
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[var(--ivory)] grid place-items-center px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(OliveBranch, { className: "w-14 h-14 text-terracotta mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-5xl mt-4", children: "Merci !" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-3", children: "Votre commande a été envoyée à la réception. Elle sera confirmée dans quelques instants." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 mt-8 text-left shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-heading text-xl", children: [
            "Table ",
            tableNumber
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 text-sm font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2.5 h-2.5 rounded-full ${st.color} animate-pulse` }),
            st.label
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-1 text-sm", children: sentOrder.items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            i.item.name,
            " ×",
            i.quantity
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatFCFA(i.item.price * i.quantity) })
        ] }, i.item.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold mt-3 pt-3 border-t border-[var(--border)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-terracotta", children: formatFCFA(sentOrder.total) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSentOrderId(null), className: "mt-6 bg-olive text-white px-6 py-3 rounded-full text-sm", children: "Commander à nouveau" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--ivory)] pb-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-olive text-white px-5 py-6 text-center sticky top-0 z-30 shadow-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(OliveBranch, { className: "w-7 h-7 text-terracotta mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-3xl mt-1", children: "Le Philipat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-accent text-xl text-terracotta", children: [
        "Table ",
        tableNumber
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-[124px] z-20 bg-[var(--ivory)] border-b border-[var(--border)] overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 px-3 py-2 min-w-max", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c), className: `px-4 py-2 rounded-full text-sm whitespace-nowrap ${cat === c ? "bg-olive text-white" : "hover:bg-[var(--ivory-dark)]"}`, children: c }, c)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "px-4 py-5 space-y-3 max-w-2xl mx-auto", children: items.filter((i) => i.category === cat && i.available).map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "bg-white rounded-2xl p-3 flex gap-3 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.imageUrl, alt: "", className: "w-20 h-20 rounded-xl object-cover shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-lg leading-tight", children: it.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--muted-foreground)] line-clamp-2", children: it.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-terracotta", children: formatFCFA(it.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => add(it.id), className: "bg-olive text-white px-4 py-1.5 rounded-full text-sm flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
            " Ajouter"
          ] })
        ] })
      ] })
    ] }, it.id)) }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { initial: {
      y: 100
    }, animate: {
      y: 0
    }, onClick: () => setShowCart(true), className: "fixed bottom-5 inset-x-5 max-w-2xl mx-auto bg-terracotta text-white py-4 rounded-2xl shadow-xl flex items-center justify-between px-5 z-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
        " ",
        count,
        " ",
        count > 1 ? "articles" : "article"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-xl", children: formatFCFA(total) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showCart && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, exit: {
        opacity: 0
      }, onClick: () => setShowCart(false), className: "fixed inset-0 bg-black/50 z-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        y: "100%"
      }, animate: {
        y: 0
      }, exit: {
        y: "100%"
      }, transition: {
        type: "tween",
        duration: 0.3
      }, className: "fixed inset-x-0 bottom-0 bg-[var(--ivory)] z-50 rounded-t-3xl max-h-[88vh] flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 flex items-center justify-between border-b border-[var(--border)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-2xl", children: "Votre commande" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowCart(false), className: "p-2 hover:bg-black/5 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-5 py-4 space-y-3", children: [
          cart.map((ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-3 flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ci.item.imageUrl, alt: "", className: "w-14 h-14 rounded-lg object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium leading-tight", children: ci.item.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-terracotta", children: formatFCFA(ci.item.price) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(ci.item.id, ci.quantity - 1), className: "w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-sm", children: ci.quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(ci.item.id, ci.quantity + 1), className: "w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(ci.item.id), className: "ml-auto p-1.5 text-red-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
              ] })
            ] })
          ] }, ci.item.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: note, onChange: (e) => setNote(e.target.value), rows: 2, placeholder: "Demande spéciale (allergies, cuisson...)", className: "w-full px-4 py-2.5 rounded-lg bg-white outline-none focus:ring-2 focus:ring-olive resize-none text-sm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[var(--border)] p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-xl", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-2xl text-terracotta font-semibold", children: formatFCFA(total) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendOrder, className: "w-full bg-olive text-white py-4 rounded-full font-medium flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
            " Envoyer la commande"
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  TablePage as component
};
