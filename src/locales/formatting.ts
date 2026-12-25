export const formatPrice = (price: number, language: string) =>
  new Intl.NumberFormat(language, {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0,
  }).format(price);

export const formatSeconds = (milliseconds: number, language: string) =>
  new Intl.NumberFormat(language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(milliseconds / 1000);

export const formatClock = (milliseconds: number) => {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};
