import { expect, test } from "bun:test";
import { calculateTotal } from "../src/product";

test("menghitung total harga produk dengan benar", () => {
  expect(calculateTotal(750000, 2)).toBe(1500000);
});
