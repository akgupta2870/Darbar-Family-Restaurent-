import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, CartItem, AddOnOption, Offer, PortionOption } from '../types';
import { INITIAL_OFFERS } from '../data/mockData';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (
    menuItem: MenuItem,
    quantity?: number,
    addOns?: AddOnOption[],
    specialInstructions?: string,
    selectedPortion?: PortionOption
  ) => void;
  updateQuantity: (cartItemId: string, newQuantity: number) => void;
  changePortion: (cartItemId: string, newPortion: PortionOption) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  appliedCoupon: Offer | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  subtotal: number;
  deliveryFee: number;
  deliveryFeeConfirmedByRestaurant: boolean;
  discountAmount: number;
  grandTotal: number;
  totalItemsCount: number;
  orderType: 'Delivery' | 'Pickup' | 'Dine-In';
  setOrderType: (type: 'Delivery' | 'Pickup' | 'Dine-In') => void;
  tableNumber: string;
  setTableNumber: (table: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'darbar_active_cart_v2';
const COUPON_STORAGE_KEY = 'darbar_active_coupon_v2';
const ORDER_TYPE_STORAGE_KEY = 'darbar_order_type_v2';

const getUnitPrice = (item: MenuItem, portion?: PortionOption, addOns: AddOnOption[] = []): number => {
  const base = portion ? portion.price : item.price;
  const addOnTotal = addOns.reduce((sum, a) => sum + a.price, 0);
  return base + addOnTotal;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Offer | null>(() => {
    try {
      const saved = localStorage.getItem(COUPON_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orderType, setOrderType] = useState<'Delivery' | 'Pickup' | 'Dine-In'>(() => {
    try {
      const saved = localStorage.getItem(ORDER_TYPE_STORAGE_KEY);
      if (saved === 'Delivery' || saved === 'Pickup' || saved === 'Dine-In') return saved;
      return 'Delivery';
    } catch {
      return 'Delivery';
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState('Table 4');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (err) {
      console.error('Cart sync error:', err);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDER_TYPE_STORAGE_KEY, orderType);
    } catch {
      // safe fallback
    }
  }, [orderType]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch (err) {
      console.error('Coupon sync error:', err);
    }
  }, [appliedCoupon]);

  const addToCart = (
    menuItem: MenuItem,
    quantity = 1,
    addOns: AddOnOption[] = [],
    specialInstructions = '',
    selectedPortion?: PortionOption
  ) => {
    const resolvedPortion =
      selectedPortion ||
      (menuItem.portions && menuItem.portions.length > 0 ? menuItem.portions[0] : undefined);

    const unitPrice = getUnitPrice(menuItem, resolvedPortion, addOns);
    const portionId = resolvedPortion?.id || '';
    const sortedAddonIds = addOns.map((a) => a.id).sort().join(',');
    const cleanNote = specialInstructions.trim();

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => {
        const ciPortionId = ci.selectedPortion?.id || '';
        const ciSortedAddons = (ci.selectedAddOns || []).map((a) => a.id).sort().join(',');
        return (
          ci.menuItem.id === menuItem.id &&
          ciPortionId === portionId &&
          ciSortedAddons === sortedAddonIds &&
          (ci.specialInstructions || '').trim() === cleanNote
        );
      });

      if (existingIndex > -1) {
        return prev.map((ci, idx) => {
          if (idx !== existingIndex) return ci;
          const newQty = ci.quantity + quantity;
          return {
            ...ci,
            quantity: newQty,
            itemTotal: unitPrice * newQty,
          };
        });
      }

      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        menuItem,
        selectedPortion: resolvedPortion,
        quantity,
        selectedAddOns: addOns,
        specialInstructions: cleanNote,
        itemTotal: unitPrice * quantity,
      };
      return [newItem, ...prev];
    });
  };

  const updateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === cartItemId) {
          const unitPrice = getUnitPrice(item.menuItem, item.selectedPortion, item.selectedAddOns);
          return {
            ...item,
            quantity: newQuantity,
            itemTotal: unitPrice * newQuantity,
          };
        }
        return item;
      })
    );
  };

  const changePortion = (cartItemId: string, newPortion: PortionOption) => {
    setCartItems((prev) => {
      const target = prev.find((i) => i.id === cartItemId);
      if (!target) return prev;
      if (target.selectedPortion?.id === newPortion.id) return prev;

      const sortedTargetAddons = (target.selectedAddOns || []).map((a) => a.id).sort().join(',');
      const targetNote = (target.specialInstructions || '').trim();

      // Merge if same item + new portion + same add-ons + same note already exists
      const duplicate = prev.find((ci) => {
        if (ci.id === cartItemId) return false;
        const ciAddons = (ci.selectedAddOns || []).map((a) => a.id).sort().join(',');
        return (
          ci.menuItem.id === target.menuItem.id &&
          (ci.selectedPortion?.id || '') === newPortion.id &&
          ciAddons === sortedTargetAddons &&
          (ci.specialInstructions || '').trim() === targetNote
        );
      });

      if (duplicate) {
        const unitPrice = getUnitPrice(target.menuItem, newPortion, target.selectedAddOns);
        const mergedQty = duplicate.quantity + target.quantity;
        return prev
          .filter((i) => i.id !== cartItemId)
          .map((i) =>
            i.id === duplicate.id
              ? { ...i, quantity: mergedQty, itemTotal: unitPrice * mergedQty }
              : i
          );
      }

      const unitPrice = getUnitPrice(target.menuItem, newPortion, target.selectedAddOns);
      return prev.map((i) =>
        i.id === cartItemId
          ? { ...i, selectedPortion: newPortion, itemTotal: unitPrice * i.quantity }
          : i
      );
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);

  // Only charge delivery fee if explicitly configured in restaurantConfig.ts
  const configuredFee = RESTAURANT_CONFIG.configuredDeliveryCharge;
  const deliveryFeeConfirmedByRestaurant =
    orderType === 'Delivery' && configuredFee === null;
  const deliveryFee =
    orderType === 'Delivery' && subtotal > 0 && configuredFee !== null
      ? configuredFee
      : 0;

  let discountAmount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
      discountAmount = Math.min(discountAmount, 150);
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  if (appliedCoupon?.code === 'FREEDEL' && deliveryFee > 0) {
    discountAmount = deliveryFee;
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);
  const totalItemsCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const offer = INITIAL_OFFERS.find((o) => o.code === clean && o.isActive);

    if (!offer) {
      return { success: false, message: 'Invalid or expired coupon code' };
    }
    if (subtotal < offer.minOrder) {
      return {
        success: false,
        message: `Min order of ₹${offer.minOrder} required for ${offer.code} (Current: ₹${subtotal})`,
      };
    }

    setAppliedCoupon(offer);
    return { success: true, message: `Coupon ${offer.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        changePortion,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        subtotal,
        deliveryFee,
        deliveryFeeConfirmedByRestaurant,
        discountAmount,
        grandTotal,
        totalItemsCount,
        orderType,
        setOrderType,
        tableNumber,
        setTableNumber,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
