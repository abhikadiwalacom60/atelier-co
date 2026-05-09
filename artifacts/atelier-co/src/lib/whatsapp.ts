import { Product } from "../data/products";

const WHATSAPP_NUMBER = "919999999999";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function inquireMessage(product: Product, variant?: any, qty: number = 1): string {
  let msg = `Hello Atelier & Co., I'm interested in the ${product.name}`;
  if (variant) {
    msg += ` (${variant.colorName})`;
  }
  msg += `. Quantity: ${qty}. Could you share details regarding availability and delivery?`;
  return msg;
}

export function showroomMessage(showroom: any): string {
  return `Hello, I'd like to book an appointment to visit the ${showroom.name} showroom in ${showroom.city}.`;
}

export function roomPlannerMessage(quizAnswers: any, products: Product[]): string {
  return `Hello, I completed the room planner quiz. My style is ${quizAnswers.style} and I'm interested in discussing a design consultation based on my moodboard.`;
}

export function bulkInquireMessage(products: Product[]): string {
  const names = products.map((p) => p.name).join(", ");
  return `Hello Atelier & Co., I would like to inquire about the following items from my wishlist: ${names}.`;
}
