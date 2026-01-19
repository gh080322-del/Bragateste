
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category_name: string;
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface CategoryData {
  id: string;
  name: string;
}

export enum AppRoute {
  HOME = 'home',
  MENU = 'menu',
  HISTORY = 'history',
  CONTACT = 'contact',
  CHECKOUT = 'checkout'
}
