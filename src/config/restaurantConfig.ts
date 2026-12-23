/**
 * Centralized Darbar Cafe & Restaurant Configuration
 * Single source of truth for contact details, WhatsApp ordering, and delivery rules.
 */

export const RESTAURANT_WHATSAPP_NUMBER = "918809073024";

export const RESTAURANT_CONFIG = {
  name: "DARBAR CAFE & RESTAURANT",
  shortName: "DARBAR",
  tagline: "WHERE TASTE MEETS ROYALTY",
  hindiMotto: "अच्छा खाना... बेहतर माहौल... यहीं है दरबार",
  phoneDisplay: "+91 88090 73024",
  phoneRaw: "+918809073024",
  whatsappNumber: RESTAURANT_WHATSAPP_NUMBER,
  email: "orders@darbarrestaurant.com",
  address: "Darbar Cafe & Restaurant, Main Road",
  city: "Motihari, Bihar",
  openingHoursWeekday: "10:00 AM – 11:00 PM",
  openingHoursWeekend: "9:00 AM – 12:00 AM",
  // Set to null so delivery charges show "As confirmed by restaurant"
  // Change to a number (e.g., 40) only if a fixed delivery fee is configured.
  configuredDeliveryCharge: null as number | null,
};

export interface WhatsAppOrderItem {
  name: string;
  portionLabel?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions?: string;
}

export interface WhatsAppOrderPayload {
  customerName: string;
  customerMobile: string;
  orderType: "Home Delivery" | "Takeaway" | "Dine-In";
  address?: string;
  landmark?: string;
  items: WhatsAppOrderItem[];
  subtotal: number;
  discount?: number;
  couponCode?: string;
  deliveryCharge: number | null;
  grandTotal: number;
  specialInstructions?: string;
}

export function formatWhatsAppOrderMessage(payload: WhatsAppOrderPayload): string {
  const lines: string[] = [
    "DARBAR CAFE & RESTAURANT",
    "NEW FOOD ORDER",
    "",
    "CUSTOMER DETAILS",
    "",
    `Name: ${payload.customerName.trim()}`,
    `Mobile: ${payload.customerMobile.trim()}`,
    "",
    "ORDER TYPE",
    payload.orderType,
    "",
  ];

  if (payload.orderType === "Home Delivery") {
    lines.push("DELIVERY DETAILS");
    lines.push(`Address: ${(payload.address || "").trim()}`);
    lines.push(`Landmark: ${(payload.landmark || "").trim() || "N/A"}`);
    lines.push("");
  }

  lines.push("ORDER ITEMS");
  lines.push("");

  payload.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name}`);
    if (item.portionLabel) {
      lines.push(`   Portion: ${item.portionLabel}`);
    }
    lines.push(`   Quantity: ${item.quantity}`);
    lines.push(`   Price: ₹${item.unitPrice}`);
    lines.push(`   Total: ₹${item.totalPrice}`);
    if (item.specialInstructions && item.specialInstructions.trim()) {
      lines.push(`   Note: ${item.specialInstructions.trim()}`);
    }
    lines.push("");
  });

  lines.push("ORDER SUMMARY");
  lines.push("");
  lines.push(`Subtotal: ₹${payload.subtotal}`);
  if (payload.discount && payload.discount > 0) {
    lines.push(`Discount${payload.couponCode ? ` (${payload.couponCode})` : ""}: -₹${payload.discount}`);
  }
  if (payload.orderType === "Takeaway") {
    lines.push("Delivery Charges: ₹0 (Takeaway)");
  } else if (payload.deliveryCharge !== null && payload.deliveryCharge >= 0) {
    lines.push(`Delivery Charges: ${payload.deliveryCharge === 0 ? "FREE" : `₹${payload.deliveryCharge}`}`);
  } else {
    lines.push("Delivery Charges: As confirmed by restaurant");
  }
  lines.push(`Grand Total: ₹${payload.grandTotal}`);
  lines.push("");

  if (payload.specialInstructions && payload.specialInstructions.trim()) {
    lines.push("SPECIAL INSTRUCTIONS");
    lines.push(payload.specialInstructions.trim());
    lines.push("");
  }

  lines.push("Please confirm the availability and order.");

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): { url: string | null; error?: string } {
  const cleanNumber = (RESTAURANT_WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "");
  if (!cleanNumber || cleanNumber.length < 10) {
    return {
      url: null,
      error: "Restaurant WhatsApp number is not properly configured. Please call the restaurant directly.",
    };
  }
  return {
    url: `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`,
  };
}
