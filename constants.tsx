
import { MenuItem } from './types';

// Fix: Changed type from Category[] to string[] as Category is not defined in types.ts
export const CATEGORIES: string[] = ['Burgers', 'Pizza', 'Massas', 'Sobremesas', 'Bebidas'];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Burger Supreme',
    description: 'Pão brioche, blend de 180g, queijo cheddar derretido, cebola caramelizada e bacon crocante.',
    price: 34.90,
    // Fix: Changed property name from 'category' to 'category_name' to match MenuItem interface
    category_name: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Pizza Margherita',
    description: 'Molho de tomate artesanal, muçarela premium, manjericão fresco e azeite trufado.',
    price: 52.00,
    // Fix: Changed property name from 'category' to 'category_name' to match MenuItem interface
    category_name: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Fettuccine Alfredo',
    description: 'Massa fresca ao molho de queijo parmesão e manteiga noisette.',
    price: 45.90,
    // Fix: Changed property name from 'category' to 'category_name' to match MenuItem interface
    category_name: 'Massas',
    image: 'https://images.unsplash.com/photo-1645112481338-3560e9fd731f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Cheesecake de Frutas Vermelhas',
    description: 'Base de biscoito amanteigado, creme de queijo leve e calda artesanal de frutas.',
    price: 22.00,
    // Fix: Changed property name from 'category' to 'category_name' to match MenuItem interface
    category_name: 'Sobremesas',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Limonada Suíça',
    description: 'Limões frescos, leite condensado e muito gelo.',
    price: 12.50,
    // Fix: Changed property name from 'category' to 'category_name' to match MenuItem interface
    category_name: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Smash Bacon',
    description: 'Dois blends de 90g, muito queijo e bacon em dobro.',
    price: 29.90,
    // Fix: Changed property name from 'category' to 'category_name' to match MenuItem interface
    category_name: 'Burgers',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  }
];
