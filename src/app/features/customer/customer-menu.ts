import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface MenuEntry {
  name: string;
  price: number;
  description: string;
}

interface MenuGroup {
  id: string;
  label: string;
  images: string[];
  entries: MenuEntry[];
}

export interface MenuCategory {
  id: string;
  label: string;
  count: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

interface CartLine {
  item: MenuItem;
  quantity: number;
}

const imageUrl = (photoId: string): string =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=640&q=80`;

const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'starters',
    label: 'Starters',
    images: [
      imageUrl('photo-1601050690597-df0568f70950'),
      imageUrl('photo-1603894584373-5ac82b2ae398'),
      imageUrl('photo-1547592180-85f173990554'),
    ],
    entries: [
      {
        name: 'Paneer Tikka',
        price: 289,
        description: 'Smoky paneer, hung curd, and house spices.',
      },
      {
        name: 'Hara Bhara Kebab',
        price: 219,
        description: 'Spinach and green pea patties with mint chutney.',
      },
      {
        name: 'Veg Seekh Kebab',
        price: 249,
        description: 'Char-grilled vegetables with a gentle spice.',
      },
      {
        name: 'Tandoori Mushroom',
        price: 269,
        description: 'Mushrooms marinated in a creamy tandoori masala.',
      },
      {
        name: 'Crispy Corn',
        price: 199,
        description: 'Golden corn tossed with chilli, herbs, and lime.',
      },
      {
        name: 'Dahi ke Kebab',
        price: 239,
        description: 'Soft hung-curd kebabs with a crisp golden crust.',
      },
      {
        name: 'Chilli Paneer',
        price: 279,
        description: 'Paneer, peppers, and spring onion in a tangy sauce.',
      },
      {
        name: 'Aloo Tikki Chaat',
        price: 179,
        description: 'Crisp potato patties, yoghurt, and sweet chutneys.',
      },
      {
        name: 'Onion Pakora',
        price: 159,
        description: 'Crunchy onion fritters with a spiced gram-flour coat.',
      },
      {
        name: 'Chicken Tikka',
        price: 329,
        description: 'Tandoor-roasted chicken with lemon and mint.',
      },
    ],
  },
  {
    id: 'mains',
    label: 'Main course',
    images: [
      imageUrl('photo-1565557623262-b51c2513a641'),
      imageUrl('photo-1603894584373-5ac82b2ae398'),
      imageUrl('photo-1626777552726-4a6b54c97e46'),
    ],
    entries: [
      {
        name: 'Paneer Butter Masala',
        price: 329,
        description: 'Paneer in a silky tomato and cashew gravy.',
      },
      {
        name: 'Dal Makhani',
        price: 289,
        description: 'Slow-cooked black lentils finished with cream.',
      },
      {
        name: 'Kadai Paneer',
        price: 319,
        description: 'Paneer and peppers in freshly ground kadai masala.',
      },
      {
        name: 'Chole Masala',
        price: 259,
        description: 'Punjabi chickpeas simmered with warming spices.',
      },
      {
        name: 'Veg Korma',
        price: 299,
        description: 'Seasonal vegetables in a delicately spiced sauce.',
      },
      {
        name: 'Palak Paneer',
        price: 309,
        description: 'Soft paneer folded into a smooth spinach gravy.',
      },
      {
        name: 'Butter Chicken',
        price: 389,
        description: 'Tandoori chicken in a rich, mellow tomato gravy.',
      },
      {
        name: 'Chicken Tikka Masala',
        price: 379,
        description: 'Charred chicken tikka in a spiced masala sauce.',
      },
      {
        name: 'Mutton Rogan Josh',
        price: 429,
        description: 'Tender mutton slow-cooked with Kashmiri spices.',
      },
      {
        name: 'Malai Kofta',
        price: 329,
        description: 'Soft paneer koftas in a creamy, mild gravy.',
      },
    ],
  },
  {
    id: 'breads-rice',
    label: 'Breads & Rice',
    images: [
      imageUrl('photo-1626777552726-4a6b54c97e46'),
      imageUrl('photo-1565557623262-b51c2513a641'),
      imageUrl('photo-1603894584373-5ac82b2ae398'),
    ],
    entries: [
      {
        name: 'Butter Naan',
        price: 69,
        description: 'Soft tandoor-baked naan brushed with butter.',
      },
      {
        name: 'Garlic Naan',
        price: 89,
        description: 'Tandoor-baked naan with garlic and fresh coriander.',
      },
      { name: 'Tandoori Roti', price: 49, description: 'Whole-wheat roti baked in the clay oven.' },
      {
        name: 'Laccha Paratha',
        price: 79,
        description: 'Flaky layered paratha, cooked golden on the tawa.',
      },
      {
        name: 'Steamed Basmati Rice',
        price: 149,
        description: 'Long-grain basmati rice, steamed until fluffy.',
      },
      { name: 'Jeera Rice', price: 169, description: 'Basmati rice tempered with cumin and ghee.' },
      {
        name: 'Veg Biryani',
        price: 279,
        description: 'Fragrant basmati layered with vegetables and herbs.',
      },
      {
        name: 'Chicken Biryani',
        price: 349,
        description: 'Aromatic dum biryani with tender chicken.',
      },
      {
        name: 'Peas Pulao',
        price: 199,
        description: 'Lightly spiced basmati rice with green peas.',
      },
      {
        name: 'Paneer Kulcha',
        price: 119,
        description: 'Soft leavened bread stuffed with spiced paneer.',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    images: [
      imageUrl('photo-1578985545062-69928b1d9587'),
      imageUrl('photo-1606313564200-e75d5e30476c'),
      imageUrl('photo-1551024506-0bccd828d307'),
    ],
    entries: [
      {
        name: 'Gulab Jamun',
        price: 119,
        description: 'Warm milk dumplings soaked in cardamom syrup.',
      },
      { name: 'Rasmalai', price: 149, description: 'Soft chenna patties in chilled saffron milk.' },
      {
        name: 'Gajar ka Halwa',
        price: 159,
        description: 'Slow-cooked carrot pudding with nuts and ghee.',
      },
      { name: 'Malai Kulfi', price: 129, description: 'Creamy traditional kulfi with pistachio.' },
      {
        name: 'Moong Dal Halwa',
        price: 169,
        description: 'Rich lentil halwa finished with almonds.',
      },
      {
        name: 'Kesar Pista Phirni',
        price: 139,
        description: 'Chilled ground-rice pudding with saffron and pistachio.',
      },
      {
        name: 'Rabri Jalebi',
        price: 179,
        description: 'Crisp syrupy jalebi served with creamy rabri.',
      },
      {
        name: 'Chocolate Brownie',
        price: 189,
        description: 'Fudgy chocolate brownie with a crisp top.',
      },
      {
        name: 'Mango Cheesecake',
        price: 219,
        description: 'Creamy cheesecake with a bright mango finish.',
      },
      {
        name: 'Coconut Ladoo',
        price: 99,
        description: 'Soft coconut bites with a hint of cardamom.',
      },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    images: [
      imageUrl('photo-1544145945-f90425340c7e'),
      imageUrl('photo-1513558161293-cdaf765edfd4'),
      imageUrl('photo-1556679343-c7306c1976bc'),
    ],
    entries: [
      {
        name: 'Masala Chai',
        price: 79,
        description: 'Freshly brewed tea with ginger and warming spices.',
      },
      {
        name: 'South Indian Filter Coffee',
        price: 99,
        description: 'Strong filter coffee with steamed milk.',
      },
      {
        name: 'Mango Lassi',
        price: 149,
        description: 'A chilled yoghurt drink blended with ripe mango.',
      },
      {
        name: 'Sweet Lassi',
        price: 119,
        description: 'Cool, creamy yoghurt sweetened just right.',
      },
      {
        name: 'Salted Lassi',
        price: 119,
        description: 'A refreshing savoury yoghurt drink with roasted cumin.',
      },
      {
        name: 'Fresh Lime Soda',
        price: 99,
        description: 'Fresh lime, soda, and your choice of sweet or salted.',
      },
      {
        name: 'Jaljeera',
        price: 89,
        description: 'Chilled lime and mint drink with roasted cumin.',
      },
      { name: 'Rose Sharbat', price: 109, description: 'A fragrant rose drink served chilled.' },
      {
        name: 'Cold Coffee',
        price: 159,
        description: 'Blended iced coffee topped with a little froth.',
      },
      { name: 'Bottled Water', price: 40, description: 'Chilled packaged drinking water.' },
    ],
  },
];

export const MENU_CATEGORIES: MenuCategory[] = MENU_GROUPS.map((group) => ({
  id: group.id,
  label: group.label,
  count: group.entries.length,
}));

export const MENU_ITEMS: MenuItem[] = MENU_GROUPS.flatMap((group) =>
  group.entries.map((entry, index) => ({
    id: `${group.id}-${index + 1}`,
    name: entry.name,
    category: group.label,
    price: entry.price,
    description: entry.description,
    image: group.images[index % group.images.length],
  })),
);

@Component({
  selector: 'app-customer-menu',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './customer-menu.html',
  styleUrl: './customer-menu.scss',
})
export class CustomerMenuComponent {
  readonly categories = MENU_CATEGORIES;
  readonly menuItems = MENU_ITEMS;
  readonly activeCategory = signal<string | null>(null);
  readonly searchQuery = signal('');
  readonly cartItems = signal<CartLine[]>([]);
  readonly mobileCartOpen = signal(false);

  readonly visibleItems = computed(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().trim().toLowerCase();

    if (!category) {
      return [];
    }

    return this.menuItems.filter((item) => {
      const matchesSearch =
        query.length === 0 ||
        `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query);

      return item.category === category && matchesSearch;
    });
  });

  readonly cartCount = computed(() =>
    this.cartItems().reduce((total, line) => total + line.quantity, 0),
  );

  readonly subtotal = computed(() =>
    this.cartItems().reduce((total, line) => total + line.item.price * line.quantity, 0),
  );

  selectCategory(category: string): void {
    this.activeCategory.set(category);
    this.searchQuery.set('');
  }

  addToCart(item: MenuItem): void {
    this.cartItems.update((lines) => {
      const existingLine = lines.find((line) => line.item.id === item.id);

      if (existingLine) {
        return lines.map((line) =>
          line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }

      return [...lines, { item, quantity: 1 }];
    });
  }

  removeFromCart(itemId: string): void {
    this.cartItems.update((lines) => {
      const existingLine = lines.find((line) => line.item.id === itemId);

      if (!existingLine) {
        return lines;
      }

      if (existingLine.quantity === 1) {
        return lines.filter((line) => line.item.id !== itemId);
      }

      return lines.map((line) =>
        line.item.id === itemId ? { ...line, quantity: line.quantity - 1 } : line,
      );
    });
  }

  quantityFor(itemId: string): number {
    return this.cartItems().find((line) => line.item.id === itemId)?.quantity ?? 0;
  }

  toggleMobileCart(): void {
    this.mobileCartOpen.update((isOpen) => !isOpen);
  }
}
