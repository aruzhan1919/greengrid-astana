export const formatNumber = (value: number, digits = 1): string =>
  new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

export const formatMoney = (thousandKzt: number): string =>
  `${new Intl.NumberFormat('ru-RU').format(Math.round(thousandKzt))} тыс. ₸`;

export const formatPercent = (value: number): string => `${formatNumber(value, 1)} %`;

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'short' }).format(
    new Date(iso),
  );
