export default async function () {
  try {
    const response = await fetch("https://api.seven23.io/api/init");
    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Could not fetch pricing/terms data:", error.message);
    return {
      trial_period: 7,
      stripe_prices: [
        { price: "--" },
        { price: "--" },
      ],
      terms_and_conditions: "<p>Terms of service could not be loaded.</p>",
    };
  }
}
