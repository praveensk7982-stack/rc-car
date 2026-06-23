export const formatPrice = (price) => `$${price.toFixed(2)}`;

export const getDiscountPercent = (originalPrice, price) => {
  if (originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};
