import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency = "FCFA"): string {
  return new Intl.NumberFormat("fr-FR").format(price) + " " + currency;
}

export function formatSurface(surface: number): string {
  return new Intl.NumberFormat("fr-FR").format(surface) + " m²";
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
