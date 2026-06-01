import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { R as RESTAURANT, w as waLink } from "./_ssr/config-DHmd1Pho.mjs";
import { g as MapPin, h as Phone, f as Clock, j as MessageCircle } from "./_libs/lucide-react.mjs";
function ContactPage() {
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [message, setMessage] = reactExports.useState("");
  const sendMessage = () => {
    const msg = [`Message — ${RESTAURANT.name}`, "--------------------------------", `Nom: ${name}`, `Email: ${email}`, "", message].join("\n");
    window.open(waLink(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[45vh] min-h-[340px] flex items-center justify-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80", alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/55" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-heading text-6xl md:text-7xl", children: "Trouvez-Nous" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent text-2xl text-terracotta mt-2", children: "Nyékonakpoè, Lomé" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-3 gap-5", children: [{
      Icon: MapPin,
      label: "Adresse",
      value: RESTAURANT.address
    }, {
      Icon: Phone,
      label: "Téléphone",
      value: RESTAURANT.phone
    }, {
      Icon: Clock,
      label: "Horaires",
      value: `Déjeuner ${RESTAURANT.hours.lunch} · Dîner ${RESTAURANT.hours.dinner} · ${RESTAURANT.hours.closed}`
    }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-7 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-terracotta/10 grid place-items-center text-terracotta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.Icon, { className: "w-6 h-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-2xl mt-4", children: c.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] mt-2 text-sm", children: c.value })
    ] }, c.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-6xl mx-auto px-5 pb-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] rounded-2xl overflow-hidden shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Localisation Le Philipat", src: "https://www.google.com/maps?q=Lyc%C3%A9e+Fran%C3%A7ais+de+Lom%C3%A9,+Ny%C3%A9konakpo%C3%A8,+Lom%C3%A9,+Togo&output=embed", className: "w-full h-full border-0", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-3xl mx-auto px-5 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-3xl", children: "Nous écrire" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[var(--muted-foreground)] text-sm mt-1", children: "Une question, un événement, une suggestion ?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre nom", className: "w-full px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: email, onChange: (e) => setEmail(e.target.value), type: "email", placeholder: "Email", className: "w-full px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: message, onChange: (e) => setMessage(e.target.value), rows: 5, placeholder: "Votre message", className: "w-full px-4 py-3 rounded-lg bg-[var(--ivory)] outline-none focus:ring-2 focus:ring-olive resize-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendMessage, disabled: !name || !message, className: "w-full bg-olive hover:bg-[var(--olive-dark)] text-white py-3.5 rounded-full font-medium flex items-center justify-center gap-2 disabled:opacity-50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
          " Envoyer via WhatsApp"
        ] })
      ] })
    ] }) })
  ] });
}
export {
  ContactPage as component
};
