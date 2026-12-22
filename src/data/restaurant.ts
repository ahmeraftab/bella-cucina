import { buildMenuChunks } from './menu';

const generalChunks: string[] = [
  // — OVERVIEW —
  `Bella Cucina is an upscale Italian restaurant in the heart of Manhattan, New York, opened in 2018. We celebrate authentic regional Italian cooking — drawing from the traditions of Bologna, Florence, and Sicily — elevated with the finest imported ingredients and locally-sourced seasonal produce. Bella Cucina has become a celebrated destination for romantic dinners, business lunches, and special occasions. Phone: (212) 555-0184. Address: 142 West 56th Street, Manhattan, NY 10019.`,

  // — LOCATION & TRANSIT —
  `Bella Cucina is located at 142 West 56th Street in Midtown Manhattan, steps from Carnegie Hall and Central Park. Easily accessible via the N, Q, R, W subway lines at 57th Street station, or the 1 train at 50th Street station. For parking, the garage at 153 West 57th Street charges approximately $30–45 for three hours. Street parking is available on 56th and 57th Streets. Valet parking is not offered.`,

  // — HOURS —
  `Bella Cucina lunch hours: Tuesday through Friday, 12:00 PM to 2:30 PM. Dinner hours: Monday through Sunday, 5:30 PM to 10:30 PM — last seating at 10:00 PM. The bar opens at 5:00 PM on weekdays and 4:00 PM on weekends. We are closed on major holidays: Thanksgiving, Christmas Day, and New Year's Day.`,

  // — RESERVATIONS —
  `Reservations can be made by phone at (212) 555-0184, online at our website, or by email at reservations@bellacucina-nyc.com. We accept bookings up to 60 days in advance. For parties of 6 or more, please call directly. Walk-ins are welcome based on availability. Reservations are held for 15 minutes past the booking time. Cancellations must be made at least 24 hours in advance to avoid a $25 per person cancellation fee.`,

  // — WINE —
  `Bella Cucina has an Italian wine list of over 300 labels curated by sommelier Marco Ferrara, specializing in Barolo, Brunello di Montalcino, Amarone, and Prosecco. House pours and drinks with prices are listed on the menu.`,

  // — PRIVATE DINING —
  `Bella Cucina offers private dining in "Il Salotto," seating up to 22 guests with a separate entrance and original artwork. A semi-private area accommodates 30–40 guests for cocktail receptions or seated dinners. Prix-fixe menus for private events start at $95 per person (3 courses) and $135 per person (5 courses). Full restaurant buyout is available. Our events team coordinates florals, custom menus, sommelier wine pairings, and entertainment. Contact events@bellacucina-nyc.com to begin planning.`,

  // — CHEF & PHILOSOPHY —
  `Bella Cucina is led by Executive Chef Marco Conti, born and raised in Bologna. He trained under acclaimed chefs in Florence and Milan before bringing his craft to New York. His philosophy is "la cucina della nonna" — grandmother's cooking — elevated with modern technique. He sources directly from Italian artisan producers: 24-month Parmigiano from Reggio Emilia, extra-virgin olive oil from Puglia, hand-harvested sea salt from Trapani, and Carnaroli rice from the Po Valley.`,

  // — ATMOSPHERE & DRESS CODE —
  `Bella Cucina features three distinct spaces: a main dining room with warm amber lighting and exposed brick, an intimate marble-topped bar, and a semi-private terrace open April through October (seats 20, requires advance booking). Smart casual to business casual dress is requested — no athletic wear, caps, or flip-flops. Business attire is appreciated on weekend evenings. Children are welcome during lunch and dinner until 8:00 PM. High chairs and a simplified children's menu are available.`,

  // — SPECIAL OCCASIONS & GIFTS —
  `For birthdays, anniversaries, and proposals, please inform us when reserving — we arrange special plating, custom dessert inscriptions, and complimentary Prosecco. Bella Cucina gift cards are available in any amount ($50 minimum) and never expire. The La Famiglia Club loyalty program earns points redeemable for complimentary courses, wine pairings, and priority reservations. For accessibility, the restaurant has a step-free entrance, accessible restrooms, and accommodating seating. Mobility aids can be stored with coat check.`,
];

export const knowledgeChunks: string[] = [
  ...generalChunks.slice(0, 4),
  ...buildMenuChunks(),
  ...generalChunks.slice(4),
];
