export const formatMoney = (amountCents: number): string => {
  const amountMzn = amountCents / 100;
  return new Intl.NumberFormat('pt-MZ', {
    style: 'currency',
    currency: 'MZN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountMzn);
};

export const parseMznToCents = (value: string): number => {
  const clean = value.replace(/[^0-9,.-]/g, '').replace(',', '.');
  const num = parseFloat(clean);
  return isNaN(num) ? 0 : Math.round(num * 100);
};