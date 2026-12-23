import { Offer, Customer, Order, RestaurantSettings } from '../types';
import { DARBAR_MENU_ITEMS, IMAGES } from './menuData';
import { RESTAURANT_CONFIG, RESTAURANT_WHATSAPP_NUMBER } from '../config/restaurantConfig';

export const heroImg = IMAGES.hero;
export const butterChickenImg = IMAGES.butterChicken;
export const biryaniImg = IMAGES.biryaniPdf;
export const paneerTikkaImg = IMAGES.tandoorVeg;
export const dalMakhaniImg = IMAGES.dalMakhaniStudio;
export const darbarInteriorImg = IMAGES.interior;
export const darbarFeastImg = IMAGES.feast;
export const darbarLogoCoverImg = IMAGES.logoCover;
export const darbarCoffeeCupImg = IMAGES.coffeeCup;

export const INITIAL_RESTAURANT_SETTINGS: RestaurantSettings = {
  name: RESTAURANT_CONFIG.name,
  tagline: RESTAURANT_CONFIG.tagline,
  phone: RESTAURANT_CONFIG.phoneDisplay,
  whatsappNumber: RESTAURANT_WHATSAPP_NUMBER,
  email: RESTAURANT_CONFIG.email,
  address: RESTAURANT_CONFIG.address,
  city: RESTAURANT_CONFIG.city,
  openingHours: `${RESTAURANT_CONFIG.openingHoursWeekday} (Weekdays) · ${RESTAURANT_CONFIG.openingHoursWeekend} (Fri–Sun)`,
  minOrderValue: 150,
  freeDeliveryThreshold: 499,
  defaultDeliveryFee: 0,
  acceptingOrders: true,
};

export const INITIAL_MENU_ITEMS = DARBAR_MENU_ITEMS;

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'off-1',
    code: 'DARBAR20',
    title: '20% OFF on your first order',
    description: 'Welcome offer for new guests ordering directly from Darbar.',
    discountType: 'percentage',
    discountValue: 20,
    minOrder: 299,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isActive: true,
    badge: 'Welcome',
  },
  {
    id: 'off-2',
    code: 'WEEKEND100',
    title: 'Flat ₹100 OFF on Family Feasts',
    description: 'Flat ₹100 off on orders above ₹799 for weekend gatherings.',
    discountType: 'flat',
    discountValue: 100,
    minOrder: 799,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isActive: true,
    badge: 'Family Deal',
  },
  {
    id: 'off-3',
    code: 'ROYAL50',
    title: 'Flat ₹50 OFF on Orders Above ₹499',
    description: 'Enjoy royal savings on your direct WhatsApp order.',
    discountType: 'flat',
    discountValue: 50,
    minOrder: 499,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isActive: true,
    badge: 'Direct Order',
  },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Rahul Sharma',
    phone: '+91 98112 34567',
    email: 'rahul.sharma@example.com',
    totalOrders: 5,
    totalSpent: 2890,
    lastOrderDate: '2 days ago',
    favoriteDish: 'Chicken Al-Faham Mandi',
  },
  {
    id: 'cust-2',
    name: 'Priya Malhotra',
    phone: '+91 98223 45678',
    email: 'priya.m@example.com',
    totalOrders: 3,
    totalSpent: 1540,
    lastOrderDate: 'Yesterday',
    favoriteDish: 'Paneer Butter Masala',
  },
];

const butterMasala = DARBAR_MENU_ITEMS.find((i) => i.id === 'mcc-butter-masala') || DARBAR_MENU_ITEMS[0];
const paneerButter = DARBAR_MENU_ITEMS.find((i) => i.id === 'mcv-paneer-butter-masala') || DARBAR_MENU_ITEMS[1];
const butterNaan = DARBAR_MENU_ITEMS.find((i) => i.id === 'brd-butter-naan') || DARBAR_MENU_ITEMS[2];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'DB1024',
    orderId: 'DB1024',
    customerId: 'cust-1',
    customerName: 'Rahul Sharma',
    phone: '+91 98112 34567',
    email: 'rahul.sharma@example.com',
    orderType: 'Delivery',
    items: [
      {
        id: 'sample-1',
        menuItem: paneerButter,
        quantity: 2,
        selectedAddOns: [],
        itemTotal: paneerButter.price * 2,
      },
      {
        id: 'sample-2',
        menuItem: butterNaan,
        quantity: 4,
        selectedAddOns: [],
        itemTotal: butterNaan.price * 4,
      },
    ],
    subtotal: paneerButter.price * 2 + butterNaan.price * 4,
    deliveryFee: 0,
    discount: 0,
    total: paneerButter.price * 2 + butterNaan.price * 4,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    orderStatus: 'Preparing',
    deliveryAddress: 'Main Road, Motihari',
    createdAt: '20 mins ago',
    estimatedDeliveryMinutes: 35,
    statusHistory: [
      { status: 'Received', timestamp: '20 mins ago' },
      { status: 'Confirmed', timestamp: '18 mins ago' },
      { status: 'Preparing', timestamp: '10 mins ago' },
    ],
  },
  {
    id: 'DB1023',
    orderId: 'DB1023',
    customerId: 'cust-2',
    customerName: 'Priya Malhotra',
    phone: '+91 98223 45678',
    email: 'priya.m@example.com',
    orderType: 'Pickup',
    items: [
      {
        id: 'sample-3',
        menuItem: butterMasala,
        selectedPortion: butterMasala.portions?.[1],
        quantity: 1,
        selectedAddOns: [],
        itemTotal: butterMasala.portions?.[1]?.price || butterMasala.price,
      },
    ],
    subtotal: butterMasala.portions?.[1]?.price || butterMasala.price,
    deliveryFee: 0,
    discount: 0,
    total: butterMasala.portions?.[1]?.price || butterMasala.price,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    orderStatus: 'Ready',
    createdAt: '35 mins ago',
    estimatedDeliveryMinutes: 5,
    statusHistory: [
      { status: 'Received', timestamp: '35 mins ago' },
      { status: 'Ready', timestamp: '5 mins ago' },
    ],
  },
];
