import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingCart, Trash2, X, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cartStore";
import { formatFCFA, waLink, RESTAURANT } from "@/constants/config";

export function CartDrawer() {
  const { items, open, toggle, setQty, remove, total, clear } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"livraison" | "emporter">("emporter");
  const [address, setAddress] = useState("");

  const sendOrder = () => {
    const lines = items
      .map((i) => `${i.item.name} x${i.quantity} — ${formatFCFA(i.item.price * i.quantity)}`)
      .join("\n");
    const msg = [
      `Nouvelle commande — ${RESTAURANT.name}`,
      "--------------------------------",
      lines,
      "--------------------------------",
      `Total: ${formatFCFA(total())}`,
      `Type: ${mode === "livraison" ? "Livraison" : "À emporter"}`,
      mode === "livraison" ? `Adresse: ${address}` : "",
      `Nom: ${name}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank");
    clear();
    setCheckout(false);
    toggle(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => toggle(false)}
            className="fixed inset-0 bg-black/40 z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-[var(--ivory)] z-[70] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-olive" />
                <h2 className="font-heading text-2xl">Votre panier</h2>
              </div>
              <button onClick={() => toggle(false)} className="p-2 hover:bg-black/5 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 grid place-items-center text-center px-6">
                <div>
                  <ShoppingCart className="w-12 h-12 mx-auto text-[var(--muted-foreground)] opacity-50" />
                  <p className="mt-4 text-[var(--muted-foreground)]">Votre panier est vide</p>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {items.map((ci) => (
                  <div key={ci.item.id} className="flex gap-3 bg-white rounded-xl p-3 shadow-sm">
                    <img src={ci.item.imageUrl} alt={ci.item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium leading-tight">{ci.item.name}</p>
                      <p className="text-sm text-terracotta font-semibold mt-1">{formatFCFA(ci.item.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => setQty(ci.item.id, ci.quantity - 1)} className="w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full hover:bg-[var(--ivory-dark)]">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-6 text-center">{ci.quantity}</span>
                        <button onClick={() => setQty(ci.item.id, ci.quantity + 1)} className="w-7 h-7 grid place-items-center border border-[var(--border)] rounded-full hover:bg-[var(--ivory-dark)]">
                          <Plus className="w-3 h-3" />
                        </button>
                        <button onClick={() => remove(ci.item.id)} className="ml-auto p-1.5 hover:bg-red-50 text-red-500 rounded-full">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className="border-t border-[var(--border)] p-5 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-heading text-xl">Total</span>
                  <span className="font-heading text-2xl text-terracotta font-semibold">{formatFCFA(total())}</span>
                </div>

                {!checkout ? (
                  <button onClick={() => setCheckout(true)} className="w-full bg-olive text-white py-3 rounded-full font-medium hover:bg-[var(--olive-dark)] transition-colors">
                    Passer commande
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setMode("emporter")}
                        className={`flex-1 py-2 rounded-full text-sm border ${mode === "emporter" ? "bg-olive text-white border-olive" : "border-[var(--border)]"}`}
                      >
                        À emporter
                      </button>
                      <button
                        onClick={() => setMode("livraison")}
                        className={`flex-1 py-2 rounded-full text-sm border ${mode === "livraison" ? "bg-olive text-white border-olive" : "border-[var(--border)]"}`}
                      >
                        Livraison
                      </button>
                    </div>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" className="w-full px-4 py-2.5 rounded-lg bg-white border border-[var(--border)] outline-none focus:border-olive" />
                    {mode === "livraison" && (
                      <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Adresse de livraison" className="w-full px-4 py-2.5 rounded-lg bg-white border border-[var(--border)] outline-none focus:border-olive" />
                    )}
                    <button
                      onClick={sendOrder}
                      disabled={!name || (mode === "livraison" && !address)}
                      className="w-full bg-terracotta text-white py-3 rounded-full font-medium hover:bg-[var(--terracotta-dark)] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Envoyer via WhatsApp
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
