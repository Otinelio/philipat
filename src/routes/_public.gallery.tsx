import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ZoomIn } from "lucide-react";
import { GALLERY_IMAGES } from "@/constants/menu";

const filters = ["Tout", "Restaurant", "Pizzeria", "Bar", "Terrasse", "Plats"] as const;

export const Route = createFileRoute("/_public/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — Le Philipat" },
      { name: "description", content: "Photos du restaurant, de la pizzeria, du bar et des plats du Philipat à Lomé." },
      { property: "og:title", content: "Galerie — Le Philipat" },
      { property: "og:description", content: "Plongez dans l'univers du Philipat." },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tout");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const visible = GALLERY_IMAGES.filter((g) => filter === "Tout" || g.category === filter);

  return (
    <>
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 text-center px-5">
          <h1 className="font-heading text-6xl md:text-7xl">Galerie</h1>
          <p className="font-accent text-2xl text-terracotta mt-2">L'univers Philipat en images</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-14">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm transition-colors ${
                filter === f ? "bg-terracotta text-white" : "bg-white hover:bg-[var(--ivory-dark)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
          {visible.map((img, i) => (
            <button
              key={i}
              onClick={() => { setIdx(i); setOpen(true); }}
              className="group relative block w-full overflow-hidden rounded-xl"
            >
              <img src={img.src} alt="" loading="lazy" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-olive/0 group-hover:bg-olive/30 transition-colors grid place-items-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={idx}
        slides={visible.map((v) => ({ src: v.src }))}
      />
    </>
  );
}
