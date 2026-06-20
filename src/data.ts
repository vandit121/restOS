import { MenuItem, RestaurantTable } from './types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'ಉಜಿ ಮಚ್ಚಾ ಲ್ಯಾಟೆ',
    englishName: 'Ceremonial Uji Matcha Latte',
    description: 'Whisked organic stone-ground Uji matcha pulled with silky, velvety textured steaming milk and lightly sweetened with organic cane syrup.',
    price: 8.5,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80',
    tags: ['Organic', 'Ceremonial', 'Popular'],
    isPopular: true
  },
  {
    id: 'm2',
    name: 'ಚೆರ್ರಿ ಹೂವಿನ ಚಹಾ',
    englishName: 'Sakura Petal Sencha',
    description: 'Boutique single-origin green tea leaves handpicked from Shizuoka, infused with salted, preserved cherry blossom petals from Yoshino.',
    price: 7.0,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80',
    tags: ['Floral', 'Specialty']
  },
  {
    id: 'm3',
    name: 'ಹೋಜಿಚಾ ಲ್ಯಾಟೆ',
    englishName: 'Roasted Hojicha Oat Latte',
    description: 'Deeply roasted Japanese green tea featuring comforting notes of chocolate and roasted nuts, prepared with barista-grade oat milk.',
    price: 8.0,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=600&auto=format&fit=crop&q=80',
    tags: ['Decaf Option', 'Nuts Accent']
  },
  {
    id: 'm4',
    name: 'ಕಪ್ಪು ಎಳ್ಳು ಐಸ್ ಕ್ರೀಮ್',
    englishName: 'Kurogoma Golden Dango',
    description: 'Artisanal black sesame ice cream served with handcrafted sweet rice dango, organic kurogoma purée, and edible gold leaf decoration.',
    price: 11.0,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80',
    tags: ['Craft', 'Signature'],
    isPopular: true
  },
  {
    id: 'm5',
    name: 'ಚೆರ್ರಿ ಹೂವಿನ ಸಿಹಿ',
    englishName: 'Sakura Raindrop Cake',
    description: 'An elegant glass-like agar raindrop cake capturing a suspended pickled sakura blossom. Served with roasted kinako powder and rich brown sugar syrup.',
    price: 9.5,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=600&auto=format&fit=crop&q=80',
    tags: ['Gluten Free', 'Seasonal']
  },
  {
    id: 'm6',
    name: 'ಮೊಟ್ಟೆ ಸ್ಯಾಂಡ್‌ವಿಚ್',
    englishName: 'Classic Tamago Dashi Sando',
    description: 'Thick, fluffy Japanese style folded dashi omelette cushioned in cloud-like Shokupan milk bread with a touch of wasabi-infused premium spread.',
    price: 14.0,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80',
    tags: ['Comfort', 'Kyoto Classic'],
    isPopular: true
  },
  {
    id: 'm7',
    name: 'ಉನ್ನತ ದರ್ಜೆಯ ಈಲ್',
    englishName: 'Kyoto Unagi Kabayaki Bento',
    description: 'Charcoal-grilled premium fresh river eel glazed with an ancient sweet soy reductions sauce, served over steaming pearlescent Koshihikari rice.',
    price: 26.0,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&auto=format&fit=crop&q=80',
    tags: ['Premium', 'Deluxe']
  },
  {
    id: 'm8',
    name: 'ತಣ್ಣನೆಯ ಸೋಬಾ',
    englishName: 'Chilled Oroshi Soba Noodles',
    description: 'Buckwheat noodles chilled on bamboo, served with finely grated daikon radish, fresh ginger, micro scallions, and a light dashi dipping tsuyu.',
    price: 16.5,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80',
    tags: ['Refreshing', 'Locally Milled']
  },
  {
    id: 'm9',
    name: 'ಝೆನ್ ಬೊನ್ಸಾಯ್ ಸ್ಪೆಷಲ್',
    englishName: 'Zen Bonsai Wagashi Plate',
    description: 'Curated tasting board of three traditional Kyoto Wagashi representing earth, sky, and moss. Paired with a complementary small vessel of ceremonial matcha.',
    price: 18.0,
    category: 'specials',
    image: 'https://images.unsplash.com/photo-1542124508-cf1ac801314d?w=600&auto=format&fit=crop&q=80',
    tags: ['Limited Run', 'Artisanal'],
    isPopular: true
  }
];

export const INITIAL_TABLES: RestaurantTable[] = [
  { id: 1, name: 'Table 1 (Zen Garden)', status: 'empty', capacity: 2 },
  { id: 2, name: 'Table 2 (Sakura Window)', status: 'dining', capacity: 4 },
  { id: 3, name: 'Table 3 (Tatami Alcove)', status: 'empty', capacity: 6 },
  { id: 4, name: 'Table 4 (Engawa Porch)', status: 'ordering', capacity: 2 },
  { id: 5, name: 'Table 5 (Pine Canopy)', status: 'waiting', capacity: 4 },
  { id: 6, name: 'Table 6 (Bonsai Counter)', status: 'empty', capacity: 1 }
];

export const MONTHLY_TRENDS = [
  { name: 'Jan', revenue: 12400, bookings: 430 },
  { name: 'Feb', revenue: 14800, bookings: 512 },
  { name: 'Mar', revenue: 21200, bookings: 790 },
  { name: 'Apr', revenue: 29500, bookings: 1104 },
  { name: 'May', revenue: 25400, bookings: 940 },
  { name: 'Jun', revenue: 28900, bookings: 1050 }
];

export const HOURLY_HEAT_MAP = [
  { hour: '08am', orders: 12, value: 96 },
  { hour: '10am', orders: 34, value: 310 },
  { hour: '12pm', orders: 68, value: 980 },
  { hour: '02pm', orders: 45, value: 412 },
  { hour: '04pm', orders: 28, value: 240 },
  { hour: '06pm', orders: 85, value: 1890 },
  { hour: '08pm', orders: 90, value: 2150 },
  { hour: '10pm', orders: 20, value: 380 }
];
