const RESTAURANT = {
  name: "Le Philipat",
  tagline: "European Garden Dining — Saveurs d'Europe, Chaleur d'Afrique",
  address: "Nyékonakpoè, en face du Lycée Français de Lomé",
  city: "Lomé, Togo",
  phone: "+228 90 04 06 42",
  whatsapp: "22890040642",
  hours: {
    lunch: "12h–15h",
    dinner: "19h–23h",
    closed: "Fermé le lundi"
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com"
  }
};
const DEFAULT_PINS = {
  reception: "9999",
  admin: "9999"
};
function waLink(message) {
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;
}
function formatFCFA(n) {
  return `${new Intl.NumberFormat("fr-FR").format(n)} FCFA`;
}
export {
  DEFAULT_PINS as D,
  RESTAURANT as R,
  formatFCFA as f,
  waLink as w
};
