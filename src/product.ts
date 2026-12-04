export type Product = {
  id: number;
  name: string;
  price: number;
};

export function calculateTotal(price: number, qty: number): number {
  return price * qty;
}
