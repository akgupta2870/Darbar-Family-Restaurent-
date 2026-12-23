import { MenuItem, FoodCategory, FoodType, PortionOption } from '../types';

// Authentic food photography extracted directly from darbar final2.pdf + existing studio assets
import heroImgRaw from '../assets/images/hero_zaika_restaurant_1790844401677.jpg';
import butterChickenImgRaw from '../assets/images/food_butter_chicken_1790844412405.jpg';
import biryaniImgRaw from '../assets/images/food_dum_biryani_1790844424500.jpg';
import paneerTikkaImgRaw from '../assets/images/food_paneer_tikka_1790844435701.jpg';
import dalMakhaniImgRaw from '../assets/images/food_dal_makhani_1790844447225.jpg';
import darbarInteriorImgRaw from '../assets/images/darbar_fine_dining_interior_1790846695080.jpg';
import darbarFeastImgRaw from '../assets/images/darbar_family_feast_1790846708618.jpg';

import momosPdfRaw from '../assets/images/pdf/momos.jpg';
import pastaPdfRaw from '../assets/images/pdf/pasta.jpg';
import pizzaPdfRaw from '../assets/images/pdf/pizza.jpg';
import chineseVegPdfRaw from '../assets/images/pdf/chinese_veg.jpg';
import chineseChilliPdfRaw from '../assets/images/pdf/chinese_chilli.jpg';
import noodlesPdfRaw from '../assets/images/pdf/noodles.jpg';
import friedRicePdfRaw from '../assets/images/pdf/fried_rice.jpg';
import paneerCurryPdfRaw from '../assets/images/pdf/paneer_curry.jpg';
import chickenCurryPdfRaw from '../assets/images/pdf/chicken_curry.jpg';
import dalMakhaniPdfRaw from '../assets/images/pdf/dal_makhani_pdf.jpg';
import biryaniPdfRaw from '../assets/images/pdf/biryani_pdf.jpg';
import tandoorVegPdfRaw from '../assets/images/pdf/tandoor_veg.jpg';
import dessertBrowniePdfRaw from '../assets/images/pdf/dessert_brownie.jpg';
import sandwichPdfRaw from '../assets/images/pdf/sandwich.jpg';
import mandiAlfahamPdfRaw from '../assets/images/pdf/mandi_alfaham.jpg';
import mandiMuttonPdfRaw from '../assets/images/pdf/mandi_mutton.jpg';
import kababPlatter1PdfRaw from '../assets/images/pdf/kabab_platter_1.jpg';
import kababPlatter2PdfRaw from '../assets/images/pdf/kabab_platter_2.jpg';
import darbarLogoCoverRaw from '../assets/images/pdf/darbar_logo_cover.jpg';
import darbarCoffeeCupRaw from '../assets/images/pdf/darbar_coffee_cup.jpg';

const toSrc = (img: unknown): string => {
  if (typeof img === 'string') return img;
  if (img && typeof img === 'object' && 'src' in img) {
    return String((img as { src: string }).src);
  }
  return String(img);
};

export const IMAGES = {
  hero: toSrc(heroImgRaw),
  butterChicken: toSrc(butterChickenImgRaw),
  biryaniStudio: toSrc(biryaniImgRaw),
  paneerTikkaStudio: toSrc(paneerTikkaImgRaw),
  dalMakhaniStudio: toSrc(dalMakhaniImgRaw),
  interior: toSrc(darbarInteriorImgRaw),
  feast: toSrc(darbarFeastImgRaw),
  momos: toSrc(momosPdfRaw),
  pasta: toSrc(pastaPdfRaw),
  pizza: toSrc(pizzaPdfRaw),
  chineseVeg: toSrc(chineseVegPdfRaw),
  chineseChilli: toSrc(chineseChilliPdfRaw),
  noodles: toSrc(noodlesPdfRaw),
  friedRice: toSrc(friedRicePdfRaw),
  paneerCurry: toSrc(paneerCurryPdfRaw),
  chickenCurry: toSrc(chickenCurryPdfRaw),
  dalMakhaniPdf: toSrc(dalMakhaniPdfRaw),
  biryaniPdf: toSrc(biryaniPdfRaw),
  tandoorVeg: toSrc(tandoorVegPdfRaw),
  dessertBrownie: toSrc(dessertBrowniePdfRaw),
  sandwich: toSrc(sandwichPdfRaw),
  mandiAlfaham: toSrc(mandiAlfahamPdfRaw),
  mandiMutton: toSrc(mandiMuttonPdfRaw),
  kababPlatter1: toSrc(kababPlatter1PdfRaw),
  kababPlatter2: toSrc(kababPlatter2PdfRaw),
  logoCover: toSrc(darbarLogoCoverRaw),
  coffeeCup: toSrc(darbarCoffeeCupRaw),
};

interface RawDish {
  id: string;
  name: string;
  category: FoodCategory;
  subGroup?: string;
  description?: string;
  price?: number;
  portions?: PortionOption[];
  portionNote?: string;
  type: FoodType;
  image: string;
  isBestseller?: boolean;
  isSpecial?: boolean;
  isMadeToOrder?: boolean;
  preparationTimeLabel?: string;
  needsVerification?: boolean;
  verificationNote?: string;
}

const mk = (dish: RawDish): MenuItem => ({
  id: dish.id,
  name: dish.name,
  category: dish.category,
  subGroup: dish.subGroup,
  description: dish.description || '',
  price: dish.portions && dish.portions.length > 0 ? dish.portions[0].price : (dish.price ?? 0),
  type: dish.type,
  image: dish.image,
  isAvailable: true,
  isBestseller: dish.isBestseller,
  isSpecial: dish.isSpecial,
  isMadeToOrder: dish.isMadeToOrder,
  preparationTimeLabel: dish.preparationTimeLabel,
  portions: dish.portions,
  portionNote: dish.portionNote,
  needsVerification: dish.needsVerification,
  verificationNote: dish.verificationNote,
});

const halfFull = (half: number, full: number, halfLabel = 'Half', fullLabel = 'Full'): PortionOption[] => [
  { id: 'half', label: halfLabel, price: half },
  { id: 'full', label: fullLabel, price: full },
];

/**
 * Complete menu extracted from "darbar final2.pdf" (All 10 pages, Page 7 duplicate skipped).
 * Zero invented dishes. Zero invented prices.
 */
export const DARBAR_MENU_ITEMS: MenuItem[] = [
  // =========================================================================
  // 23. DARBAR SPECIAL MANDI (Page 6) — Highlighted with prep times
  // =========================================================================
  mk({
    id: 'mandi-chicken-alfaham',
    name: 'Chicken Al-Faham Mandi',
    category: 'Darbar Special Mandi',
    type: 'non-veg',
    image: IMAGES.mandiAlfaham,
    portions: halfFull(550, 1000, 'Half', 'Full'),
    preparationTimeLabel: '30 Min',
    isSpecial: true,
    isBestseller: true,
    description: 'Freshly prepared Arabian charcoal-grilled chicken served over fragrant spiced mandi rice.',
  }),
  mk({
    id: 'mandi-chicken-mix',
    name: 'Chicken Mix Mandi',
    category: 'Darbar Special Mandi',
    type: 'non-veg',
    image: IMAGES.feast,
    portions: halfFull(750, 1400, 'Half', 'Full'),
    preparationTimeLabel: '40 Min',
    isSpecial: true,
    isBestseller: true,
    description: 'Royal combination mandi platter served over saffron-kissed basmati rice. Freshly prepared.',
  }),
  mk({
    id: 'mandi-mutton-raan',
    name: 'Mutton Raan Mandi',
    category: 'Darbar Special Mandi',
    type: 'non-veg',
    image: IMAGES.mandiMutton,
    price: 2500,
    preparationTimeLabel: 'On Order',
    isSpecial: true,
    isMadeToOrder: true,
    description: 'Slow-roasted whole mutton leg atop aromatic almond & pomegranate garnished mandi rice. Prepared on order.',
  }),

  // =========================================================================
  // 24. KABABS (Page 10)
  // =========================================================================
  mk({
    id: 'kabab-murgh-tikka',
    name: 'Murgh Tikka',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter1,
    price: 299,
    portionNote: '8pcs',
    isSpecial: true,
    isBestseller: true,
  }),
  mk({
    id: 'kabab-murgh-malai-tikka',
    name: 'Murgh Malai Tikka',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter2,
    price: 319,
    portionNote: '8pcs',
    isSpecial: true,
    isBestseller: true,
  }),
  mk({
    id: 'kabab-murgh-seekh',
    name: 'Murgh Seekh Kabab',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter1,
    price: 319,
    isSpecial: true,
  }),
  mk({
    id: 'kabab-murgh-achari-tikka',
    name: 'Murgh Achari Tikka',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter2,
    price: 309,
    isSpecial: true,
  }),
  mk({
    id: 'kabab-murgh-pahadi-tikka',
    name: 'Murgh Pahadi Tikka',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter1,
    price: 319,
    isSpecial: true,
  }),
  mk({
    id: 'kabab-murgh-kali-mirch-tikka',
    name: 'Murgh Kali Mirch Tikka',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter2,
    price: 329,
    isSpecial: true,
  }),
  mk({
    id: 'kabab-murgh-afghani-tikka',
    name: 'Murgh Afghani Tikka',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter1,
    price: 329,
    isSpecial: true,
  }),
  mk({
    id: 'kabab-murgh-reshmi',
    name: 'Murgh Reshmi Kabab',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter2,
    price: 359,
    isSpecial: true,
  }),
  mk({
    id: 'kabab-murgh-banjara',
    name: 'Murgh Banjara Kabab',
    category: 'Kababs',
    type: 'non-veg',
    image: IMAGES.kababPlatter1,
    price: 349,
    isSpecial: true,
  }),

  // =========================================================================
  // 25. TANDOORI NON-VEG (Page 10)
  // =========================================================================
  mk({
    id: 'tandoori-murgh-tandoori',
    name: 'Murgh Tandoori',
    category: 'Tandoori Non-Veg',
    type: 'non-veg',
    image: IMAGES.kababPlatter1,
    portions: [
      { id: '4pcs', label: '4pcs', price: 319 },
      { id: '8pcs', label: '8pcs', price: 599 },
    ],
    isSpecial: true,
    isBestseller: true,
  }),
  mk({
    id: 'tandoori-non-veg-platter',
    name: 'Tandoori Non-Veg Platter',
    category: 'Tandoori Non-Veg',
    type: 'non-veg',
    image: IMAGES.kababPlatter2,
    price: 649,
    isSpecial: true,
    isBestseller: true,
    description: 'Grand assortment of Darbar charcoal-roasted non-veg kababs and tikkas.',
  }),

  // =========================================================================
  // 1. MOMOS – PANEER AND CHICKEN (Page 1)
  // =========================================================================
  // Momos – Paneer (Veg)
  mk({ id: 'momo-paneer', name: 'Paneer Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 139, image: IMAGES.momos }),
  mk({ id: 'momo-paneer-fry', name: 'Paneer Fry Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 149, image: IMAGES.momos }),
  mk({ id: 'momo-paneer-chilli', name: 'Paneer Chilli Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 169, image: IMAGES.chineseChilli }),
  mk({ id: 'momo-paneer-afghani', name: 'Paneer Afghani Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 199, image: IMAGES.momos }),
  mk({ id: 'momo-paneer-kurkure', name: 'Paneer Kurkure Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 159, image: IMAGES.momos, isBestseller: true }),
  mk({ id: 'momo-paneer-tandoori', name: 'Paneer Tandoori Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 149, image: IMAGES.tandoorVeg }),
  mk({ id: 'momo-paneer-cheese', name: 'Paneer Cheese Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Paneer', type: 'veg', price: 169, image: IMAGES.momos }),

  // Momos – Chicken (Non-Veg)
  mk({ id: 'momo-chicken', name: 'Chicken Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 149, image: IMAGES.momos }),
  mk({ id: 'momo-chicken-fry', name: 'Chicken Fry Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 159, image: IMAGES.momos }),
  mk({ id: 'momo-chicken-chilli', name: 'Chicken Chilli Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 179, image: IMAGES.chineseChilli }),
  mk({ id: 'momo-chicken-kurkure', name: 'Chicken Kurkure', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 169, image: IMAGES.momos, isBestseller: true }),
  mk({ id: 'momo-chicken-afghani', name: 'Chicken Afghani Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 219, image: IMAGES.momos }),
  mk({ id: 'momo-chicken-tandoori', name: 'Chicken Tandoori Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 159, image: IMAGES.kababPlatter1 }),
  mk({ id: 'momo-chicken-cheese', name: 'Chicken Cheese Momo', category: 'Momos – Paneer and Chicken', subGroup: 'Momos Chicken', type: 'non-veg', price: 249, image: IMAGES.momos }),

  // =========================================================================
  // 2. PIZZA (Page 1)
  // =========================================================================
  mk({ id: 'pizza-veg-cheese', name: 'Veg Cheese Pizza', category: 'Pizza', type: 'veg', price: 219, image: IMAGES.pizza }),
  mk({
    id: 'pizza-tandoori-paneer-tikka',
    name: 'Tandoori Paneer Tikka Pizza',
    category: 'Pizza',
    type: 'veg',
    price: 299,
    image: IMAGES.pizza,
    isBestseller: true,
    needsVerification: true,
    verificationNote: 'PDF printed ".299" — treated as ₹299. Please verify.',
  }),
  mk({ id: 'pizza-margherita', name: 'Margherita Pizza', category: 'Pizza', type: 'veg', price: 259, image: IMAGES.pizza }),
  mk({ id: 'pizza-chicken-tikka', name: 'Chicken Tikka Pizza', category: 'Pizza', type: 'non-veg', price: 329, image: IMAGES.pizza, isBestseller: true }),
  mk({ id: 'pizza-veg-special', name: 'Veg Special Pizza', category: 'Pizza', type: 'veg', price: 249, image: IMAGES.pizza }),
  mk({ id: 'pizza-corn', name: 'Corn Pizza', category: 'Pizza', type: 'veg', price: 239, image: IMAGES.pizza }),
  mk({ id: 'pizza-mushroom-corn', name: 'Mushroom Corn Pizza', category: 'Pizza', type: 'veg', price: 269, image: IMAGES.pizza }),
  mk({ id: 'pizza-corn-capsicum', name: 'Corn & Capsicum Pizza', category: 'Pizza', type: 'veg', price: 279, image: IMAGES.pizza }),
  mk({ id: 'pizza-chicken-barbeque', name: 'Chicken Barbeque Pizza', category: 'Pizza', type: 'non-veg', price: 369, image: IMAGES.pizza }),
  mk({ id: 'pizza-exotic-veg', name: 'Exotic Veg Pizza', category: 'Pizza', type: 'veg', price: 279, image: IMAGES.pizza }),
  mk({ id: 'pizza-spicy-chicken', name: 'Spicy Chicken Pizza', category: 'Pizza', type: 'non-veg', price: 349, image: IMAGES.pizza }),

  // =========================================================================
  // 3. PASTA (Page 1)
  // =========================================================================
  mk({ id: 'pasta-white-sauce', name: 'White Sauce Pasta', category: 'Pasta', type: 'veg', price: 219, image: IMAGES.pasta, isBestseller: true }),
  mk({ id: 'pasta-pink-sauce', name: 'Pink Sauce Pasta', category: 'Pasta', type: 'veg', price: 199, image: IMAGES.pasta }),
  mk({ id: 'pasta-red-sauce', name: 'Red Sauce Pasta', category: 'Pasta', type: 'veg', price: 189, image: IMAGES.pasta }),

  // =========================================================================
  // 4. CHINESE VEG (Page 2 — Dry / Gravy)
  // =========================================================================
  mk({ id: 'chv-paneer-chilly', name: 'Paneer Chilly', category: 'Chinese Veg', type: 'veg', price: 239, portionNote: 'Dry / Gravy', image: IMAGES.chineseChilli, isBestseller: true }),
  mk({ id: 'chv-mushroom-chilly', name: 'Mushroom Chilly', category: 'Chinese Veg', type: 'veg', price: 249, portionNote: 'Dry / Gravy', image: IMAGES.chineseChilli }),
  mk({ id: 'chv-veg-manchurian', name: 'Veg Manchurian', category: 'Chinese Veg', type: 'veg', price: 189, portionNote: 'Dry / Gravy', image: IMAGES.chineseVeg }),
  mk({ id: 'chv-crispy-babycorn', name: 'Crispy Babycorn', category: 'Chinese Veg', type: 'veg', price: 209, portionNote: 'Dry / Gravy', image: IMAGES.chineseChilli }),
  mk({ id: 'chv-babycorn-chilly', name: 'Babycorn Chilly', category: 'Chinese Veg', type: 'veg', price: 219, portionNote: 'Dry / Gravy', image: IMAGES.chineseChilli }),
  mk({ id: 'chv-mushroom-crispy', name: 'Mushroom Crispy', category: 'Chinese Veg', type: 'veg', price: 229, portionNote: 'Dry / Gravy', image: IMAGES.chineseVeg }),
  mk({ id: 'chv-mushroom-garlic', name: 'Mushroom Garlic', category: 'Chinese Veg', type: 'veg', price: 239, portionNote: 'Dry / Gravy', image: IMAGES.chineseVeg }),
  mk({ id: 'chv-honey-chilli-potato', name: 'Honey Chilli Potato', category: 'Chinese Veg', type: 'veg', price: 199, portionNote: 'Dry / Gravy', image: IMAGES.chineseChilli }),
  mk({
    id: 'chv-american-corn-salt-paper',
    name: 'American Corn Salt & Paper',
    category: 'Chinese Veg',
    type: 'veg',
    price: 189,
    portionNote: 'Dry / Gravy',
    image: IMAGES.chineseVeg,
    needsVerification: true,
    verificationNote: 'Original PDF spelling: "Salt & Paper" (Salt & Pepper).',
  }),
  mk({ id: 'chv-american-corn-butter-fry', name: 'American Corn Butter Fry', category: 'Chinese Veg', type: 'veg', price: 159, portionNote: 'Dry / Gravy', image: IMAGES.chineseVeg }),
  mk({ id: 'chv-paneer-hot-garlic', name: 'Paneer Hot Garlic', category: 'Chinese Veg', type: 'veg', price: 249, portionNote: 'Dry / Gravy', image: IMAGES.chineseChilli }),

  // =========================================================================
  // 5. CHINESE NON-VEG (Page 2)
  // =========================================================================
  mk({ id: 'chnv-chicken-lollipop', name: 'Chicken Lollipop', category: 'Chinese Non-Veg', type: 'non-veg', price: 259, portionNote: '6pcs', image: IMAGES.chineseChilli, isBestseller: true }),
  mk({ id: 'chnv-drums-of-heaven', name: 'Drums of Heaven', category: 'Chinese Non-Veg', type: 'non-veg', price: 259, portionNote: '6pcs', image: IMAGES.chineseChilli }),
  mk({
    id: 'chnv-chicken-chilly',
    name: 'Chicken Chilly (8pcs)',
    category: 'Chinese Non-Veg',
    type: 'non-veg',
    image: IMAGES.chineseChilli,
    portions: [
      { id: 'dry', label: 'Dry (8pcs)', price: 229 },
      { id: 'gravy', label: 'Gravy (8pcs)', price: 239 },
    ],
    isBestseller: true,
  }),
  mk({ id: 'chnv-chicken-65', name: 'Chicken 65', category: 'Chinese Non-Veg', type: 'non-veg', price: 259, portionNote: '8pcs', image: IMAGES.chineseChilli }),
  mk({ id: 'chnv-dragon-chicken', name: 'Dragon Chicken', category: 'Chinese Non-Veg', type: 'non-veg', price: 259, image: IMAGES.chineseChilli }),
  mk({ id: 'chnv-chicken-manchurian', name: 'Chicken Manchurian', category: 'Chinese Non-Veg', type: 'non-veg', price: 229, image: IMAGES.chineseVeg }),
  mk({ id: 'chnv-garlic-chicken', name: 'Garlic Chicken', category: 'Chinese Non-Veg', type: 'non-veg', price: 249, image: IMAGES.chineseChilli }),
  mk({ id: 'chnv-lemon-chicken', name: 'Lemon Chicken', category: 'Chinese Non-Veg', type: 'non-veg', price: 239, image: IMAGES.chineseChilli }),
  mk({ id: 'chnv-chicken-hot-garlic', name: 'Chicken Hot Garlic', category: 'Chinese Non-Veg', type: 'non-veg', price: 279, image: IMAGES.chineseChilli }),
  mk({ id: 'chnv-non-veg-sizzler', name: 'Non-Veg Sizzler', category: 'Chinese Non-Veg', type: 'non-veg', price: 339, image: IMAGES.kababPlatter1 }),

  // =========================================================================
  // 6. NOODLES (Page 2)
  // =========================================================================
  mk({ id: 'ndl-veg', name: 'Veg Noodles', category: 'Noodles', type: 'veg', price: 139, image: IMAGES.noodles }),
  mk({ id: 'ndl-veg-garlic', name: 'Veg Garlic Noodles', category: 'Noodles', type: 'veg', price: 149, image: IMAGES.noodles }),
  mk({ id: 'ndl-veg-hakka', name: 'Veg Hakka Noodles', category: 'Noodles', type: 'veg', price: 139, image: IMAGES.noodles }),
  mk({ id: 'ndl-paneer', name: 'Paneer Noodles', category: 'Noodles', type: 'veg', price: 159, image: IMAGES.noodles }),
  mk({ id: 'ndl-paneer-hakka', name: 'Paneer Hakka Noodles', category: 'Noodles', type: 'veg', price: 159, image: IMAGES.noodles }),
  mk({ id: 'ndl-egg', name: 'Egg Noodles', category: 'Noodles', type: 'non-veg', price: 149, image: IMAGES.noodles }),
  mk({ id: 'ndl-chicken', name: 'Chicken Noodles', category: 'Noodles', type: 'non-veg', price: 169, image: IMAGES.noodles }),
  mk({ id: 'ndl-chicken-hot-garlic', name: 'Chicken Hot Garlic Noodles', category: 'Noodles', type: 'non-veg', price: 179, image: IMAGES.noodles }),
  mk({ id: 'ndl-chicken-schezwan', name: 'Chicken Schezwan Noodles', category: 'Noodles', type: 'non-veg', price: 179, image: IMAGES.noodles }),
  mk({ id: 'ndl-chicken-hakka', name: 'Chicken Hakka Noodles', category: 'Noodles', type: 'non-veg', price: 179, image: IMAGES.noodles }),

  // =========================================================================
  // 7. SOUP (Page 2)
  // =========================================================================
  mk({ id: 'soup-veg-manchow', name: 'Veg Manchow Soup', category: 'Soup', type: 'veg', price: 119, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-veg-hot-sour', name: 'Veg Hot & Sour Soup', category: 'Soup', type: 'veg', price: 129, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-veg-clear', name: 'Veg Clear Soup', category: 'Soup', type: 'veg', price: 119, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-veg-coriander', name: 'Veg Coriander Soup', category: 'Soup', type: 'veg', price: 129, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-tomato', name: 'Tomato Soup', category: 'Soup', type: 'veg', price: 149, image: IMAGES.chickenCurry }),
  mk({ id: 'soup-chicken-manchow', name: 'Chicken Manchow', category: 'Soup', type: 'non-veg', price: 139, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-chicken-hot-sour', name: 'Chicken Hot & Sour', category: 'Soup', type: 'non-veg', price: 129, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-chicken-clear', name: 'Chicken Clear Soup', category: 'Soup', type: 'non-veg', price: 129, image: IMAGES.chineseVeg }),
  mk({ id: 'soup-chicken-lemon-coriander', name: 'Chicken Lemon Coriander', category: 'Soup', type: 'non-veg', price: 149, image: IMAGES.chineseVeg }),

  // =========================================================================
  // 8. FRIED RICE (Page 2)
  // =========================================================================
  mk({ id: 'fr-veg', name: 'Veg Fried Rice', category: 'Fried Rice', type: 'veg', price: 129, image: IMAGES.friedRice }),
  mk({ id: 'fr-veg-schezwan', name: 'Veg Schezwan Rice', category: 'Fried Rice', type: 'veg', price: 139, image: IMAGES.friedRice }),
  mk({ id: 'fr-paneer', name: 'Paneer Fried Rice', category: 'Fried Rice', type: 'veg', price: 149, image: IMAGES.friedRice }),
  mk({ id: 'fr-paneer-schezwan', name: 'Paneer Schezwan Rice', category: 'Fried Rice', type: 'veg', price: 159, image: IMAGES.friedRice }),
  mk({ id: 'fr-mix-veg', name: 'Mix Veg Fried Rice', category: 'Fried Rice', type: 'veg', price: 169, image: IMAGES.friedRice }),
  mk({ id: 'fr-egg', name: 'Egg Fried Rice', category: 'Fried Rice', type: 'non-veg', price: 139, image: IMAGES.friedRice }),
  mk({ id: 'fr-chicken', name: 'Chicken Fried Rice', category: 'Fried Rice', type: 'non-veg', price: 179, image: IMAGES.friedRice }),
  mk({ id: 'fr-chicken-schezwan', name: 'Chicken Schezwan Rice', category: 'Fried Rice', type: 'non-veg', price: 189, image: IMAGES.friedRice }),

  // =========================================================================
  // 9. MAIN COURSE – VEG (Page 3)
  // =========================================================================
  mk({ id: 'mcv-kadhai-paneer', name: 'Kadhai Paneer', category: 'Main Course – Veg', type: 'veg', price: 239, image: IMAGES.paneerCurry, isBestseller: true }),
  mk({ id: 'mcv-paneer-handi', name: 'Paneer Handi', category: 'Main Course – Veg', type: 'veg', price: 249, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-do-pyaza', name: 'Paneer Do Pyaza', category: 'Main Course – Veg', type: 'veg', price: 239, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-lababdar', name: 'Paneer Lababdar', category: 'Main Course – Veg', type: 'veg', price: 249, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-butter-masala', name: 'Paneer Butter Masala', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry, isBestseller: true }),
  mk({ id: 'mcv-shahi-paneer', name: 'Shahi Paneer', category: 'Main Course – Veg', type: 'veg', price: 269, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-tikka-masala', name: 'Paneer Tikka Masala', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerTikkaStudio }),
  mk({ id: 'mcv-palak-paneer', name: 'Palak Paneer', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-matar-paneer', name: 'Matar Paneer', category: 'Main Course – Veg', type: 'veg', price: 229, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-punjabi', name: 'Paneer Punjabi', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-patiala', name: 'Paneer Patiala', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-makhmali', name: 'Paneer Makhmali', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-chatpata', name: 'Paneer Chatpata', category: 'Main Course – Veg', type: 'veg', price: 239, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-hyderabadi', name: 'Paneer Hyderabadi', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-pasanda', name: 'Paneer Pasanda', category: 'Main Course – Veg', type: 'veg', price: 279, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-angara', name: 'Paneer Angara', category: 'Main Course – Veg', type: 'veg', price: 279, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-laziz-handi', name: 'Paneer Laziz Handi', category: 'Main Course – Veg', type: 'veg', price: 279, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mushroom-kadhai', name: 'Mushroom Kadhai', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mushroom-handi', name: 'Mushroom Handi', category: 'Main Course – Veg', type: 'veg', price: 269, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mushroom-butter-masala', name: 'Mushroom Butter Masala', category: 'Main Course – Veg', type: 'veg', price: 279, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mushroom-dopyaza', name: 'Mushroom Dopyaza', category: 'Main Course – Veg', type: 'veg', price: 259, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mushroom-paneer', name: 'Mushroom Paneer', category: 'Main Course – Veg', type: 'veg', price: 289, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mix-veg', name: 'Mix Veg', category: 'Main Course – Veg', type: 'veg', price: 159, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-mix-veg-jhalfrezy', name: 'Mix Veg Jhalfrezy', category: 'Main Course – Veg', type: 'veg', price: 159, image: IMAGES.paneerCurry }),
  mk({ id: 'mcv-paneer-kolhapuri', name: 'Paneer Kolhapuri', category: 'Main Course – Veg', type: 'veg', price: 279, image: IMAGES.paneerCurry }),

  // =========================================================================
  // 10. MAIN COURSE – CHICKEN (Page 3 — Half [2pcs] / Full [4pcs])
  // =========================================================================
  mk({ id: 'mcc-butter-masala', name: 'Chicken Butter Masala', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 399, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.butterChicken, isBestseller: true }),
  mk({ id: 'mcc-curry', name: 'Chicken Curry', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(219, 329, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-kadhai', name: 'Chicken Kadhai', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 369, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-handi', name: 'Chicken Handi', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 369, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-dopyaza', name: 'Chicken Dopyaza', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(219, 339, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-lababdar', name: 'Chicken Lababdar', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 329, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.butterChicken }),
  mk({ id: 'mcc-masala', name: 'Chicken Masala', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(219, 369, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-kalimirch', name: 'Chicken Kalimirch', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(259, 459, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-murgh-musallam', name: 'Murgh Musallam', category: 'Main Course – Chicken', type: 'non-veg', price: 599, image: IMAGES.butterChicken, isSpecial: true }),
  mk({ id: 'mcc-kassa', name: 'Chicken Kassa', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 369, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-punjabi', name: 'Chicken Punjabi', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(219, 349, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-kolhapuri', name: 'Chicken Kolhapuri', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 369, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-patiala', name: 'Chicken Patiala', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 359, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.butterChicken }),
  mk({
    id: 'mcc-tikka-masala',
    name: 'Chicken Tikka Masala',
    category: 'Main Course – Chicken',
    type: 'non-veg',
    portions: [
      { id: '4pcs', label: '4pcs', price: 229 },
      { id: '8pcs', label: '8pcs', price: 359 },
    ],
    image: IMAGES.butterChicken,
  }),
  mk({ id: 'mcc-tangdi-masala', name: 'Chicken Tangdi Masala', category: 'Main Course – Chicken', type: 'non-veg', price: 589, portionNote: '4pcs', image: IMAGES.chickenCurry }),
  mk({ id: 'mcc-dehati', name: 'Chicken Dehati', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 409, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),
  mk({
    id: 'mcc-rara-masala',
    name: 'Chicken Rara Masala',
    category: 'Main Course – Chicken',
    type: 'non-veg',
    price: 389,
    image: IMAGES.chickenCurry,
    needsVerification: true,
    verificationNote: 'PDF printed ".389" — treated as ₹389. Please verify.',
  }),
  mk({ id: 'mcc-bhuna-masala', name: 'Chicken Bhuna Masala', category: 'Main Course – Chicken', type: 'non-veg', portions: halfFull(229, 369, 'Half (2pcs)', 'Full (4pcs)'), image: IMAGES.chickenCurry }),

  // =========================================================================
  // 11. MAIN COURSE – EGG (Page 3 — Half / Full)
  // =========================================================================
  mk({ id: 'mce-egg-curry', name: 'Egg Curry', category: 'Main Course – Egg', type: 'non-veg', portions: halfFull(149, 189), image: IMAGES.chickenCurry }),
  mk({ id: 'mce-egg-masala', name: 'Egg Masala', category: 'Main Course – Egg', type: 'non-veg', portions: halfFull(159, 199), image: IMAGES.chickenCurry }),
  mk({ id: 'mce-egg-bhurji', name: 'Egg Bhurji', category: 'Main Course – Egg', type: 'non-veg', price: 149, image: IMAGES.chickenCurry }),

  // =========================================================================
  // 12. MAIN COURSE – MUTTON (Page 3 — Half / Full)
  // =========================================================================
  mk({ id: 'mcm-rogan-josh', name: 'Mutton Rogan Josh', category: 'Main Course – Mutton', type: 'non-veg', portions: halfFull(299, 499), image: IMAGES.chickenCurry, isBestseller: true }),
  mk({ id: 'mcm-masala', name: 'Mutton Masala', category: 'Main Course – Mutton', type: 'non-veg', portions: halfFull(309, 459), image: IMAGES.chickenCurry }),
  mk({ id: 'mcm-curry', name: 'Mutton Curry', category: 'Main Course – Mutton', type: 'non-veg', portions: halfFull(289, 419), image: IMAGES.chickenCurry }),
  mk({ id: 'mcm-bhuna', name: 'Mutton Bhuna', category: 'Main Course – Mutton', type: 'non-veg', portions: halfFull(319, 469), image: IMAGES.chickenCurry }),
  mk({ id: 'mcm-kassa', name: 'Mutton Kassa', category: 'Main Course – Mutton', type: 'non-veg', portions: halfFull(319, 469), image: IMAGES.chickenCurry }),
  mk({ id: 'mcm-handi', name: 'Mutton Handi', category: 'Main Course – Mutton', type: 'non-veg', portions: halfFull(319, 469), image: IMAGES.chickenCurry }),

  // =========================================================================
  // 13. DAL (Page 4)
  // =========================================================================
  mk({ id: 'dal-fry', name: 'Dal Fry', category: 'Dal', type: 'veg', price: 139, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'dal-tadka', name: 'Dal Tadka', category: 'Dal', type: 'veg', price: 149, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'dal-yellow', name: 'Yellow Dal', category: 'Dal', type: 'veg', price: 119, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'dal-punjabi-tadka', name: 'Punjabi Dal Tadka', category: 'Dal', type: 'veg', price: 149, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'dal-makhani', name: 'Dal Makhani', category: 'Dal', type: 'veg', price: 179, image: IMAGES.dalMakhaniStudio, isBestseller: true }),

  // =========================================================================
  // 14. RICE (Page 4)
  // =========================================================================
  mk({ id: 'rice-steam', name: 'Steam Rice', category: 'Rice', type: 'veg', price: 119, image: IMAGES.friedRice }),
  mk({ id: 'rice-jeera', name: 'Jeera Rice', category: 'Rice', type: 'veg', price: 129, image: IMAGES.friedRice }),
  mk({ id: 'rice-veg-pulao', name: 'Veg Pulao', category: 'Rice', type: 'veg', price: 159, image: IMAGES.friedRice }),
  mk({ id: 'rice-kashmiri-pulao', name: 'Kashmiri Pulao', category: 'Rice', type: 'veg', price: 169, image: IMAGES.biryaniStudio }),
  mk({ id: 'rice-navratan-pulao', name: 'Navratan Pulao', category: 'Rice', type: 'veg', price: 179, image: IMAGES.biryaniStudio }),

  // =========================================================================
  // 15. BIRYANI (Page 4 — Half / Full)
  // =========================================================================
  mk({ id: 'biryani-chicken-dum', name: 'Chicken Dum Biryani', category: 'Biryani', type: 'non-veg', portions: halfFull(169, 299), image: IMAGES.biryaniPdf, isBestseller: true }),
  mk({ id: 'biryani-chicken-handi', name: 'Chicken Handi Biryani', category: 'Biryani', type: 'non-veg', price: 309, image: IMAGES.biryaniStudio }),
  mk({ id: 'biryani-egg', name: 'Egg Biryani', category: 'Biryani', type: 'non-veg', price: 249, image: IMAGES.biryaniPdf }),
  mk({ id: 'biryani-veg', name: 'Veg Biryani', category: 'Biryani', type: 'veg', price: 249, image: IMAGES.biryaniStudio }),
  mk({ id: 'biryani-mutton', name: 'Mutton Biryani', category: 'Biryani', type: 'non-veg', price: 450, image: IMAGES.mandiMutton, isSpecial: true }),

  // =========================================================================
  // 16. SALAD AND RAITA (Page 4)
  // =========================================================================
  mk({ id: 'sr-onion-salad', name: 'Onion Salad', category: 'Salad and Raita', type: 'veg', price: 59, image: IMAGES.feast }),
  mk({ id: 'sr-green-salad', name: 'Green Salad', category: 'Salad and Raita', type: 'veg', price: 89, image: IMAGES.feast }),
  mk({ id: 'sr-fruit-salad', name: 'Fruit Salad', category: 'Salad and Raita', type: 'veg', price: 99, image: IMAGES.feast }),
  mk({ id: 'sr-veg-raita', name: 'Veg Raita', category: 'Salad and Raita', type: 'veg', price: 69, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'sr-bundi-raita', name: 'Bundi Raita', category: 'Salad and Raita', type: 'veg', price: 69, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'sr-pineapple-raita', name: 'Pineapple Raita', category: 'Salad and Raita', type: 'veg', price: 99, image: IMAGES.dalMakhaniPdf }),

  // =========================================================================
  // 17. BREADS AND NAAN (Page 4)
  // =========================================================================
  mk({ id: 'brd-tandoori-roti', name: 'Tandoori Roti', category: 'Breads and Naan', type: 'veg', price: 25, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-butter-tandoori-roti', name: 'Butter Tandoori Roti', category: 'Breads and Naan', type: 'veg', price: 35, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-plain-naan', name: 'Plain Naan', category: 'Breads and Naan', type: 'veg', price: 45, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-butter-naan', name: 'Butter Naan', category: 'Breads and Naan', type: 'veg', price: 55, image: IMAGES.dalMakhaniPdf, isBestseller: true }),
  mk({ id: 'brd-garlic-naan', name: 'Garlic Naan', category: 'Breads and Naan', type: 'veg', price: 65, image: IMAGES.dalMakhaniPdf, isBestseller: true }),
  mk({ id: 'brd-veg-stuffed-naan', name: 'Veg Stuffed Naan', category: 'Breads and Naan', type: 'veg', price: 85, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-chicken-stuffed-naan', name: 'Chicken Stuffed Naan', category: 'Breads and Naan', type: 'non-veg', price: 95, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-lachha-paratha', name: 'Lachha Paratha', category: 'Breads and Naan', type: 'veg', price: 60, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-masala-kulcha', name: 'Masala Kulcha', category: 'Breads and Naan', type: 'veg', price: 90, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-paneer-kulcha', name: 'Paneer Kulcha', category: 'Breads and Naan', type: 'veg', price: 100, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-chicken-kulcha', name: 'Chicken Kulcha', category: 'Breads and Naan', type: 'non-veg', price: 100, image: IMAGES.dalMakhaniPdf }),
  mk({ id: 'brd-missi-roti', name: 'Missi Roti', category: 'Breads and Naan', type: 'veg', price: 45, image: IMAGES.dalMakhaniPdf }),

  // =========================================================================
  // 18. PAPAD (Page 4)
  // =========================================================================
  mk({
    id: 'papad-roasted',
    name: 'Rosted Papad',
    category: 'Papad',
    type: 'veg',
    price: 20,
    image: IMAGES.feast,
    needsVerification: true,
    verificationNote: 'Original PDF spelling: "Rosted Papad" (Roasted Papad).',
  }),
  mk({ id: 'papad-fry', name: 'Fry Papad', category: 'Papad', type: 'veg', price: 25, image: IMAGES.feast }),
  mk({
    id: 'papad-masala',
    name: 'Masal Papad',
    category: 'Papad',
    type: 'veg',
    price: 60,
    image: IMAGES.feast,
    needsVerification: true,
    verificationNote: 'Original PDF spelling: "Masal Papad" (Masala Papad).',
  }),

  // =========================================================================
  // 19. TANDOOR – VEG (Page 5 — all 8pcs)
  // =========================================================================
  mk({ id: 'tv-paneer-tikka', name: 'Paneer Tikka', category: 'Tandoor – Veg', type: 'veg', price: 299, portionNote: '8pcs', image: IMAGES.tandoorVeg, isBestseller: true }),
  mk({ id: 'tv-paneer-hyderabadi-tikka', name: 'Paneer Hyderabadi Tikka', category: 'Tandoor – Veg', type: 'veg', price: 319, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-paneer-stuffed-tikka', name: 'Paneer Stuffed Tikka', category: 'Tandoor – Veg', type: 'veg', price: 359, portionNote: '8pcs', image: IMAGES.paneerTikkaStudio }),
  mk({ id: 'tv-paneer-pahadi-tikka', name: 'Paneer Pahadi Tikka', category: 'Tandoor – Veg', type: 'veg', price: 319, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-paneer-kali-mirch-tikka', name: 'Paneer Kali Mirch Tikka', category: 'Tandoor – Veg', type: 'veg', price: 349, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-paneer-malai-tikka', name: 'Paneer Malai Tikka', category: 'Tandoor – Veg', type: 'veg', price: 369, portionNote: '8pcs', image: IMAGES.paneerTikkaStudio }),
  mk({ id: 'tv-paneer-banjara-kabab', name: 'Paneer Banjara Kabab', category: 'Tandoor – Veg', type: 'veg', price: 339, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-paneer-achari-tikka', name: 'Paneer Achari Tikka', category: 'Tandoor – Veg', type: 'veg', price: 319, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-veg-seekh-kabab', name: 'Veg Seekh Kabab', category: 'Tandoor – Veg', type: 'veg', price: 219, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-mushroom-tikka', name: 'Mushroom Tikka', category: 'Tandoor – Veg', type: 'veg', price: 269, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-soya-tikka', name: 'Soya Tikka', category: 'Tandoor – Veg', type: 'veg', price: 269, portionNote: '8pcs', image: IMAGES.tandoorVeg }),
  mk({ id: 'tv-soya-afghani-tikka', name: 'Soya Afghani Tikka', category: 'Tandoor – Veg', type: 'veg', price: 299, portionNote: '8pcs', image: IMAGES.tandoorVeg }),

  // =========================================================================
  // 20. SNACKS (Page 5)
  // =========================================================================
  mk({ id: 'snk-french-fries', name: 'French Fries', category: 'Snacks', type: 'veg', price: 99, image: IMAGES.sandwich }),
  mk({ id: 'snk-peri-peri-fries', name: 'Peri-Peri Fries', category: 'Snacks', type: 'veg', price: 129, image: IMAGES.sandwich }),
  mk({ id: 'snk-french-fries-cheese', name: 'French Fries With Cheese', category: 'Snacks', type: 'veg', price: 139, image: IMAGES.sandwich }),
  mk({ id: 'snk-paneer-pakoda', name: 'Paneer Pakoda', category: 'Snacks', type: 'veg', price: 219, portionNote: '8pcs', image: IMAGES.paneerTikkaStudio }),
  mk({ id: 'snk-crispy-corn', name: 'Crispy Corn', category: 'Snacks', type: 'veg', price: 179, image: IMAGES.chineseVeg }),
  mk({ id: 'snk-paneer-fingers', name: 'Paneer Fingers', category: 'Snacks', type: 'veg', price: 229, image: IMAGES.paneerTikkaStudio }),
  mk({ id: 'snk-chicken-nuggets', name: 'Chicken Nuggets', category: 'Snacks', type: 'non-veg', price: 229, image: IMAGES.kababPlatter1 }),
  mk({ id: 'snk-chicken-cheese-balls', name: 'Chicken Cheese Balls', category: 'Snacks', type: 'non-veg', price: 279, image: IMAGES.kababPlatter2 }),

  // =========================================================================
  // 21. DESSERTS (Page 5)
  // =========================================================================
  mk({ id: 'des-chocolate-brownie', name: 'Chocolate Brownie', category: 'Desserts', type: 'veg', price: 69, image: IMAGES.dessertBrownie }),
  mk({ id: 'des-brownie-ice-cream', name: 'Brownie With Ice Cream', category: 'Desserts', type: 'veg', price: 139, image: IMAGES.dessertBrownie, isBestseller: true }),
  mk({ id: 'des-chocolate-ice-cream', name: 'Chocolate Ice Cream', category: 'Desserts', type: 'veg', price: 69, portionNote: '2 Scoop', image: IMAGES.dessertBrownie }),
  mk({ id: 'des-vanilla-ice-cream', name: 'Vanilla Ice Cream', category: 'Desserts', type: 'veg', price: 69, portionNote: '2 Scoop', image: IMAGES.dessertBrownie }),
  mk({ id: 'des-butter-scotch-ice-cream', name: 'Butter Scotch Ice Cream', category: 'Desserts', type: 'veg', price: 79, portionNote: '2 Scoop', image: IMAGES.dessertBrownie }),
  mk({ id: 'des-strawberry-ice-cream', name: 'Strawberry Ice Cream', category: 'Desserts', type: 'veg', price: 79, portionNote: '2 Scoop', image: IMAGES.dessertBrownie }),
  mk({ id: 'des-tutti-frutti-ice-cream', name: 'Tutti Frutti Ice Cream', category: 'Desserts', type: 'veg', price: 139, portionNote: '2 Scoop', image: IMAGES.dessertBrownie }),
  mk({ id: 'des-gulab-jamun', name: 'Gulab Jamun', category: 'Desserts', type: 'veg', price: 100, portionNote: '2pcs', image: IMAGES.dessertBrownie }),

  // =========================================================================
  // 22. SANDWICHES (Page 5)
  // =========================================================================
  mk({ id: 'snd-tandoori-paneer', name: 'Tandoori Paneer Sandwich', category: 'Sandwiches', type: 'veg', price: 109, image: IMAGES.sandwich }),
  mk({ id: 'snd-veg-grill', name: 'Veg Grill Sandwich', category: 'Sandwiches', type: 'veg', price: 99, image: IMAGES.sandwich }),
  mk({ id: 'snd-paneer-grill', name: 'Paneer Grill Sandwich', category: 'Sandwiches', type: 'veg', price: 109, image: IMAGES.sandwich }),
  mk({ id: 'snd-paneer-tikka', name: 'Paneer Tikka Sandwich', category: 'Sandwiches', type: 'veg', price: 109, image: IMAGES.sandwich }),
  mk({ id: 'snd-chicken', name: 'Chicken Sandwich', category: 'Sandwiches', type: 'non-veg', price: 109, image: IMAGES.sandwich }),
  mk({ id: 'snd-chicken-club', name: 'Chicken Club Sandwich', category: 'Sandwiches', type: 'non-veg', price: 159, image: IMAGES.sandwich, isBestseller: true }),
  mk({ id: 'snd-veg-club', name: 'Veg Club Sandwich', category: 'Sandwiches', type: 'veg', price: 149, image: IMAGES.sandwich }),
  mk({ id: 'snd-paneer-club', name: 'Paneer Club Sandwich', category: 'Sandwiches', type: 'veg', price: 159, image: IMAGES.sandwich }),
];

export const SPECIAL_MANDI_ITEMS = DARBAR_MENU_ITEMS.filter(
  (item) => item.category === 'Darbar Special Mandi'
);

export const KABAB_AND_TANDOORI_ITEMS = DARBAR_MENU_ITEMS.filter(
  (item) => item.category === 'Kababs' || item.category === 'Tandoori Non-Veg'
);
