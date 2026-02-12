export function formatPrice(price) {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
}

export function formatWeight(weight, unit = 'گرم') {
  if (weight >= 1000) return (weight / 1000) + ' کیلوگرم';
  return new Intl.NumberFormat('fa-IR').format(weight) + ' ' + unit;
}
