export function formatMoney(cents: number, currency = 'MZN'): string {
  // O locale pt omite o separador em números de 4 dígitos; 'always' mantém 2 200,00 e 18 500,00 coerentes.
  const opts = { style: 'currency', currency, useGrouping: 'always' } as unknown as Intl.NumberFormatOptions;
  return new Intl.NumberFormat('pt-MZ', opts).format(cents / 100);
}

// Converte "450", "450,50" ou "450.50" em centavos. Devolve NaN se inválido.
export function toCents(input: string): number {
  const n = Number(input.replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : NaN;
}
