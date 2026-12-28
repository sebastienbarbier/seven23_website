const headers = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

/** 113 stays 113, 1240 becomes 1.2k. */
const short = (count) =>
  count < 1000 ? String(count) : `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;

// The number of stars when the site is built. Without an answer from GitHub the
// links stay and the number is left out, so the site never shows a wrong one.
export default async function () {
  try {
    const response = await fetch(
      "https://api.github.com/repos/sebastienbarbier/seven23",
      { headers }
    );
    if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
    const { stargazers_count: count } = await response.json();
    return Number.isInteger(count) && count > 0 ? { stars: short(count) } : {};
  } catch (error) {
    console.warn("Could not fetch the number of stars:", error.message);
    return {};
  }
}
