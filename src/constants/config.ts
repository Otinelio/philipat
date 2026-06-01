export const RESTAURANT = {
  name: "Le Philipat",
  tagline: "European Garden Dining — Saveurs d'Europe, Chaleur d'Afrique",
  address: "Nyékonakpoè, en face du Lycée Français de Lomé",
  city: "Lomé, Togo",
  phone: "+228 90 04 06 42",
  whatsapp: "22890040642",
  hours: {
    lunch: "12h–15h",
    dinner: "19h–23h",
    closed: "Fermé le lundi",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
};

export const DEFAULT_PINS = {
  reception: "9999",
  admin: "9999",
};

export function waLink(message: string): string {
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatFCFA(n: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(n)} FCFA`;
}
