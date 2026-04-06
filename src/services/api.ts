export interface ExchangeRateData {
  base: "CAD";
  date: string;
  rates: {
    CNY: number;
    USD: number;
    EUR: number;
    GBP: number;
    AUD: number;
    JPY: number;
    KRW: number;
  };
}

/**
 * Fetch the latest CAD exchange rates from the API.
 * @returns xchange rate data including CAD to CNY, USD, and EUR.
 */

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
    base: data.base,
    date: data.date,
    rates: {
      CNY: data.rates.CNY,
      USD: data.rates.USD,
      EUR: data.rates.EUR,
      GBP: data.rates.GBP,
      AUD: data.rates.AUD,
      JPY: data.rates.JPY,
      KRW: data.rates.KRW,
    },
  };
}
