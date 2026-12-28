import { copyAvatar } from "../../lib/avatars.js";

const IGNORE_USERS = ["sebastienbarbier", "dependabot[bot]"];

// Without a token, GitHub limits requests by address, and shared CI runners are
// often over that limit.
const headers = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

async function fetchContributors(repo) {
  const response = await fetch(
    `https://api.github.com/repos/sebastienbarbier/${repo}/contributors`,
    { headers }
  );
  if (!response.ok) {
    throw new Error(`GitHub API ${repo}: ${response.status}`);
  }
  return response.json();
}

export default async function () {
  try {
    const [seven23, seven23Server] = await Promise.all([
      fetchContributors("seven23"),
      fetchContributors("seven23_server"),
    ]);

    const merged = [...seven23, ...seven23Server]
      .filter((c) => !IGNORE_USERS.includes(c.login))
      .reduce((acc, contributor) => {
        if (!acc[contributor.id]) {
          acc[contributor.id] = { ...contributor };
        } else {
          acc[contributor.id].contributions += contributor.contributions;
        }
        return acc;
      }, {});

    const contributors = Object.values(merged).sort(
      (a, b) => b.contributions - a.contributions
    );
    return Promise.all(
      contributors.map(async (contributor) => ({
        ...contributor,
        avatar: await copyAvatar(contributor),
      }))
    );
  } catch (error) {
    console.warn("Could not fetch contributors:", error.message);
    return [];
  }
}
