export const SHIPPING_FEE = 29.99;
export const FREE_SHIPPING_THRESHOLD = 150;

export const round = (value) => Math.round(value * 100) / 100;

export const formatPrice = (value) =>
  `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const calculateSummary = (cart) => {
  const selected = cart.filter((item) => item.checked);
  const selectedCount = selected.reduce((sum, item) => sum + item.count, 0);
  const productsTotal = round(selected.reduce((sum, item) => sum + item.count * item.product.price, 0));
  const shipping = selectedCount > 0 ? SHIPPING_FEE : 0;
  const discount = selectedCount > 0 && productsTotal >= FREE_SHIPPING_THRESHOLD ? shipping : 0;
  const grandTotal = round(productsTotal + shipping - discount);
  const missingForFreeShipping = round(FREE_SHIPPING_THRESHOLD - productsTotal);
  return { selectedCount, productsTotal, shipping, discount, grandTotal, missingForFreeShipping };
};