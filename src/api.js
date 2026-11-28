import { products } from "./products.js";

export async function getProducts() {
  return products.filter((p) => p.active);
}
