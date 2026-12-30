// Writes the account's current post and follower counts to stats.json.
// Run daily by .github/workflows/instagram-stats.yml.
import { writeFileSync, appendFileSync } from "node:fs";

const token = process.env.INSTAGRAM_TOKEN;
if (!token) {
  console.log("INSTAGRAM_TOKEN is not set, so stats.json is left as it is.");
  process.exit(0);
}

const url = new URL("https://graph.instagram.com/me");
url.searchParams.set("fields", "followers_count,media_count");
url.searchParams.set("access_token", token);

const response = await fetch(url);
const data = await response.json();
if (!response.ok || !Number.isInteger(data.followers_count) || !Number.isInteger(data.media_count)) {
  console.error("Instagram did not return the counts:", data.error?.message ?? response.status);
  process.exit(1);
}

const format = (n) => n.toLocaleString("en-US");
const stats = { posts: format(data.media_count), followers: format(data.followers_count) };
writeFileSync("stats.json", JSON.stringify(stats, null, 2) + "\n");
console.log("Saved", stats);

// Long-lived tokens expire after 60 days, so ask for a renewed one
const refreshUrl = new URL("https://graph.instagram.com/refresh_access_token");
refreshUrl.searchParams.set("grant_type", "ig_refresh_token");
refreshUrl.searchParams.set("access_token", token);

const refreshed = await (await fetch(refreshUrl)).json();
if (refreshed.access_token && refreshed.access_token !== token) {
  console.log(`::add-mask::${refreshed.access_token}`);
  if (process.env.GITHUB_ENV) {
    appendFileSync(process.env.GITHUB_ENV, `NEW_INSTAGRAM_TOKEN=${refreshed.access_token}\n`);
  }
} else if (!refreshed.access_token) {
  console.log("::warning::Could not renew the Instagram token:", refreshed.error?.message ?? "unknown error");
}
