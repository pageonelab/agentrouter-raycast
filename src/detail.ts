import { environment } from "@raycast/api";
import { palette } from "./icons";
import { channels, Story } from "./stories";

// Raycast treats backslash-escaped brackets and parentheses as math.
export function plain(s: string) {
  return s
    .replace(/[\\`*_{}<>#+.!|~&-]/g, "\\$&")
    .replaceAll("[", "&#91;")
    .replaceAll("]", "&#93;");
}

// Keep the badge and its metadata on one baseline.
function label(text: string, color: string, metadata?: string) {
  const muted = environment.appearance === "dark" ? "#b4b4be" : "#5f6069";
  const width = Math.ceil(text.length * 6.6 + 15);
  const escape = (s: string) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${metadata ? 434 : 220}" height="${metadata ? 24 : 18}"
    font-family="-apple-system, Segoe UI, system-ui, sans-serif">
    ${
      metadata
        ? `
      <rect width="${width}" height="24" rx="6" fill="${color}" fill-opacity=".13"/>
      <text x="${width / 2}" y="16" text-anchor="middle" font-size="12" font-weight="500" fill="${color}">${escape(text)}</text>
      <text x="${width + 12}" y="16.5" font-size="13" fill="${muted}">${escape(metadata)}</text>`
        : `<text y="14" font-size="14" font-weight="600" fill="${color}">${escape(text)}</text>`
    }
  </svg>`;
  const alt = metadata ? text + " · " + metadata : text;
  return `![${plain(alt)}](data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")})`;
}

export function storyDetail(post: Story, seed?: Story, overlap: string[] = []) {
  const channel = channels[post.channel];
  const color = palette[seed?.channel ?? post.channel][environment.appearance];
  const topic = channel.title;
  const takeaway = seed ? "Why it matches" : "Topics";
  const explanation = "Both posts mention " + overlap.join(" and ") + ".";
  // Public excerpts can end mid-word. Keep the source link in reach on both platforms.
  const sharedHeadline = post.summary.startsWith(post.headline);
  const splitWord =
    sharedHeadline &&
    /[\p{L}\p{N}]$/u.test(post.headline) &&
    /^[\p{L}\p{N}]/u.test(post.summary.slice(post.headline.length));
  const headline = splitWord
    ? post.headline.replace(/\s+\S+$/, "")
    : post.headline.trimEnd();
  const excerpt = sharedHeadline
    ? post.summary.slice(headline.length).trim()
    : post.summary;
  const summary =
    excerpt.length > 200
      ? excerpt
          .slice(0, 200)
          .replace(/\s+\S*$/, "")
          .trimEnd() + "…"
      : excerpt;
  const link = `[Open on ${post.source}](${post.url.replaceAll("(", "%28").replaceAll(")", "%29")})`;
  return [
    label(topic, color, post.byline),
    "## " + plain(headline),
    plain(
      [post.rank ? "#" + post.rank : undefined, post.activity]
        .filter(Boolean)
        .join(" · "),
    ),
    plain(summary),
    (seed || post.insight) &&
      label(takeaway, color) +
        "  \n" +
        plain(seed ? explanation : post.insight),
    "![](icons/external.png?raycast-width=14&raycast-height=14)  " + link,
    post.sourceChecked &&
      plain(
        [
          post.stale ? "Cached" : post.partial ? "Partial update" : "Updated",
          new Date(post.sourceChecked).toLocaleString(undefined, {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          }),
        ].join(" · "),
      ),
  ]
    .filter(Boolean)
    .join("\n\n");
}
