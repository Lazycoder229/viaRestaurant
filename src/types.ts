export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Main Dishes' | 'Beverages' | 'Specials';
  image?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Main Dishes
  {
    id: 'm1',
    name: 'Adobo sa Gata',
    description: 'Classic Filipino chicken and pork adobo cooked in rich coconut milk and spices.',
    price: 350,
    category: 'Main Dishes',
  },
  {
    id: 'm2',
    name: 'Grilled Blue Marlin',
    description: 'Freshly caught Blue Marlin grilled to perfection, served with lemon butter sauce.',
    price: 480,
    category: 'Main Dishes',
  },
  {
    id: 'm3',
    name: 'Beef Salpicao',
    description: 'Tender beef cubes sautéed in garlic, olive oil, and Worcestershire sauce.',
    price: 520,
    category: 'Main Dishes',
  },
  {
    id: 'm4',
    name: 'Crispy Pata',
    description: 'Deep-fried pork knuckle served with a soy-vinegar dipping sauce.',
    price: 850,
    category: 'Main Dishes',
  },
  // Beverages
  {
    id: 'b1',
    name: 'Fresh Buko Juice',
    description: 'Refreshing young coconut water served in its shell.',
    price: 95,
    category: 'Beverages',
  },
  {
    id: 'b2',
    name: 'Calamansi Juice',
    description: 'Freshly squeezed local lime juice, served hot or cold.',
    price: 75,
    category: 'Beverages',
  },
  {
    id: 'b3',
    name: 'Mango Shake',
    description: 'Creamy shake made with sweet ripe Philippine mangoes.',
    price: 120,
    category: 'Beverages',
  },
  // Specials
  {
    id: 's1',
    name: 'Via Signature Platter',
    description: 'A grand selection of our best-selling grilled meats and seafood.',
    price: 1200,
    category: 'Specials',
  },
  {
    id: 's2',
    name: 'Seafood Paella',
    description: 'Spanish-inspired rice dish loaded with shrimp, mussels, and squid.',
    price: 650,
    category: 'Specials',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Kim Joward Fabul',
    rating: 5,
    comment: 'Beautiful',
    date: '2 months ago',
  },
  {
    id: 'r2',
    author: 'Maria Santos',
    rating: 5,
    comment: 'The ambiance is perfect for family dinners. The Adobo sa Gata is a must-try!',
    date: '1 month ago',
  },
  {
    id: 'r3',
    author: 'John Doe',
    rating: 5,
    comment: 'Excellent service and the food quality is top-notch. Best place in Calapan!',
    date: '3 weeks ago',
  },
];
