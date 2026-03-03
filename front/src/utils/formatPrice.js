export const formatPrice = (value) => {
  if (value === null || value === undefined) return "";

  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};
