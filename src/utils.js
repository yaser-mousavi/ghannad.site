export const finalPrice = (p) => Math.round((p.price * (100 - p.discount)) / 100);
export const fmt = (n) => `${Number(n).toLocaleString("fa-IR")} تومان`;
