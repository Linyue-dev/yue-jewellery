export interface ExchangeRateData {
  base: "CAD";
  date: "2026-04-03";
  rates: {
    CNY: number;
    USD: number;
    EUR: number;
  };
}

export async function fetchExchangeRates(): Promise<ExchangeRateData> {
  const response = await fetch(
    "https://api.exchangerate-api.com/v4/latest/CAD",
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch exchange rates: ${response.status}`);
  }
  const data = await response.json();

  // Map only the fields we need
  return {
    base: data.base_code,
    date: data.date,
    rates: {
      CNY: data.rates.CNY,
      USD: data.rates.USD,
      EUR: data.rates.EUR,
    },
  };
}
