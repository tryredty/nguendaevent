export type QuoteStatus = "nouveau" | "en cours" | "traité" | "archivé";

export type QuoteRequest = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  event_type: string;
  event_date: string | null;
  location: string | null;
  guests: number | null;
  services: string[] | null;
  budget: string | null;
  message: string | null;
  contact_preference: string;
  cart_items?: {
    id: string;
    title: string;
    category: string;
    quantity: number;
    price: number;
    unit?: string;
  }[] | null;
  total_amount?: number | null;
  status: QuoteStatus;
  created_at: string;
};

export const quoteStatuses: QuoteStatus[] = ["nouveau", "en cours", "traité", "archivé"];

export const quoteStatusClass = (status: string) =>
  status
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .toLowerCase();
