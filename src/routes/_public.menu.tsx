import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, ChevronRight } from "lucide-react";
import { MenuItemCard } from "@/components/MenuItemCard";
import { useMenu } from "@/store/menuStore";
import { useCart } from "@/store/cartStore";
import { CATEGORIES } from "@/constants/menu";

export const Route = createFileRoute("/_public/menu")({
  head: () => ({
    meta: [
      { title: "Notre Carte — Le Philipat" },
      { name: "description", content: "Découvrez notre carte: entrées, plats français et italiens, pizzas au feu de bois, pâtes, desserts maison et cocktails." },
      { property: "og:title", content: "Notre Carte — Le Philipat" },
      { property: "og:description", content: "Carte complète du restaurant Le Philipat à Lomé." },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const items = useMenu((s) => s.items);
  const addToCart = useCart((s) => s.add);
  const [active, setActive] = useState<string>(CATEGORIES[0]);
  const todaySpecial = items.find((i) => i.badges?.includes("Spécial du jour")) ?? items.find((i) => i.badges?.includes("Signature du Chef"));

  return (
    <>
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 text-center px-5">
          <p className="text-sm opacity-80"><Link to="/" className="hover:text-terracotta">Accueil</Link> <ChevronRight className="inline w-3 h-3" /> Menu</p>
          <h1 className="font-heading text-6xl md:text-7xl mt-2">Notre Carte</h1>
          <p className="font-accent text-2xl text-terracotta mt-2">Saveurs d'Europe</p>
        </div>
      </section>

      {todaySpecial && (
        <section className="bg-terracotta text-white py-5">
          <div className="max-w-7xl mx-auto px-5 flex items-center justify-center gap-3 flex-wrap text-center">
            <Clock className="w-5 h-5" />
            <span className="font-heading text-xl">Spécial du jour :</span>
            <span className="font-medium">{todaySpecial.name}</span>
            <span className="opacity-80">— offre limitée jusqu'à la fin du service</span>
          </div>
        </section>
      )}

      <div className="sticky top-20 z-30 bg-[var(--ivory)]/95 backdrop-blur border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-5 overflow-x-auto">
          <div className="flex gap-1 py-3 min-w-max">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm whitespace-nowrap transition-colors relative ${
                  active === c ? "text-terracotta" : "hover:bg-[var(--ivory-dark)]"
                }`}
              >
                {c}
                {active === c && <span className="absolute -bottom-3 left-4 right-4 h-0.5 bg-terracotta" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-5 py-14">
        <h2 className="font-heading text-4xl mb-8">{active}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.filter((i) => i.category === active && i.available).map((it) => (
            <MenuItemCard key={it.id} item={it} onAdd={addToCart} addLabel="Commander" />
          ))}
        </div>
      </section>
    </>
  );
}
