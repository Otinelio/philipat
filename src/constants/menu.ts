import type { MenuItem } from "@/types";

const img = (q: string, w = 800) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES = [
  "Entrées",
  "Plats Principaux",
  "Pizzas",
  "Pâtes",
  "Desserts",
  "Cocktails",
  "Vins",
  "Bières",
  "Softs",
] as const;

export const SEED_MENU: MenuItem[] = [
  // Entrées
  { id: "e1", name: "Salade niçoise", description: "Thon, œuf, olives, haricots verts, tomates", price: 2500, category: "Entrées", imageUrl: img("photo-1540420773420-3366772f4999"), available: true, badges: ["Végétarien"] },
  { id: "e2", name: "Soupe à l'oignon gratinée", description: "Oignons confits, croûtons, fromage gratiné", price: 2000, category: "Entrées", imageUrl: img("photo-1547592180-85f173990554"), available: true },
  { id: "e3", name: "Bruschetta tomate-basilic", description: "Pain grillé, tomates fraîches, basilic, huile d'olive", price: 1800, category: "Entrées", imageUrl: img("photo-1572695157366-5e585ab2b69f"), available: true, badges: ["Végétarien"] },
  { id: "e4", name: "Assiette de charcuterie", description: "Sélection de charcuteries fines et fromages", price: 3500, category: "Entrées", imageUrl: img("photo-1606851094291-6efae152bb87"), available: true },
  { id: "e5", name: "Escargots de Bourgogne", description: "Six escargots, beurre persillé, ail", price: 3000, category: "Entrées", imageUrl: img("photo-1599921841143-819065a55cc6"), available: true },

  // Plats
  { id: "p1", name: "Langouste grillée", description: "Beurre maître d'hôtel, légumes de saison", price: 18000, category: "Plats Principaux", imageUrl: img("photo-1559737558-2f5a35f4523b"), available: true, badges: ["Signature du Chef"] },
  { id: "p2", name: "Filet de poisson sauce provençale", description: "Poisson frais du jour, tomates, herbes", price: 6500, category: "Plats Principaux", imageUrl: img("photo-1535140728325-a4d3707eee94"), available: true },
  { id: "p3", name: "Côte de bœuf grillée", description: "Pour 2 personnes, accompagnement au choix", price: 22000, category: "Plats Principaux", imageUrl: img("photo-1558030006-450675393462"), available: true, badges: ["Signature du Chef"] },
  { id: "p4", name: "Poulet rôti aux herbes de Provence", description: "Volaille fermière, pommes grenailles", price: 5500, category: "Plats Principaux", imageUrl: img("photo-1598103442097-8b74394b95c6"), available: true },
  { id: "p5", name: "Magret de canard sauce orange", description: "Magret rosé, sauce à l'orange, gratin", price: 8500, category: "Plats Principaux", imageUrl: img("photo-1544025162-d76694265947"), available: true },
  { id: "p6", name: "Brochette mixte grillée", description: "Bœuf, poulet, légumes grillés", price: 6000, category: "Plats Principaux", imageUrl: img("photo-1529193591184-b1d58069ecdd"), available: true },

  // Pizzas
  { id: "pz1", name: "Margherita", description: "Tomate, mozzarella, basilic frais", price: 3500, category: "Pizzas", imageUrl: img("photo-1604068549290-dea0e4a305ca"), available: true, badges: ["Végétarien"], ingredients: "Sauce tomate, mozzarella di bufala, basilic, huile d'olive" },
  { id: "pz2", name: "Quattro Formaggi", description: "Mozzarella, gorgonzola, parmesan, chèvre", price: 4500, category: "Pizzas", imageUrl: img("photo-1574071318508-1cdbab80d002"), available: true, badges: ["Végétarien"], ingredients: "Mozzarella, gorgonzola, parmesan, chèvre" },
  { id: "pz3", name: "Reine", description: "Jambon, champignons, mozzarella", price: 4000, category: "Pizzas", imageUrl: img("photo-1565299624946-b28f40a0ae38"), available: true, ingredients: "Jambon, champignons de Paris, mozzarella" },
  { id: "pz4", name: "Pizza Philipat", description: "Chèvre, miel, roquette, noix", price: 5000, category: "Pizzas", imageUrl: img("photo-1513104890138-7c749659a591"), available: true, badges: ["Signature du Chef"], pairing: "Spritz Aperol", ingredients: "Chèvre, miel, roquette, noix" },
  { id: "pz5", name: "Pepperoni", description: "Pepperoni, mozzarella, sauce tomate épicée", price: 4200, category: "Pizzas", imageUrl: img("photo-1628840042765-356cda07504e"), available: true, ingredients: "Pepperoni, mozzarella, sauce tomate" },
  { id: "pz6", name: "Calzone jambon-fromage", description: "Pizza repliée, jambon, mozzarella, ricotta", price: 4500, category: "Pizzas", imageUrl: img("photo-1571066811602-716837d681de"), available: true },
  { id: "pz7", name: "Pizza fruits de mer", description: "Crevettes, calamars, moules, ail", price: 5500, category: "Pizzas", imageUrl: img("photo-1593504049359-74330189a345"), available: true, badges: ["Populaire"] },

  // Pâtes
  { id: "pa1", name: "Pâtes carbonara", description: "Pancetta, œuf, parmesan, poivre", price: 3800, category: "Pâtes", imageUrl: img("photo-1612874742237-6526221588e3"), available: true },
  { id: "pa2", name: "Tagliatelles bolognaise", description: "Sauce bolognaise maison mijotée 4h", price: 3800, category: "Pâtes", imageUrl: img("photo-1551183053-bf91a1d81141"), available: true },
  { id: "pa3", name: "Linguines aux fruits de mer", description: "Crevettes, moules, calamars, tomate", price: 5000, category: "Pâtes", imageUrl: img("photo-1473093226795-af9932fe5856"), available: true },
  { id: "pa4", name: "Gnocchi sauce tomate basilic", description: "Gnocchi maison, sauce tomate, basilic", price: 3500, category: "Pâtes", imageUrl: img("photo-1587740908075-9e245311b06b"), available: true, badges: ["Végétarien"] },

  // Desserts
  { id: "d1", name: "Tiramisu maison", description: "Mascarpone, café, cacao, biscuits", price: 2000, category: "Desserts", imageUrl: img("photo-1571877227200-a0d98ea607e9"), available: true, badges: ["Populaire"] },
  { id: "d2", name: "Crème brûlée", description: "Crème vanille, caramel craquant", price: 1800, category: "Desserts", imageUrl: img("photo-1470124182917-cc6e71b22ecc"), available: true },
  { id: "d3", name: "Fondant au chocolat", description: "Cœur coulant, glace vanille", price: 2200, category: "Desserts", imageUrl: img("photo-1606313564200-e75d5e30476c"), available: true },
  { id: "d4", name: "Mousse au chocolat", description: "Chocolat noir, texture aérienne", price: 1800, category: "Desserts", imageUrl: img("photo-1541783245831-57d6fb0926d3"), available: true },
  { id: "d5", name: "Profiteroles", description: "Choux, glace vanille, chocolat chaud", price: 2500, category: "Desserts", imageUrl: img("photo-1488477181946-6428a0291777"), available: true },

  // Cocktails
  { id: "c1", name: "Philipat Sunset", description: "Rhum, fruits de la passion, gingembre", price: 3500, category: "Cocktails", imageUrl: img("photo-1551024506-0bccd828d307"), available: true, badges: ["Signature du Chef"] },
  { id: "c2", name: "Green Garden", description: "Gin, concombre, basilic, citron vert", price: 3500, category: "Cocktails", imageUrl: img("photo-1587223962930-cb7f31384c19"), available: true },
  { id: "c3", name: "Lomé Mule", description: "Vodka, gingembre, citron vert", price: 3200, category: "Cocktails", imageUrl: img("photo-1514362545857-3bc16c4c7d1b"), available: true },
  { id: "c4", name: "Mojito Classique", description: "Rhum blanc, menthe, citron vert, sucre", price: 3000, category: "Cocktails", imageUrl: img("photo-1551538827-9c037cb4f32a"), available: true },
  { id: "c5", name: "Spritz Aperol", description: "Aperol, prosecco, eau gazeuse, orange", price: 3500, category: "Cocktails", imageUrl: img("photo-1560512823-829485b8bf24"), available: true, badges: ["Populaire"] },

  // Vins
  { id: "v1", name: "Vin rouge au verre", description: "Sélection du sommelier", price: 2500, category: "Vins", imageUrl: img("photo-1510812431401-41d2bd2722f3"), available: true },
  { id: "v2", name: "Vin blanc au verre", description: "Sélection du sommelier", price: 2500, category: "Vins", imageUrl: img("photo-1566995541428-f2cba88e6b04"), available: true },
  { id: "v3", name: "Vin rosé au verre", description: "Sélection du sommelier", price: 2500, category: "Vins", imageUrl: img("photo-1558346547-4439467bd1d5"), available: true },
  { id: "v4", name: "Bouteille de vin", description: "Carte des vins disponible sur demande", price: 18000, category: "Vins", imageUrl: img("photo-1553361371-9b22f78e8b1d"), available: true },

  // Bières
  { id: "b1", name: "Bière pression", description: "25cl, blonde fraîche", price: 1500, category: "Bières", imageUrl: img("photo-1535958636474-b021ee887b13"), available: true },
  { id: "b2", name: "Bière bouteille", description: "33cl, sélection variée", price: 1200, category: "Bières", imageUrl: img("photo-1608270586620-248524c67de9"), available: true },

  // Softs
  { id: "s1", name: "Jus d'ananas frais", description: "Pressé minute", price: 1500, category: "Softs", imageUrl: img("photo-1546173159-315724a31696"), available: true },
  { id: "s2", name: "Jus gingembre-citron", description: "Frais et tonifiant", price: 1500, category: "Softs", imageUrl: img("photo-1497534446932-c925b458314e"), available: true },
  { id: "s3", name: "Eau minérale (50cl)", description: "Plate ou gazeuse", price: 500, category: "Softs", imageUrl: img("photo-1564419320461-6870880221ad"), available: true },
  { id: "s4", name: "Limonade maison", description: "Citron, menthe, eau gazeuse", price: 1800, category: "Softs", imageUrl: img("photo-1556679343-c7306c1976bc"), available: true },
];

export const GALLERY_IMAGES = [
  { src: img("photo-1414235077428-338989a2e8c0", 1200), category: "Restaurant" },
  { src: img("photo-1555396273-367ea4eb4db5", 1200), category: "Pizzeria" },
  { src: img("photo-1551024506-0bccd828d307", 1200), category: "Bar" },
  { src: img("photo-1559339352-11d035aa65de", 1200), category: "Terrasse" },
  { src: img("photo-1559737558-2f5a35f4523b", 1200), category: "Plats" },
  { src: img("photo-1546833999-b9f581a1996d", 1200), category: "Restaurant" },
  { src: img("photo-1571066811602-716837d681de", 1200), category: "Pizzeria" },
  { src: img("photo-1470337458703-46ad1756a187", 1200), category: "Bar" },
  { src: img("photo-1564759191992-d80c4b1f7b1f", 1200), category: "Terrasse" },
  { src: img("photo-1414235077428-338989a2e8c0", 1200), category: "Plats" },
  { src: img("photo-1600891964092-4316c288032e", 1200), category: "Plats" },
  { src: img("photo-1559925393-8be0ec4767c8", 1200), category: "Restaurant" },
];
