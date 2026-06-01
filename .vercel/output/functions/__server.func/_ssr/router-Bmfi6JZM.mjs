import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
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
const appCss = "/assets/styles-h0gEoZ5K.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[var(--ivory)] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-7xl text-olive", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-heading text-2xl", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[var(--muted-foreground)]", children: "Cette page n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "inline-flex items-center bg-olive text-white px-5 py-2.5 rounded-full text-sm font-medium", children: "Retour à l'accueil" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[var(--ivory)] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-3xl", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[var(--muted-foreground)]", children: "Veuillez réessayer." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: reset, className: "bg-olive text-white px-5 py-2.5 rounded-full text-sm", children: "Réessayer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "border border-[var(--border)] px-5 py-2.5 rounded-full text-sm", children: "Accueil" })
    ] })
  ] }) });
}
const Route$c = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Le Philipat — Restaurant · Bar · Pizzeria au feu de bois — Lomé" },
      { name: "description", content: "Cuisine française et italienne, pizzeria au feu de bois, bar à cocktails. Restaurant gastronomique au cœur de Lomé, Togo." },
      { property: "og:title", content: "Le Philipat — European Garden Dining" },
      { property: "og:description", content: "Saveurs d'Europe, chaleur d'Afrique. Restaurant · Bar · Pizzeria à Lomé." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Le Philipat" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Dancing+Script:wght@500;600&display=swap"
      }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Le Philipat",
          description: "Restaurant gastronomique, bar et pizzeria au feu de bois",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Nyékonakpoè, en face du Lycée Français",
            addressLocality: "Lomé",
            addressCountry: "TG"
          },
          telephone: "+22890040642",
          servesCuisine: ["French", "Italian", "Mediterranean"],
          openingHours: "Tu-Su 12:00-15:00,19:00-23:00",
          priceRange: "$$"
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$c.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$b = () => import("./reception-CcAUjucO.mjs");
const Route$b = createFileRoute("/reception")({
  head: () => ({
    meta: [{
      title: "Réception — Le Philipat"
    }, {
      name: "robots",
      content: "noindex"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./admin-C_4oKBFI.mjs");
const Route$a = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — Le Philipat"
    }, {
      name: "robots",
      content: "noindex"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("../_public-RCTX-Nhe.mjs");
const Route$9 = createFileRoute("/_public")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("../_public.index-oL943Znc.mjs");
const Route$8 = createFileRoute("/_public/")({
  head: () => ({
    meta: [{
      title: "Le Philipat — European Garden Dining à Lomé"
    }, {
      name: "description",
      content: "Bienvenue au Philipat. Restaurant, bar et pizzeria au feu de bois au cœur de Lomé. Cuisine française et italienne, terrasse conviviale."
    }, {
      property: "og:title",
      content: "Le Philipat — European Garden Dining"
    }, {
      property: "og:description",
      content: "Restaurant · Bar · Pizzeria au feu de bois à Lomé, Togo."
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./table._tableNumber-D8h1ONAW.mjs");
const Route$7 = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [{
      title: "Commander à table — Le Philipat"
    }, {
      name: "robots",
      content: "noindex"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("../_public.reserve-DoqMP7-N.mjs");
const Route$6 = createFileRoute("/_public/reserve")({
  head: () => ({
    meta: [{
      title: "Réserver une Table — Le Philipat"
    }, {
      name: "description",
      content: "Réservez votre table au Philipat à Lomé. Service midi et soir, fermé le lundi."
    }, {
      property: "og:title",
      content: "Réserver — Le Philipat"
    }, {
      property: "og:description",
      content: "Réservation par WhatsApp."
    }],
    links: [{
      rel: "canonical",
      href: "/reserve"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("../_public.pizzeria-DEbAxIXr.mjs");
const Route$5 = createFileRoute("/_public/pizzeria")({
  head: () => ({
    meta: [{
      title: "Pizzeria au Feu de Bois — Le Philipat"
    }, {
      name: "description",
      content: "Pizzas authentiques cuites au feu de bois à Lomé. Pâte maison 24h, ingrédients sélectionnés, cuisson 90 secondes."
    }, {
      property: "og:title",
      content: "Pizzeria au Feu de Bois — Le Philipat"
    }, {
      property: "og:description",
      content: "La vraie pizzeria napolitaine de Lomé."
    }],
    links: [{
      rel: "canonical",
      href: "/pizzeria"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("../_public.menu-LNFeBEkk.mjs");
const Route$4 = createFileRoute("/_public/menu")({
  head: () => ({
    meta: [{
      title: "Notre Carte — Le Philipat"
    }, {
      name: "description",
      content: "Découvrez notre carte: entrées, plats français et italiens, pizzas au feu de bois, pâtes, desserts maison et cocktails."
    }, {
      property: "og:title",
      content: "Notre Carte — Le Philipat"
    }, {
      property: "og:description",
      content: "Carte complète du restaurant Le Philipat à Lomé."
    }],
    links: [{
      rel: "canonical",
      href: "/menu"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("../_public.gallery-BAlhzlLv.mjs");
const Route$3 = createFileRoute("/_public/gallery")({
  head: () => ({
    meta: [{
      title: "Galerie — Le Philipat"
    }, {
      name: "description",
      content: "Photos du restaurant, de la pizzeria, du bar et des plats du Philipat à Lomé."
    }, {
      property: "og:title",
      content: "Galerie — Le Philipat"
    }, {
      property: "og:description",
      content: "Plongez dans l'univers du Philipat."
    }],
    links: [{
      rel: "canonical",
      href: "/gallery"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("../_public.contact-CmKrQhCk.mjs");
const Route$2 = createFileRoute("/_public/contact")({
  head: () => ({
    meta: [{
      title: "Contact & Réservation — Le Philipat"
    }, {
      name: "description",
      content: "Contactez Le Philipat ou réservez votre table. Nyékonakpoè, en face du Lycée Français de Lomé."
    }, {
      property: "og:title",
      content: "Contact — Le Philipat"
    }, {
      property: "og:description",
      content: "Nous trouver et réserver."
    }],
    links: [{
      rel: "canonical",
      href: "/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("../_public.bar-CTTXbgP0.mjs");
const Route$1 = createFileRoute("/_public/bar")({
  head: () => ({
    meta: [{
      title: "Le Bar — Cocktails Maison à Lomé — Le Philipat"
    }, {
      name: "description",
      content: "Bar à cocktails maison, sélection de vins, bières et softs. Ambiance lounge au cœur de Lomé."
    }, {
      property: "og:title",
      content: "Le Bar du Philipat — Lomé"
    }, {
      property: "og:description",
      content: "Cocktails, vins et ambiance lounge."
    }],
    links: [{
      rel: "canonical",
      href: "/bar"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("../_public.about-CQ-pFBA9.mjs");
const Route = createFileRoute("/_public/about")({
  head: () => ({
    meta: [{
      title: "Notre Histoire — Le Philipat"
    }, {
      name: "description",
      content: "L'histoire du Philipat: un coin d'Europe au cœur de Lomé. Notre philosophie, nos valeurs, notre équipe."
    }, {
      property: "og:title",
      content: "Notre Histoire — Le Philipat"
    }, {
      property: "og:description",
      content: "Découvrez la philosophie et l'histoire du Philipat."
    }],
    links: [{
      rel: "canonical",
      href: "/about"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ReceptionRoute = Route$b.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$c
});
const AdminRoute = Route$a.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$c
});
const PublicRoute = Route$9.update({
  id: "/_public",
  getParentRoute: () => Route$c
});
const PublicIndexRoute = Route$8.update({
  id: "/",
  path: "/",
  getParentRoute: () => PublicRoute
});
const TableTableNumberRoute = Route$7.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$c
});
const PublicReserveRoute = Route$6.update({
  id: "/reserve",
  path: "/reserve",
  getParentRoute: () => PublicRoute
});
const PublicPizzeriaRoute = Route$5.update({
  id: "/pizzeria",
  path: "/pizzeria",
  getParentRoute: () => PublicRoute
});
const PublicMenuRoute = Route$4.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => PublicRoute
});
const PublicGalleryRoute = Route$3.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => PublicRoute
});
const PublicContactRoute = Route$2.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => PublicRoute
});
const PublicBarRoute = Route$1.update({
  id: "/bar",
  path: "/bar",
  getParentRoute: () => PublicRoute
});
const PublicAboutRoute = Route.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => PublicRoute
});
const PublicRouteChildren = {
  PublicAboutRoute,
  PublicBarRoute,
  PublicContactRoute,
  PublicGalleryRoute,
  PublicMenuRoute,
  PublicPizzeriaRoute,
  PublicReserveRoute,
  PublicIndexRoute
};
const PublicRouteWithChildren = PublicRoute._addFileChildren(PublicRouteChildren);
const rootRouteChildren = {
  PublicRoute: PublicRouteWithChildren,
  AdminRoute,
  ReceptionRoute,
  TableTableNumberRoute
};
const routeTree = Route$c._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$7 as R,
  router as r
};
