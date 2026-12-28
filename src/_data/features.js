// Every screen has a dark version, except Nomads, which needs a connected account.
const NO_DARK = ["nomads-800.webp", "dashboard-1100.webp"];

function shot(file, webp, width, height, alt, kind) {
  return {
    dark: NO_DARK.includes(webp) ? null : `/images/screenshots/dark/${webp}`,
    src: `/images/screenshots/${file}`,
    webp: `/images/screenshots/opt/${webp}`,
    width,
    height,
    alt,
    kind,
  };
}

export default {
  dashboard: shot(
    "hero-dashboard-ipad.png",
    "hero-ipad-1600.webp",
    2732,
    2048,
    "Seven23 dashboard on iPad: month and year totals, a 30-day and 7-day trend, an income and expense chart, pending payments, and a three-month calendar. Figures are sample data.",
    "tablet"
  ),
  dashboardPortrait: shot(
    "feature-dashboard-ipad-portrait.png",
    "dashboard-1100.webp",
    2048,
    2732,
    "Seven23 dashboard on iPad in portrait, with monthly totals and charts. Figures are sample data.",
    "tablet"
  ),
  transactions: shot(
    "feature-transactions-ipad.png",
    "transactions-1400.webp",
    2732,
    2048,
    "Seven23 transactions for a month on iPad: balance, category totals, pending payments, and a day-by-day list with amounts in more than one currency. Figures are sample data.",
    "tablet"
  ),
  transactionForm: shot(
    "feature-transaction-iphone.png",
    "transaction-form-800.webp",
    1179,
    2556,
    "Add transaction form on iPhone: name, income or expense, amount, currency, date, category, pending payment, exchange price, and recurrent transaction.",
    "phone"
  ),
  categories: shot(
    "feature-categories-iphone.png",
    "categories-phone-800.webp",
    1179,
    2556,
    "A Seven23 category on iPhone, with an income and expense chart and the transactions in that category, including original amounts in other currencies. Figures are sample data.",
    "phone"
  ),
  changes: shot(
    "feature-changes-ipad.png",
    "changes-1400.webp",
    2732,
    2048,
    "Seven23 changes screen on iPad: a list of currencies and the exchange rates recorded for Swiss francs. Figures are sample data.",
    "tablet"
  ),
  report: shot(
    "feature-report-ipad.png",
    "report-1100.webp",
    2048,
    2732,
    "Seven23 report on iPad for a chosen date range: income, expenses, balance, activity calendars, an income and expense chart, and a category breakdown. Figures are sample data.",
    "tablet"
  ),
  convertor: shot(
    "feature-convertor-iphone.png",
    "convertor-800.webp",
    1179,
    2556,
    "Seven23 convertor on iPhone, showing one amount in euros beside yen, Swiss francs, baht, and US dollars. Figures are sample data.",
    "phone"
  ),
  search: shot(
    "feature-search-iphone.png",
    "search-800.webp",
    1179,
    2556,
    "Seven23 search on iPhone for the word ticket, listing the matching train and bus tickets. Figures are sample data.",
    "phone"
  ),
  nomads: shot(
    "feature-nomads-iphone.png",
    "nomads-800.webp",
    1179,
    2556,
    "Seven23 social screen on iPhone, with a Nomad List connection so trips can sit next to expenses.",
    "phone"
  ),
};
