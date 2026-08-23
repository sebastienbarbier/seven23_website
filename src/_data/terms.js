import { readFile } from "node:fs/promises";
import path from "node:path";

const CACHE_PATH = path.resolve(process.cwd(), ".cache/init.json");

const FALLBACK = {
  trial_period: 7,
  monthly_price: "4.5",
  yearly_price: "45",
  stripe_prices: [
    { price: 4.5, currency: "EUR", duration: 1 },
    { price: 45, currency: "EUR", duration: 12 },
  ],
  terms_and_conditions: "<p>Terms of service could not be loaded.</p>",
  terms_and_conditions_date: null,
  contact: null,
};

function formatPrice(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "--";
  return Number.isInteger(n) ? String(n) : String(n);
}

function normalize(data) {
  const prices = (Array.isArray(data.stripe_prices) ? data.stripe_prices : [])
    .filter((item) => item && item.enabled !== false)
    .map(({ price, currency, duration }) => ({ price, currency, duration }));

  const monthly = prices.find((item) => item.duration === 1) ?? prices[0];
  const yearly = prices.find((item) => item.duration === 12) ?? prices[1];

  return {
    trial_period: data.trial_period ?? FALLBACK.trial_period,
    monthly_price: monthly ? formatPrice(monthly.price) : FALLBACK.monthly_price,
    yearly_price: yearly ? formatPrice(yearly.price) : FALLBACK.yearly_price,
    stripe_prices: prices.length ? prices : FALLBACK.stripe_prices,
    terms_and_conditions:
      data.terms_and_conditions || FALLBACK.terms_and_conditions,
    terms_and_conditions_date: data.terms_and_conditions_date ?? null,
    contact: data.contact ?? null,
  };
}

export default async function () {
  try {
    const raw = await readFile(CACHE_PATH, "utf8");
    return normalize(JSON.parse(raw));
  } catch (error) {
    console.warn(
      "Could not read cached init data (.cache/init.json). Run the fetch-init script before building.",
      error.message
    );
    return FALLBACK;
  }
}
