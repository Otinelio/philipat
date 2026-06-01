import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { SplashScreen } from "../components/SplashScreen";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-4">
      <div className="max-w-md text-center">
        <h1 className="font-heading text-7xl text-olive">404</h1>
        <h2 className="mt-4 font-heading text-2xl">Page introuvable</h2>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center bg-olive text-white px-5 py-2.5 rounded-full text-sm font-medium">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-4">
      <div className="max-w-md text-center">
        <h1 className="font-heading text-3xl">Une erreur est survenue</h1>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">Veuillez réessayer.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={reset} className="bg-olive text-white px-5 py-2.5 rounded-full text-sm">Réessayer</button>
          <a href="/" className="border border-[var(--border)] px-5 py-2.5 rounded-full text-sm">Accueil</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Le Philipat — Restaurant · Bar · Pizzeria au feu de bois — Lomé" },
      { name: "description", content: "Cuisine française et italienne, pizzeria au feu de bois, bar à cocktails. Restaurant gastronomique au cœur de Lomé, Togo." },
      { property: "og:title", content: "Le Philipat — European Garden Dining" },
      { property: "og:description", content: "Saveurs d'Europe, chaleur d'Afrique. Restaurant · Bar · Pizzeria à Lomé." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Le Philipat" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Dancing+Script:wght@500;600&display=swap",
      },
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
            addressCountry: "TG",
          },
          telephone: "+22890040642",
          servesCuisine: ["French", "Italian", "Mediterranean"],
          openingHours: "Tu-Su 12:00-15:00,19:00-23:00",
          priceRange: "$$",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Outlet />
    </QueryClientProvider>
  );
}
