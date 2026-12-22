// Single source of truth for the Bella Cucina menu.
// The /menu page renders MENU_ITEMS and the chatbot knowledge base is generated from the same list.

export type Badge = 'vegetarian' | 'vegan' | 'gluten-free' | 'contains-nuts';
export type Category = 'starters' | 'pasta' | 'mains' | 'desserts' | 'drinks';

export interface MenuItem {
  id: number;
  name: string;
  category: Category;
  price: number;
  description: string;
  badges: Badge[];
}

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 1,
    name: 'Bruschetta al Pomodoro',
    category: 'starters',
    price: 12,
    description: 'Grilled sourdough topped with vine-ripened tomatoes, fresh basil, and extra-virgin olive oil from Puglia.',
    badges: ['vegan', 'gluten-free'],
  },
  {
    id: 2,
    name: 'Burrata e Prosciutto',
    category: 'starters',
    price: 16,
    description: 'Fresh burrata with 24-month aged Parma prosciutto, heirloom tomatoes, and aged balsamic reduction.',
    badges: [],
  },
  {
    id: 3,
    name: 'Fritto Misto',
    category: 'starters',
    price: 14,
    description: 'Lightly fried calamari, shrimp, and seasonal vegetables served with house-made lemon aioli.',
    badges: [],
  },

  // Pasta
  {
    id: 4,
    name: 'Cacio e Pepe',
    category: 'pasta',
    price: 22,
    description: 'Hand-rolled tonnarelli with aged Pecorino Romano and freshly cracked black pepper. A Roman classic.',
    badges: ['vegetarian'],
  },
  {
    id: 5,
    name: 'Spaghetti alla Carbonara',
    category: 'pasta',
    price: 24,
    description: 'Spaghetti with guanciale, egg yolk, Pecorino Romano, and black pepper. No cream — ever.',
    badges: [],
  },
  {
    id: 6,
    name: 'Truffle Ricotta Ravioli',
    category: 'pasta',
    price: 28,
    description: 'Handmade ravioli filled with ricotta and pine nuts, finished with black truffle shavings and brown butter.',
    badges: ['contains-nuts'],
  },

  // Mains
  {
    id: 7,
    name: 'Branzino al Forno',
    category: 'mains',
    price: 34,
    description: 'Whole roasted Mediterranean sea bass with capers, olives, cherry tomatoes, and a drizzle of olive oil.',
    badges: ['gluten-free'],
  },
  {
    id: 8,
    name: 'Osso Buco alla Milanese',
    category: 'mains',
    price: 42,
    description: 'Slow-braised veal shank with gremolata, served over saffron risotto. The pride of Milan.',
    badges: ['gluten-free'],
  },
  {
    id: 9,
    name: 'Pollo alla Parmigiana',
    category: 'mains',
    price: 28,
    description: 'Free-range chicken breast with San Marzano tomato sauce, buffalo mozzarella, and fresh basil.',
    badges: [],
  },

  // Desserts
  {
    id: 10,
    name: 'Tiramisu Classico',
    category: 'desserts',
    price: 10,
    description: 'House-made tiramisu with Savoiardi, double espresso, Mascarpone cream, and a dusting of cocoa.',
    badges: ['vegetarian'],
  },
  {
    id: 11,
    name: 'Panna Cotta al Caramello',
    category: 'desserts',
    price: 9,
    description: 'Silky vanilla bean panna cotta with salted caramel sauce and seasonal berries.',
    badges: ['gluten-free', 'vegetarian'],
  },

  // Drinks
  {
    id: 12,
    name: 'House Red Wine',
    category: 'drinks',
    price: 12,
    description: "Curated from our Italian cellar — ask your server for today's pour from our 300-label list.",
    badges: ['vegan', 'gluten-free'],
  },
  {
    id: 13,
    name: 'House White Wine',
    category: 'drinks',
    price: 11,
    description: "Light and crisp — our sommelier's white pour of the week, sourced from Northern Italy.",
    badges: ['vegan', 'gluten-free'],
  },
  {
    id: 14,
    name: 'Aperol Spritz',
    category: 'drinks',
    price: 14,
    description: 'Aperol, Prosecco, a splash of soda, and a fresh orange slice. The Italian aperitivo.',
    badges: ['vegan', 'gluten-free'],
  },
  {
    id: 15,
    name: 'San Pellegrino',
    category: 'drinks',
    price: 5,
    description: 'Sparkling natural mineral water from the Italian Alps. Still water also available.',
    badges: ['vegan', 'gluten-free'],
  },
  {
    id: 16,
    name: 'Fresh Lemonade',
    category: 'drinks',
    price: 6,
    description: 'House-squeezed lemon juice with fresh mint, cane sugar, and sparkling water.',
    badges: ['vegan', 'gluten-free'],
  },
];

const CATEGORY_LABELS: Record<Category, string> = {
  starters: 'Antipasti (starters)',
  pasta: 'Pasta',
  mains: 'Main courses (secondi)',
  desserts: 'Desserts (dolci)',
  drinks: 'Drinks',
};

const BADGE_TEXT: Record<Badge, string> = {
  vegetarian: 'vegetarian',
  vegan: 'vegan',
  'gluten-free': 'gluten-free',
  'contains-nuts': 'contains nuts',
};

/** Knowledge-base chunks for the menu, generated from MENU_ITEMS so the website and the chatbot agree. */
export function buildMenuChunks(): string[] {
  const order: Category[] = ['starters', 'pasta', 'mains', 'desserts', 'drinks'];
  const chunks = order.map((cat) => {
    const items = MENU_ITEMS.filter((i) => i.category === cat)
      .map((i) => {
        const tags = i.badges.length ? ` [${i.badges.map((b) => BADGE_TEXT[b]).join(', ')}]` : '';
        return `${i.name} — ${i.description} ($${i.price})${tags}`;
      })
      .join(' ');
    return `Bella Cucina menu, ${CATEGORY_LABELS[cat]}: ${items}`;
  });

  const dietary = (tag: Badge) =>
    MENU_ITEMS.filter((i) => i.badges.includes(tag))
      .map((i) => i.name)
      .join(', ');

  chunks.push(
    `Bella Cucina menu dietary labels (from the current menu). Vegetarian: ${dietary('vegetarian')}. Vegan: ${dietary('vegan')}. Gluten-free: ${dietary('gluten-free')}. Contains nuts: ${dietary('contains-nuts')}. Gluten-free pasta substitutes are available for most pasta dishes (+ $4 surcharge). The kitchen has separate preparation areas for allergen-sensitive dishes when notified in advance. We accommodate nut, shellfish, and dairy restrictions, so please inform us when reserving. For anything not labelled here, please call (212) 555-0184.`,
  );
  return chunks;
}
