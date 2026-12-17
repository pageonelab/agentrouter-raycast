import { Cache } from "@raycast/api";
import type { Story } from "./stories";

const history = new Cache({ namespace: "opportunity-opened" });
const key = "opened-v1";
function opened(): Record<string, number> {
  return JSON.parse(history.get(key) ?? "{}");
}
export function markOpened(story: Story) {
  if (!story.sourceChecked) return;
  const previous = opened();
  previous[story.id] = story.sourceChecked;
  const recent = Object.entries(previous)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 300);
  history.set(key, JSON.stringify(Object.fromEntries(recent)));
}

export function publicPicks(posts: Story[]) {
  const read = opened();
  function priority(p: Story) {
    const seen = read[p.id];
    const rising = (p.change ?? 0) >= 3 || (p.growth ?? 0) >= 15;
    if (!seen || (rising && (p.sourceChecked ?? 0) > seen)) return 0;
    return 1;
  }
  const byRead = [...posts].sort((a, b) => priority(a) - priority(b));
  const first = [
    byRead.find((s) => s.channel === "pain"),
    byRead.find((s) => s.channel === "switching"),
    byRead.find((s) => s.channel === "repos"),
    byRead.find((s) => s.channel === "launches" || s.channel === "requests"),
  ].filter((s): s is Story => !!s);
  return [...first, ...byRead.filter((s) => !first.includes(s))];
}
