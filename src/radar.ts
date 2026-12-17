import { Cache } from "@raycast/api";
import { isDeepStrictEqual } from "node:util";
import { useEffect, useState } from "react";
import { api, readChecks } from "./account";
import { type Feed, matches } from "./matching";
import type { Story } from "./stories";

type Match = Pick<
  Story,
  "id" | "channel" | "title" | "headline" | "source" | "summary" | "topics"
> &
  Partial<Story> & { url: string; published: string };
type Check = {
  id: string;
  status: "stopped" | "active" | "paused" | "error";
  warning?: "low" | "paused";
  filters: Omit<Feed, "id">;
  matches: Match[];
  cap: string;
  next?: string;
  cost?: string;
  checked?: string;
};
type Snapshot = { balance: string; feeds: Check[] };
const cache = new Cache({ namespace: "opportunity-public" });
const key = "screened-v4";

// Shared boilerplate in issue titles is not a reason to recommend a post.
const genericTopics = new Set([
  "ability",
  "add",
  "allow",
  "better",
  "different",
  "enable",
  "feat",
  "multiple",
  "please",
  "same",
  "support",
  "useful",
  "you",
]);

function issueTitle(text: string) {
  return (
    text.replace(
      /^(?:\[(?:feature(?: request)?|feat)\]|(?:feature(?: request)?|feat):)\s*/i,
      "",
    ) || text
  );
}
function cached(): { at: number; posts: Story[] } | undefined {
  const value = cache.get(key);
  if (!value) return;
  const data = JSON.parse(value) as { at: number; posts: Story[] };
  const posts = data.posts.filter(
    (s) =>
      s.sourceChecked &&
      Date.now() - s.sourceChecked < 86400000 &&
      (!(
        s.channel === "pain" ||
        s.channel === "switching" ||
        s.channel === "requests"
      ) ||
        Date.now() - Date.parse(s.published ?? "") <
          (s.channel === "requests" ? 168 : 72) * 3600000),
  );
  return posts.length || !data.posts.length
    ? { at: data.at, posts }
    : undefined;
}

function story(item: Match): Story {
  const minutes = Math.floor((Date.now() - Date.parse(item.published)) / 60000);
  const age =
    !Number.isFinite(minutes) || minutes < 0
      ? item.source
      : minutes < 60
        ? minutes + "m"
        : minutes < 1440
          ? Math.floor(minutes / 60) + "h"
          : Math.floor(minutes / 1440) + "d";
  const topics = [...new Set(item.topics)].filter(
    (topic) => !genericTopics.has(topic.toLowerCase()),
  );
  const issue = item.channel === "requests";
  return {
    ...item,
    title: issue ? issueTitle(item.title) : item.title,
    headline: issue ? issueTitle(item.headline) : item.headline,
    byline: item.byline || item.source,
    age: item.rank
      ? "#" + item.rank
      : item.section === "Launching Today"
        ? "Today"
        : age,
    activity:
      [
        item.debut && item.channel === "repos" ? "New to the chart" : undefined,
        item.change && item.change > 0
          ? "↑ " + item.change + " places"
          : undefined,
        item.activity || (!item.rank ? item.published : undefined),
      ]
        .filter(Boolean)
        .join(" · ") ||
      item.section ||
      "Original post",
    topics,
    insight: topics.join(" · "),
  };
}

async function loadPublic() {
  const previous = cached();
  if (previous && Date.now() - previous.at < 300000) return previous.posts;
  const response = await fetch(api + "/v1/raycast/public", {
    signal: AbortSignal.timeout(9000),
  });
  if (!response.ok) throw Error("No public data");
  const { channels } = (await response.json()) as {
    channels: {
      matches: Match[];
      stale: boolean;
      partial: boolean;
      checked: string;
    }[];
  };
  // Interleave channels so one source does not take over the first page.
  const all = channels
    .flatMap(({ matches, partial, stale, checked }) =>
      matches.map((m, index) => ({
        m: {
          ...m,
          partial,
          stale,
          sourceChecked: m.sourceChecked ?? Date.parse(checked),
        },
        index,
      })),
    )
    .sort((a, b) => a.index - b.index);
  const seen = new Set<string>();
  const posts = all
    .filter(({ m }) => {
      if (seen.has(m.id)) return false;
      seen.add(m.id);
      return true;
    })
    .map(({ m }) => story(m));
  cache.set(key, JSON.stringify({ at: Date.now(), posts }));
  return posts;
}

let syncing: Promise<unknown> | undefined;
function sync() {
  if (!syncing)
    syncing = readChecks().finally(() => {
      syncing = undefined;
    });
  return syncing;
}

// Both the cache and the API return new objects on every poll.
function updateIfChanged<T>(next: T) {
  return (current: T) => (isDeepStrictEqual(current, next) ? current : next);
}

export function useRadar() {
  const [posts, setPosts] = useState(() => cached()?.posts ?? []);
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [offline, setOffline] = useState(false);
  const [syncError, setSyncError] = useState(false);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let live = true;
    async function refresh() {
      await Promise.all([
        loadPublic().then(
          (data) => {
            if (live) {
              setPosts(updateIfChanged(data));
              setOffline(false);
            }
          },
          () => {
            if (live) {
              setOffline(true);
              setPosts(updateIfChanged(cached()?.posts ?? []));
            }
          },
        ),
        sync().then(
          (data) => {
            if (live) {
              setSnapshot(updateIfChanged(data as Snapshot | undefined));
              setSyncError(false);
            }
          },
          () => {
            if (live) {
              setSnapshot(undefined);
              setSyncError(true);
            }
          },
        ),
      ]);
      if (live) setLoading(false);
    }
    void refresh();
    const timer = setInterval(refresh, 60000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [revision]);
  const checks = snapshot?.feeds ?? [];
  const combined = [...checks.flatMap((c) => c.matches.map(story)), ...posts];
  const pool = [...new Map(combined.map((s) => [s.id, s])).values()];
  const label = offline ? (posts.length ? "Cached" : "Offline") : "Public";
  function forFeed(feed: Feed) {
    const check = checks.find((c) => c.id === feed.id);
    return check ? check.matches.map(story) : matches(feed, posts);
  }
  return {
    refresh: () => setRevision((i) => i + 1),
    posts,
    checks,
    balance: snapshot?.balance,
    pool,
    label,
    loading,
    syncError,
    forFeed,
  };
}
