export type OrderStatus = 'New' | 'Preparing' | 'Ready' | 'Served';

export interface OrderItem {
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface TableOrder {
  number: string;
  status: OrderStatus;
  elapsedMinutes: number;
  guestCount: number;
  items: OrderItem[];
}

export type RestaurantTable =
  { number: string; status: 'free' } | { number: string; status: 'occupied'; order: TableOrder };

export const RESTAURANT_TABLES: RestaurantTable[] = [
  {
    number: '01',
    status: 'occupied',
    order: {
      number: '1048',
      status: 'Preparing',
      elapsedMinutes: 12,
      guestCount: 3,
      items: [
        { name: 'Paneer Tikka', quantity: 1, unitPrice: 289 },
        { name: 'Butter Naan', quantity: 2, unitPrice: 69 },
        { name: 'Paneer Butter Masala', quantity: 1, unitPrice: 329 },
      ],
    },
  },
  {
    number: '02',
    status: 'occupied',
    order: {
      number: '1049',
      status: 'New',
      elapsedMinutes: 3,
      guestCount: 2,
      items: [
        { name: 'Chicken Tikka', quantity: 1, unitPrice: 329 },
        { name: 'Chicken Biryani', quantity: 1, unitPrice: 349 },
        { name: 'Fresh Lime Soda', quantity: 1, unitPrice: 99 },
      ],
    },
  },
  {
    number: '03',
    status: 'occupied',
    order: {
      number: '1050',
      status: 'Ready',
      elapsedMinutes: 18,
      guestCount: 2,
      items: [
        { name: 'Dal Makhani', quantity: 1, unitPrice: 289 },
        { name: 'Jeera Rice', quantity: 1, unitPrice: 169 },
        { name: 'Gulab Jamun', quantity: 1, unitPrice: 119 },
      ],
    },
  },
  {
    number: '04',
    status: 'occupied',
    order: {
      number: '1051',
      status: 'Preparing',
      elapsedMinutes: 8,
      guestCount: 4,
      items: [
        { name: 'Hara Bhara Kebab', quantity: 2, unitPrice: 219 },
        { name: 'Butter Naan', quantity: 1, unitPrice: 69 },
      ],
    },
  },
  {
    number: '05',
    status: 'occupied',
    order: {
      number: '1052',
      status: 'Served',
      elapsedMinutes: 26,
      guestCount: 2,
      items: [
        { name: 'Paneer Tikka', quantity: 1, unitPrice: 289 },
        { name: 'Mango Lassi', quantity: 1, unitPrice: 149 },
      ],
    },
  },
  { number: '06', status: 'free' },
  { number: '07', status: 'free' },
  { number: '08', status: 'free' },
  { number: '09', status: 'free' },
  { number: '10', status: 'free' },
  { number: '11', status: 'free' },
  { number: '12', status: 'free' },
];
