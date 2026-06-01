import { createFileRoute } from "@tanstack/react-router";
import { Clock, Wine } from "lucide-react";
import { useState } from "react";
import { MenuItemCard } from "@/components/MenuItemCard";
import { useMenu } from "@/store/menuStore";
import { useCart } from "@/store/cartStore";

const barCats = ["Cocktails", "Vins", "Bières", "Softs"] as const;

export const Route = createFileRoute("/_public/bar")({
  head: () => ({
    meta: [
      { title: "Le Bar — Cocktails Maison à Lomé — Le Philipat" },
      { name: "description", content: "Bar à cocktails maison, sélection de vins, bières et softs. Ambiance lounge au cœur de Lomé." },
      { property: "og:title", content: "Le Bar du Philipat — Lomé" },
      { property: "og:description", content: "Cocktails, vins et ambiance lounge." },
    ],
    links: [{ rel: "canonical", href: "/bar" }],
  }),
  component: BarPage,
});

function BarPage() {
  const items = useMenu((s) => s.items);
  const addToCart = useCart((s) => s.add);
  const [cat, setCat] = useState<(typeof barCats)[number]>("Cocktails");

  return (
    <>
      <section className="relative h-[75vh] min-h-[520px] flex items-center text-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/40" />
        </div>
        <div className="relative z-10 max-w-3xl px-5 lg:px-12">
          <Wine className="w-12 h-12 text-terracotta" />
          <h1 className="font-heading text-5xl md:text-7xl mt-4">Le Bar du Philipat</h1>
          <p className="font-accent text-3xl text-terracotta mt-3">Cocktails Maison · Vins · Bières</p>
          <div className="mt-6 inline-flex items-center gap-2 bg-terracotta px-4 py-1.5 rounded-full text-sm">
            <Clock className="w-4 h-4" /> Happy Hour 18h–20h
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center mb-10">
          <p className="font-accent text-2xl text-terracotta">Notre carte</p>
          <h2 className="font-heading text-4xl md:text-5xl">À boire</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {barCats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm transition-colors ${
                cat === c ? "bg-olive text-white" : "bg-white hover:bg-[var(--ivory-dark)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.filter((i) => i.category === cat).map((it) => (
            <MenuItemCard key={it.id} item={it} onAdd={addToCart} addLabel="Commander" />
          ))}
        </div>
      </section>

      <section className="bg-[var(--charcoal)] text-[var(--ivory)] py-20">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <p className="font-accent text-3xl text-terracotta">L'ambiance</p>
          <h2 className="font-heading text-4xl md:text-5xl mt-2">Lounge & convivialité</h2>
          <p className="mt-5 max-w-2xl mx-auto opacity-80 italic">"Pour clôturer un dîner réussi ou simplement profiter d'une soirée entre amis, le bar du Philipat est l'endroit idéal."</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-10">
            {["photo-1470337458703-46ad1756a187", "photo-1551024506-0bccd828d307", "photo-1587223962930-cb7f31384c19", "photo-1514362545857-3bc16c4c7d1b", "photo-1551538827-9c037cb4f32a", "photo-1560512823-829485b8bf24"].map((p) => (
              <div key={p} className="aspect-square overflow-hidden rounded-xl">
                <img src={`https://images.unsplash.com/${p}?auto=format&fit=crop&w=600&q=80`} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
