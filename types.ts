export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'thalis' | 'sandwiches' | 'fastfood' | 'mains' | 'desserts' | 'beverages';
  image?: string;
  dietary?: string[]; // e.g., ['GF', 'V']
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState = 'home' | 'menu' | 'reviews' | 'reservations' | 'contact';