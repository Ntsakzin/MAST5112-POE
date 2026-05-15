export type MenuItem = {
  name: string;
  description: string;
  course: 'Starters' | 'Mains' | 'Dessert';
  price: number;
};