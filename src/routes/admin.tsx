import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  Download, Edit, LogOut, Plus, Printer, Save, Trash2, X,
} from "lucide-react";
import { PinLogin } from "@/components/PinLogin";
import { useMenu } from "@/store/menuStore";
import { useOrders } from "@/store/ordersStore";
import { useSettings } from "@/store/settingsStore";
import { CATEGORIES } from "@/constants/menu";
import { formatFCFA } from "@/constants/config";
import type { Badge, MenuItem } from "@/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Le Philipat" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const TABS = ["Menu", "Commandes", "Analytiques", "QR Codes", "Paramètres"] as const;
type Tab = (typeof TABS)[number];

function AdminPage() {
  const expected = useSettings((s) => s.adminPin);
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<Tab>("Menu");

  if (!authed) return <PinLogin expectedPin={expected} title="Administration" onSuccess={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen bg-[var(--ivory)]">
      <header className="bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <h1 className="font-heading text-2xl">Administration · Le Philipat</h1>
        <button onClick={() => setAuthed(false)} className="p-2 hover:bg-black/5 rounded-full" aria-label="Déconnexion"><LogOut className="w-5 h-5" /></button>
      </header>

      <div className="px-6 pt-4 flex flex-wrap gap-1 border-b border-[var(--border)] bg-white">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-5 py-3 text-sm font-medium relative ${tab === t ? "text-terracotta" : "text-[var(--muted-foreground)] hover:text-[var(--charcoal)]"}`}>
            {t}
            {tab === t && <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-terracotta" />}
          </button>
        ))}
      </div>

      <main className="p-6">
        {tab === "Menu" && <MenuTab />}
        {tab === "Commandes" && <OrdersTab />}
        {tab === "Analytiques" && <AnalyticsTab />}
        {tab === "QR Codes" && <QRTab />}
        {tab === "Paramètres" && <SettingsTab />}
      </main>
    </div>
  );
}

function MenuTab() {
  const { items, addItem, updateItem, deleteItem } = useMenu();
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [creating, setCreating] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading text-3xl">Gestion du menu</h2>
        <button onClick={() => setCreating(true)} className="bg-olive text-white px-5 py-2.5 rounded-full text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Nouvel article</button>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[var(--ivory-dark)] text-left">
            <tr>
              <th className="px-4 py-3">Article</th>
              <th className="px-4 py-3">Catégorie</th>
              <th className="px-4 py-3">Prix</th>
              <th className="px-4 py-3">Dispo.</th>
              <th className="px-4 py-3">Spécial</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-[var(--border)]">
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={it.imageUrl} alt="" className="w-10 h-10 rounded-md object-cover" />
                  <span className="font-medium">{it.name}</span>
                </td>
                <td className="px-4 py-3 text-[var(--muted-foreground)]">{it.category}</td>
                <td className="px-4 py-3">{formatFCFA(it.price)}</td>
                <td className="px-4 py-3">
                  <input type="checkbox" checked={it.available} onChange={(e) => updateItem(it.id, { available: e.target.checked })} className="w-4 h-4 accent-olive" />
                </td>
                <td className="px-4 py-3">
                  <input type="checkbox" checked={it.badges?.includes("Spécial du jour") ?? false} onChange={(e) => {
                    const others = (it.badges ?? []).filter((b) => b !== "Spécial du jour");
                    const next = e.target.checked ? [...others, "Spécial du jour" as Badge] : others;
                    updateItem(it.id, { badges: next });
                  }} className="w-4 h-4 accent-terracotta" />
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => setEditing(it)} className="p-2 hover:bg-black/5 rounded-full"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => { if (confirm(`Supprimer "${it.name}" ?`)) deleteItem(it.id); }} className="p-2 hover:bg-red-50 text-red-500 rounded-full"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(editing || creating) && (
        <ItemModal
          item={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSave={(data) => {
            if (editing) updateItem(editing.id, data);
            else addItem({ ...data, id: crypto.randomUUID() } as MenuItem);
            setEditing(null); setCreating(false);
          }}
        />
      )}
    </div>
  );
}

function ItemModal({ item, onClose, onSave }: { item: MenuItem | null; onClose: () => void; onSave: (m: Partial<MenuItem>) => void }) {
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [price, setPrice] = useState(item?.price ?? 0);
  const [category, setCategory] = useState(item?.category ?? CATEGORIES[0]);
  const [imageUrl, setImageUrl] = useState(item?.imageUrl ?? "");
  const [available, setAvailable] = useState(item?.available ?? true);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 grid place-items-center p-5">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-heading text-2xl">{item ? "Modifier" : "Nouvel"} article</h3>
          <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={2} className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none resize-none" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="Prix (FCFA)" className="px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="URL image" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} className="w-4 h-4 accent-olive" /> Disponible</label>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 border border-[var(--border)] py-2.5 rounded-full text-sm">Annuler</button>
          <button onClick={() => onSave({ name, description, price, category, imageUrl, available })} disabled={!name || !price} className="flex-1 bg-olive text-white py-2.5 rounded-full text-sm font-medium disabled:opacity-50 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}

function OrdersTab() {
  const orders = useOrders((s) => s.orders);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const visible = orders.filter((o) => {
    const d = new Date(o.time);
    if (from && d < new Date(from)) return false;
    if (to && d > new Date(`${to}T23:59:59`)) return false;
    return true;
  });

  const exportCsv = () => {
    const rows = [["ID", "Table", "Date", "Heure", "Statut", "Total", "Articles"]];
    visible.forEach((o) => {
      rows.push([
        o.id, o.table, new Date(o.time).toLocaleDateString("fr-FR"),
        new Date(o.time).toLocaleTimeString("fr-FR"),
        o.status, String(o.total),
        o.items.map((i) => `${i.item.name} x${i.quantity}`).join(" | "),
      ]);
    });
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `commandes-philipat-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <h2 className="font-heading text-3xl">Historique des commandes</h2>
        <div className="flex flex-wrap items-end gap-2">
          <div>
            <label className="text-xs text-[var(--muted-foreground)] block">Du</label>
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="px-3 py-2 rounded-lg bg-white border border-[var(--border)] text-sm" />
          </div>
          <div>
            <label className="text-xs text-[var(--muted-foreground)] block">Au</label>
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="px-3 py-2 rounded-lg bg-white border border-[var(--border)] text-sm" />
          </div>
          <button onClick={exportCsv} className="bg-terracotta text-white px-4 py-2 rounded-full text-sm flex items-center gap-2"><Download className="w-4 h-4" /> Export CSV</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-[var(--ivory-dark)] text-left">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Table</th>
              <th className="px-4 py-3">Articles</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((o) => (
              <tr key={o.id} className="border-t border-[var(--border)]">
                <td className="px-4 py-3">{new Date(o.time).toLocaleString("fr-FR")}</td>
                <td className="px-4 py-3 font-medium">Table {o.table}</td>
                <td className="px-4 py-3 text-[var(--muted-foreground)] text-xs">{o.items.map((i) => `${i.item.name} ×${i.quantity}`).join(", ")}</td>
                <td className="px-4 py-3 text-terracotta font-semibold">{formatFCFA(o.total)}</td>
                <td className="px-4 py-3">{o.status}</td>
              </tr>
            ))}
            {visible.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-[var(--muted-foreground)]">Aucune commande</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AnalyticsTab() {
  const orders = useOrders((s) => s.orders);

  const last7 = useMemo(() => {
    const days: { day: string; count: number; revenue: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0, 0, 0, 0);
      const next = new Date(d); next.setDate(next.getDate() + 1);
      const dayOrders = orders.filter((o) => new Date(o.time) >= d && new Date(o.time) < next);
      days.push({
        day: d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" }),
        count: dayOrders.length,
        revenue: dayOrders.reduce((s, o) => s + o.total, 0),
      });
    }
    return days;
  }, [orders]);

  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    orders.forEach((o) => o.items.forEach((i) => map.set(i.item.category, (map.get(i.item.category) ?? 0) + i.quantity)));
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const top5 = useMemo(() => {
    const map = new Map<string, number>();
    orders.forEach((o) => o.items.forEach((i) => map.set(i.item.name, (map.get(i.item.name) ?? 0) + i.quantity)));
    return Array.from(map.entries()).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [orders]);

  const byHour = useMemo(() => {
    const buckets = Array.from({ length: 24 }, (_, h) => ({ hour: `${h}h`, count: 0 }));
    orders.forEach((o) => { buckets[new Date(o.time).getHours()].count++; });
    return buckets.slice(10, 24);
  }, [orders]);

  const monthRevenue = useMemo(() => {
    const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0);
    return orders.filter((o) => new Date(o.time) >= d).reduce((s, o) => s + o.total, 0);
  }, [orders]);

  const colors = ["#4F6B4E", "#B76E4C", "#6A4A3C", "#2E2E2E", "#a0c49d", "#e8b84a", "#8b6f5e"];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5"><p className="text-xs uppercase text-[var(--muted-foreground)] tracking-wider">Commandes totales</p><p className="font-heading text-4xl text-olive mt-1">{orders.length}</p></div>
        <div className="bg-white rounded-2xl p-5"><p className="text-xs uppercase text-[var(--muted-foreground)] tracking-wider">Revenus ce mois</p><p className="font-heading text-3xl text-terracotta mt-1">{formatFCFA(monthRevenue)}</p></div>
        <div className="bg-white rounded-2xl p-5"><p className="text-xs uppercase text-[var(--muted-foreground)] tracking-wider">Panier moyen</p><p className="font-heading text-3xl mt-1">{formatFCFA(orders.length ? Math.round(orders.reduce((s, o) => s + o.total, 0) / orders.length) : 0)}</p></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-5">
          <h3 className="font-heading text-xl mb-4">Commandes 7 derniers jours</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={last7}>
              <XAxis dataKey="day" stroke="#666" fontSize={12} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#4F6B4E" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5">
          <h3 className="font-heading text-xl mb-4">Répartition par catégorie</h3>
          {byCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={byCategory} dataKey="value" nameKey="name" outerRadius={90} label>
                  {byCategory.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="text-sm text-[var(--muted-foreground)] py-10 text-center">Aucune donnée</p>}
        </div>

        <div className="bg-white rounded-2xl p-5">
          <h3 className="font-heading text-xl mb-4">Top 5 des plats</h3>
          <div className="space-y-2">
            {top5.map((t, i) => (
              <div key={t.name} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-terracotta text-white grid place-items-center text-xs font-bold">{i + 1}</span>
                <span className="flex-1 text-sm">{t.name}</span>
                <span className="font-semibold text-olive">×{t.qty}</span>
              </div>
            ))}
            {top5.length === 0 && <p className="text-sm text-[var(--muted-foreground)] py-5 text-center">Aucune donnée</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5">
          <h3 className="font-heading text-xl mb-4">Heures de pointe</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={byHour}>
              <XAxis dataKey="hour" stroke="#666" fontSize={11} />
              <YAxis stroke="#666" fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#B76E4C" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function QRTab() {
  const [n, setN] = useState(10);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const printRef = useRef<HTMLDivElement>(null);

  const downloadOne = (table: number) => {
    const canvas = document.getElementById(`qr-canvas-${table}`) as HTMLCanvasElement;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `philipat-table-${table}.png`;
    a.click();
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5 no-print">
        <div>
          <h2 className="font-heading text-3xl">QR Codes des tables</h2>
          <p className="text-sm text-[var(--muted-foreground)]">Chaque QR pointe vers /table/[N]</p>
        </div>
        <div className="flex items-end gap-2">
          <div>
            <label className="text-xs text-[var(--muted-foreground)] block">Nombre de tables</label>
            <input type="number" min={1} max={100} value={n} onChange={(e) => setN(Math.min(100, Math.max(1, Number(e.target.value))))} className="w-24 px-3 py-2 rounded-lg bg-white border border-[var(--border)]" />
          </div>
          <button onClick={() => window.print()} className="bg-olive text-white px-5 py-2.5 rounded-full text-sm flex items-center gap-2"><Printer className="w-4 h-4" /> Imprimer tout</button>
        </div>
      </div>

      <div ref={printRef} className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: n }, (_, i) => i + 1).map((t) => {
          const url = `${origin}/table/${t}`;
          return (
            <div key={t} className="bg-white rounded-2xl p-6 text-center print-page-break">
              <p className="font-accent text-2xl text-terracotta">Le Philipat</p>
              <p className="font-heading text-3xl">Table {t}</p>
              <div className="mt-4 grid place-items-center">
                <QRCodeSVG value={url} size={180} bgColor="#ffffff" fgColor="#2E2E2E" level="M" />
                <QRCodeCanvas id={`qr-canvas-${t}`} value={url} size={400} className="hidden" />
              </div>
              <p className="text-[10px] text-[var(--muted-foreground)] mt-3 break-all">{url}</p>
              <button onClick={() => downloadOne(t)} className="mt-3 text-xs text-olive hover:underline flex items-center justify-center gap-1 mx-auto no-print">
                <Download className="w-3 h-3" /> Télécharger PNG
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SettingsTab() {
  const settings = useSettings();
  const [receptionPin, setReceptionPin] = useState(settings.receptionPin);
  const [adminPin, setAdminPin] = useState(settings.adminPin);
  const [info, setInfo] = useState(settings.info);

  const save = () => {
    settings.setReceptionPin(receptionPin);
    settings.setAdminPin(adminPin);
    settings.setInfo(info);
    alert("Paramètres enregistrés");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-white rounded-2xl p-6">
        <h3 className="font-heading text-2xl mb-4">Codes d'accès</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-[var(--muted-foreground)] block mb-1">Code Réception (4 chiffres)</label>
            <input value={receptionPin} onChange={(e) => setReceptionPin(e.target.value.replace(/\D/g, "").slice(0, 4))} className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          </div>
          <div>
            <label className="text-xs text-[var(--muted-foreground)] block mb-1">Code Admin (4 chiffres)</label>
            <input value={adminPin} onChange={(e) => setAdminPin(e.target.value.replace(/\D/g, "").slice(0, 4))} className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6">
        <h3 className="font-heading text-2xl mb-4">Informations du restaurant</h3>
        <div className="space-y-3">
          <input value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} placeholder="Nom" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <input value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} placeholder="Adresse" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <input value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} placeholder="Téléphone" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <input value={info.whatsapp} onChange={(e) => setInfo({ ...info, whatsapp: e.target.value })} placeholder="WhatsApp (sans +)" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <div className="grid grid-cols-2 gap-3">
            <input value={info.hours.lunch} onChange={(e) => setInfo({ ...info, hours: { ...info.hours, lunch: e.target.value } })} placeholder="Déjeuner" className="px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
            <input value={info.hours.dinner} onChange={(e) => setInfo({ ...info, hours: { ...info.hours, dinner: e.target.value } })} placeholder="Dîner" className="px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          </div>
          <input value={info.social.instagram} onChange={(e) => setInfo({ ...info, social: { ...info.social, instagram: e.target.value } })} placeholder="Lien Instagram" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
          <input value={info.social.facebook} onChange={(e) => setInfo({ ...info, social: { ...info.social, facebook: e.target.value } })} placeholder="Lien Facebook" className="w-full px-4 py-2.5 rounded-lg bg-[var(--ivory)] outline-none" />
        </div>
      </div>

      <button onClick={save} className="bg-olive text-white px-7 py-3 rounded-full text-sm font-medium flex items-center gap-2">
        <Save className="w-4 h-4" /> Enregistrer les modifications
      </button>
    </div>
  );
}
