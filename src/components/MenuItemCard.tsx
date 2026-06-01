import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/types";
import { formatFCFA } from "@/constants/config";

interface Props {
  item: MenuItem;
  onAdd?: (item: MenuItem) => void;
  addLabel?: string;
}

export function MenuItemCard({ item, onAdd, addLabel = "Ajouter" }: Props) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={item.imageUrl} alt={item.name} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
        {item.badges && item.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {item.badges.map((b) => (
              <span
                key={b}
                className={`text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full font-medium ${
                  b === "Signature du Chef"
                    ? "bg-terracotta text-white"
                    : b === "Populaire"
                    ? "bg-olive text-white"
                    : b === "Spécial du jour"
                    ? "bg-[var(--wood)] text-white"
                    : "bg-white/90 text-[var(--charcoal)]"
                }`}
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl leading-tight">{item.name}</h3>
          <span className="font-semibold text-terracotta whitespace-nowrap">{formatFCFA(item.price)}</span>
        </div>
        <p className="text-sm text-[var(--muted-foreground)] mt-2 flex-1">{item.description}</p>
        {item.pairing && (
          <p className="text-xs font-accent text-olive mt-2">Se marie avec : {item.pairing}</p>
        )}
        {onAdd && (
          <button
            onClick={() => onAdd(item)}
            className="mt-4 inline-flex items-center justify-center gap-1.5 bg-olive text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[var(--olive-dark)] transition-colors self-start"
          >
            <Plus className="w-4 h-4" /> {addLabel}
          </button>
        )}
      </div>
    </motion.article>
  );
}
