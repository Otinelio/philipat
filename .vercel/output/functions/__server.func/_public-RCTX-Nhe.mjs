import { j as jsxRuntimeExports, r as reactExports } from "./_libs/react.mjs";
import { O as Outlet, u as useRouterState, L as Link } from "./_libs/tanstack__react-router.mjs";
import { O as OliveBranch } from "./_ssr/OliveBranch-BC3lDCqf.mjs";
import { u as useCart } from "./_ssr/cartStore-D0g2p7ZQ.mjs";
import { R as RESTAURANT, f as formatFCFA, w as waLink } from "./_ssr/config-DHmd1Pho.mjs";
import { m as motion, A as AnimatePresence } from "./_libs/framer-motion.mjs";
import { e as ShoppingCart, X, M as Menu, f as Clock, g as MapPin, h as Phone, I as Instagram, F as Facebook, i as Minus, P as Plus, T as Trash2, j as MessageCircle } from "./_libs/lucide-react.mjs";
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
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/pizzeria", label: "Pizzeria" },
  { to: "/bar", label: "Bar" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const cartCount = useCart((s) => s.count());
  const toggleCart = useCart((s) => s.toggle);
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${transparent ? "bg-transparent text-white" : "bg-[var(--ivory)]/95 backdrop-blur text-[var(--charcoal)] shadow-sm"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(OliveBranch, { className: "w-8 h-8 text-terracotta transition-transform group-hover:rotate-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-2xl tracking-wide", children: "Le Philipat" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-7", children: links.map((l) => {
            const active = pathname === l.to;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: l.to,
                className: `relative text-sm font-medium tracking-wide transition-colors hover:opacity-80 ${active ? "text-terracotta" : ""}`,
                children: [
                  l.label,
                  active && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      layoutId: "nav-underline",
                      className: "absolute -bottom-1.5 left-0 right-0 h-0.5 bg-terracotta"
                    }
                  )
                ]
              },
              l.to
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => toggleCart(),
                "aria-label": "Panier",
                className: "relative p-2 rounded-full hover:bg-black/5 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
                  cartCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-0.5 -right-0.5 bg-terracotta text-white text-[10px] font-bold rounded-full w-5 h-5 grid place-items-center", children: cartCount })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/reserve",
                className: "hidden md:inline-flex items-center justify-center bg-olive text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[var(--olive-dark)] transition-colors",
                children: "Réserver une Table"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setOpen((v) => !v),
                className: "lg:hidden p-2 rounded-full hover:bg-black/5",
                "aria-label": "Menu",
                children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            className: "lg:hidden bg-[var(--ivory)] text-[var(--charcoal)] border-t border-[var(--border)] overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "px-5 py-4 flex flex-col gap-1", children: [
              links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: l.to,
                  className: `px-3 py-3 rounded-md text-base font-medium ${pathname === l.to ? "bg-[var(--ivory-dark)] text-terracotta" : "hover:bg-[var(--ivory-dark)]"}`,
                  children: l.label
                },
                l.to
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/reserve",
                  className: "mt-2 bg-olive text-white text-center py-3 rounded-full font-medium",
                  children: "Réserver une Table"
                }
              )
            ] })
          }
        ) })
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[var(--charcoal)] text-[var(--ivory)] mt-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8 py-16 grid md:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(OliveBranch, { className: "w-8 h-8 text-terracotta" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-2xl", children: "Le Philipat" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-xl text-terracotta", children: "European Garden Dining" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-3 opacity-70", children: "Restaurant Gastronomique · Bar · Pizzeria au feu de bois" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-heading text-lg mb-4 text-terracotta", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-terracotta transition-colors", children: "Accueil" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "hover:text-terracotta transition-colors", children: "Menu" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/pizzeria", className: "hover:text-terracotta transition-colors", children: "Pizzeria" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/bar", className: "hover:text-terracotta transition-colors", children: "Bar" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", className: "hover:text-terracotta transition-colors", children: "Galerie" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "hover:text-terracotta transition-colors", children: "Réserver" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-heading text-lg mb-4 text-terracotta", children: "Horaires" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 mt-0.5 shrink-0" }),
            " Déjeuner ",
            RESTAURANT.hours.lunch
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 mt-0.5 shrink-0" }),
            " Dîner ",
            RESTAURANT.hours.dinner
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "opacity-70", children: RESTAURANT.hours.closed })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-heading text-lg mb-4 text-terracotta", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: RESTAURANT.address })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${RESTAURANT.phone.replace(/\s/g, "")}`, className: "hover:text-terracotta", children: RESTAURANT.phone })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: RESTAURANT.social.instagram, "aria-label": "Instagram", className: "p-2 border border-white/20 rounded-full hover:bg-terracotta hover:border-terracotta transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: RESTAURANT.social.facebook, "aria-label": "Facebook", className: "p-2 border border-white/20 rounded-full hover:bg-terracotta hover:border-terracotta transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "w-4 h-4" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8 py-5 text-xs opacity-60 text-center", children: [
      "Copyright © ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Le Philipat Lomé. Tous droits réservés."
    ] }) })
  ] });
}
function CartDrawer() {
  const { items, open, toggle, setQty, remove, total, clear } = useCart();
  const [checkout, setCheckout] = reactExports.useState(false);
  const [name, setName] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("emporter");
  const [address, setAddress] = reactExports.useState("");
  const sendOrder = () => {
    const lines = items.map((i) => `${i.item.name} x${i.quantity} — ${formatFCFA(i.item.price * i.quantity)}`).join("\n");
    const msg = [
      `Nouvelle commande — ${RESTAURANT.name}`,
      "--------------------------------",
      lines,
      "--------------------------------",
      `Total: ${formatFCFA(total())}`,
      `Type: ${mode === "livraison" ? "Livraison" : "À emporter"}`,
      mode === "livraison" ? `Adresse: ${address}` : "",
      `Nom: ${name}`
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank");
    clear();
    setCheckout(false);
    toggle(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => toggle(false),
        className: "fixed inset-0 bg-black/40 z-[60]"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "tween", duration: 0.3 },
        className: "fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-[var(--ivory)] z-[70] flex flex-col shadow-2xl",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-[var(--border)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5 text-olive" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-2xl", children: "Votre panier" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(false), className: "p-2 hover:bg-black/5 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
          ] }),
          items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 grid place-items-center text-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-12 h-12 mx-auto text-[var(--muted-foreground)] opacity-50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[var(--muted-foreground)]", children: "Votre panier est vide" })
          ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-5 py-4 space-y-4", children: items.map((ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 bg-white rounded-xl p-3 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ci.item.imageUrl, alt: ci.item.name, className: "w-16 h-16 rounded-lg object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium leading-tight", children: ci.item.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-terracotta font-semibold mt-1", children: formatFCFA(ci.item.price) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(ci.item.id, ci.quantity - 1), className: "w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full hover:bg-[var(--ivory-dark)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm w-6 text-center", children: ci.quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(ci.item.id, ci.quantity + 1), className: "w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full hover:bg-[var(--ivory-dark)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(ci.item.id), className: "ml-auto p-1.5 hover:bg-red-50 text-red-500 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
              ] })
            ] })
          ] }, ci.item.id)) }),
          items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[var(--border)] p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-xl", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-heading text-2xl text-terracotta font-semibold", children: formatFCFA(total()) })
            ] }),
            !checkout ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCheckout(true), className: "w-full bg-olive text-white py-3 rounded-full font-medium hover:bg-[var(--olive-dark)] transition-colors", children: "Passer commande" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => setMode("emporter"),
                    className: `flex-1 py-2 rounded-full text-sm border ${mode === "emporter" ? "bg-olive text-white border-olive" : "border-[var(--border)]"}`,
                    children: "À emporter"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => setMode("livraison"),
                    className: `flex-1 py-2 rounded-full text-sm border ${mode === "livraison" ? "bg-olive text-white border-olive" : "border-[var(--border)]"}`,
                    children: "Livraison"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre nom", className: "w-full px-4 py-2.5 rounded-lg bg-white border border-[var(--border)] outline-none focus:border-olive" }),
              mode === "livraison" && /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: address, onChange: (e) => setAddress(e.target.value), placeholder: "Adresse de livraison", className: "w-full px-4 py-2.5 rounded-lg bg-white border border-[var(--border)] outline-none focus:border-olive" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: sendOrder,
                  disabled: !name || mode === "livraison" && !address,
                  className: "w-full bg-terracotta text-white py-3 rounded-full font-medium hover:bg-[var(--terracotta-dark)] transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                    "Envoyer via WhatsApp"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function PageTransition({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 },
      transition: { duration: 0.4, ease: "easeOut" },
      children
    }
  );
}
function PublicLayout() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {})
  ] });
}
export {
  PublicLayout as component
};
