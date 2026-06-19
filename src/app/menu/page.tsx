'use client';

import { useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { cn } from '@/lib/utils';

type Badge = 'vegetarian' | 'vegan' | 'gluten-free' | 'contains-nuts';
type Category = 'starters' | 'pasta' | 'mains' | 'desserts' | 'drinks';

interface MenuItem {
  id: number;
  name: string;
  category: Category;
  price: number;
  description: string;
  badges: Badge[];
}

const MENU_ITEMS: MenuItem[] = [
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

const FILTERS = [
  { key: 'all' as const, label: 'All' },
  { key: 'starters' as const, label: 'Starters' },
  { key: 'pasta' as const, label: 'Pasta' },
  { key: 'mains' as const, label: 'Mains' },
  { key: 'desserts' as const, label: 'Desserts' },
  { key: 'drinks' as const, label: 'Drinks' },
];

type FilterKey = 'all' | Category;

const BADGE_CONFIG: Record<Badge, { label: string; bg: string; text: string }> = {
  vegetarian: { label: '🌱 Vegetarian', bg: 'bg-[#ECFCE5]', text: 'text-[#2E7D32]' },
  vegan: { label: '🌱 Vegan', bg: 'bg-[#ECFCE5]', text: 'text-[#2E7D32]' },
  'gluten-free': { label: 'GF Gluten-Free', bg: 'bg-[#FFFDE7]', text: 'text-[#B45309]' },
  'contains-nuts': { label: '⚠️ Contains Nuts', bg: 'bg-[#FEE2E2]', text: 'text-[#C62828]' },
};

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filtered =
    activeFilter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-dvh flex flex-col bg-[#FDF8F0]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <div className="py-14 px-6 text-center border-b border-[#EDE5DB]">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4622D] font-medium mb-3">
            Bella Cucina
          </p>
          <h2 className="font-display text-5xl font-semibold text-[#2C2C2C] tracking-wide mb-4">
            Our Menu
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#C4622D]/25" />
            <span className="text-[9px] tracking-[0.25em] uppercase text-[#C4622D]/60">
              Est. 2018
            </span>
            <div className="h-px w-12 bg-[#C4622D]/25" />
          </div>
          <p className="text-[#8C7B6B] text-base italic font-display">
            Crafted with passion, served with pride
          </p>
        </div>

        {/* Sticky filter bar */}
        <div className="sticky top-0 z-10 bg-[#FDF8F0]/95 backdrop-blur-sm border-b border-[#EDE5DB] px-6 py-3.5">
          <div className="max-w-5xl mx-auto flex items-center gap-2 flex-wrap justify-center">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium',
                  activeFilter === key
                    ? 'bg-[#C4622D] text-white shadow-sm'
                    : 'bg-white border border-[#EDE5DB] text-[#8C7B6B] hover:border-[#C4622D]/40 hover:text-[#C4622D]',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu grid */}
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0EBE3] hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-[17px] font-medium text-[#2C2C2C] leading-snug">
                    {item.name}
                  </h3>
                  <span className="flex-shrink-0 text-[#C4622D] font-semibold text-sm">
                    ${item.price}
                  </span>
                </div>
                <p className="text-sm text-[#8C7B6B] leading-relaxed mb-3">{item.description}</p>
                {item.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.badges.map((badge) => (
                      <span
                        key={badge}
                        className={cn(
                          'text-[10px] px-2 py-0.5 rounded-full font-medium',
                          BADGE_CONFIG[badge].bg,
                          BADGE_CONFIG[badge].text,
                        )}
                      >
                        {BADGE_CONFIG[badge].label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-[#8C7B6B] py-16 text-sm">
              No items in this category.
            </p>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
