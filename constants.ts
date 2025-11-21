import { MenuItem, MenuCategory } from './types';

export const APP_NAME = "Smile 'n' Bite";

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'contact', label: 'Contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Thalis
  {
    id: 't1',
    name: 'Unlimited Italian Thali',
    description: 'A feast of Italian favorites including pasta, pizza, garlic bread, and more. Unlimited servings.',
    price: 363,
    category: 'thalis',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=800'
  },
  {
    id: 't2',
    name: 'Unlimited Chinese Thali',
    description: 'An endless journey of Chinese flavors including noodles, manchurian, fried rice, and soups.',
    price: 363,
    category: 'thalis',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800'
  },

  // Sandwiches
  {
    id: 's1',
    name: 'Cold Vegetable Cheese Sandwich',
    description: '2 pieces. Fresh vegetables layered with generous cheese served cold.',
    price: 85,
    category: 'sandwiches',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1553909489-cd47e3b4430f?auto=format&fit=crop&w=800'
  },
  {
    id: 's2',
    name: 'Paneer Tikka Sandwich',
    description: 'Spicy and savory paneer tikka filling grilled to perfection.',
    price: 150,
    category: 'sandwiches',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800'
  },
  {
    id: 's3',
    name: 'Grill Sandwich',
    description: 'Classic Mumbai style grill sandwich with special masala and veggies.',
    price: 130,
    category: 'sandwiches',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1619096237827-09a047659a78?auto=format&fit=crop&w=800'
  },

  // Fast Food
  {
    id: 'f1',
    name: 'Manchurian Dry',
    description: 'Crispy vegetable balls tossed in spicy, tangy, and savory sauces.',
    price: 170,
    category: 'fastfood',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1625398471602-db691dfc8103?auto=format&fit=crop&w=800'
  },
  {
    id: 'f2',
    name: 'Cheese French Fries',
    description: 'Golden crispy fries loaded with melted cheese.',
    price: 120,
    category: 'fastfood',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1585109649139-3668018951a7?auto=format&fit=crop&w=800'
  },
  {
    id: 'f3',
    name: 'Chinese Bhel',
    description: 'Crunchy fried noodles tossed with fresh veggies and schezwan sauce.',
    price: 140,
    category: 'fastfood',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1542355817-7b14b5b12784?auto=format&fit=crop&w=800'
  },

  // Mains
  {
    id: 'm1',
    name: 'Paneer Butter Masala',
    description: 'Soft paneer cubes in a rich, creamy, and buttery tomato gravy.',
    price: 230,
    category: 'mains',
    dietary: ['V', 'GF'],
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800'
  },
  {
    id: 'm2',
    name: 'Heart Shape Pizza',
    description: 'Special heart-shaped pizza topped with fresh veggies and mozzarella.',
    price: 250,
    category: 'mains',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1574126154517-d1e0d89e7344?auto=format&fit=crop&w=800'
  },

  // Desserts & Beverages
  {
    id: 'd1',
    name: 'Sizzling Brownie with Ice Cream',
    description: 'Hot brownie on a sizzling platter topped with vanilla ice cream and chocolate sauce.',
    price: 160,
    category: 'desserts',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1579922781610-d0703a2f5707?auto=format&fit=crop&w=800'
  },
  {
    id: 'b1',
    name: 'Cold Coffee',
    description: 'Rich and creamy cold brewed coffee blended to perfection.',
    price: 99,
    category: 'beverages',
    dietary: ['V'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800'
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'thalis', label: 'Unlimited Thalis', items: MENU_ITEMS.filter(i => i.category === 'thalis') },
  { id: 'mains', label: 'Main Course', items: MENU_ITEMS.filter(i => i.category === 'mains') },
  { id: 'sandwiches', label: 'Sandwiches', items: MENU_ITEMS.filter(i => i.category === 'sandwiches') },
  { id: 'fastfood', label: 'Fast Food', items: MENU_ITEMS.filter(i => i.category === 'fastfood') },
  { id: 'desserts', label: 'Desserts & Drinks', items: MENU_ITEMS.filter(i => ['desserts', 'beverages'].includes(i.category)) },
];