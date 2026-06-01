export type Badge = "Signature du Chef" | "Populaire" | "Végétarien" | "Spécial du jour";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  badges?: Badge[];
  available: boolean;
  pairing?: string;
  ingredients?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  note?: string;
}

export type OrderStatus = "Pending" | "Confirmed" | "Ready" | "Served";

export interface Order {
  id: string;
  table: string;
  sessionId: string;
  items: CartItem[];
  total: number;
  time: string;
  status: OrderStatus;
  note?: string;
}

export interface QRSession {
  tableNumber: string;
  sessionId: string;
  startedAt: string;
}
