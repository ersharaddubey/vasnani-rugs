export const FREE_SHIPPING_AT = 25000;

export function orderTotals(items: { price: string | number; quantity?: number }[], discountPercent = 0) {
  const subtotal = items.reduce((sum, p) => sum + (parseFloat(String(p.price)) || 0) * (p.quantity || 1), 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : subtotal <= 10000 ? 500 : 300;
  const discount = (subtotal * discountPercent) / 100;
  return { subtotal, shipping, discount, total: subtotal - discount + shipping };
}
