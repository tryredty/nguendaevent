import type { RentalProduct } from "./product";

export type CartItem = {
  product: RentalProduct;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
  isOpen: boolean;
};
