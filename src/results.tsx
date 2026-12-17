import { useRadar } from "./radar";
import { Action, ActionPanel, Icon, List, Keyboard } from "@raycast/api";
import { useEffect, useState } from "react";
import { markOpened } from "./picks";
import { FeedForm } from "./create-feed";
import { channelTile, sourceIcons } from "./icons";
import { storyDetail } from "./detail";
import { Feed, related } from "./matching";
import { channels, Channel, Source, Story } from "./stories";

function Actions({
  story,
  seed,
  feed,
}: {
  story: Story;
  seed?: Story;
  feed?: Feed;
}) {
  return (
    <ActionPanel title={story.title}>
      <ActionPanel.Section>
        {seed ? (
          <Action.Push
            title="Track Similar Posts"
            icon={Icon.Pin}
            target={<FeedForm seed={seed} />}
          />
        ) : (
          <Action.Push
            title="Find Similar Posts"
            icon={Icon.MagnifyingGlass}
            target={<Results seed={story} />}
          />
        )}
        <Action.OpenInBrowser title="Open Original Post" url={story.url} />
        {!seed && (
          <Action.Push
            title="Track Similar Posts"
            icon={Icon.Pin}
            target={<FeedForm seed={story} />}
          />
        )}
        {story.product && (
          <Action.Push
            title="Track This Product"
            icon={Icon.Bell}
            shortcut={{
              macOS: { modifiers: ["cmd", "shift"], key: "t" },
              Windows: { modifiers: ["ctrl", "shift"], key: "t" },
            }}
            target={<FeedForm seed={story} mode="product" />}
          />
        )}
        {story.product && (
          <Action.Push
            title="Track My Competitors"
            icon={Icon.ArrowLeftRight}
            target={<FeedForm seed={story} mode="competitors" />}
          />
        )}
      </ActionPanel.Section>
      <ActionPanel.Section>
        {feed && (
          <Action.Push
            title="Edit Feed"
            icon={Icon.Pencil}
            target={<FeedForm feed={feed} />}
          />
        )}
        <Action.Push
          title="Create Custom Feed"
          icon={Icon.Plus}
          shortcut={Keyboard.Shortcut.Common.New}
          target={<FeedForm />}
        />
        <Action.CopyToClipboard
          title="Copy Story"
          content={[
            story.headline,
            story.summary,
            story.insight,
            story.url,
            "Opportunity Radar",
          ]
            .filter(Boolean)
            .join("\n")}
        />
      </ActionPanel.Section>
    </ActionPanel>
  );
}

export function Results({
  channel,
  seed,
  feed,
  selected,
  source,
}: {
  channel?: Channel;
  seed?: Story;
  feed?: Feed;
  selected?: string;
  source?: Source;
}) {
  const [filter, setFilter] = useState<string>(channel ?? "all");
  const [topic, setTopic] = useState<string>("all");
  const { posts: stories, pool, label, forFeed, checks, loading } = useRadar();
  const scheduled = checks.find((c) => c.id === feed?.id);
  const similar = seed ? related(seed, pool) : [];
  const shared = new Set(similar.flatMap(({ overlap }) => overlap));
  const mainTopic = seed?.topics[0];
  const allTopics =
    mainTopic && similar.every(({ overlap }) => overlap.includes(mainTopic))
      ? mainTopic
      : "All topics";
  const results = seed
    ? similar.filter(
        ({ overlap }) => topic === "all" || overlap.includes(topic),
      )
    : (feed
        ? forFeed(feed)
        : stories.filter(
            (s) =>
              (!source || source === s.source) &&
              (filter === "all" || s.channel === filter),
          )
      ).map((post) => ({ post, overlap: [] as string[] }));
  const [focused, setFocused] = useState<string | undefined>(selected);
  const visible = results.find(({ post }) => post.id === focused)?.post;
  useEffect(() => {
    if (!visible?.sourceChecked || feed) return;
    const timer = setTimeout(() => markOpened(visible), 900);
    return () => clearTimeout(timer);
  }, [visible?.id, visible?.sourceChecked, feed]);
  const groups = new Map<string, typeof results>();
  for (const entry of results) {
    const group =
      (!seed && !feed && filter !== "all" && entry.post.section) ||
      (seed || feed
        ? results.length + (results.length === 1 ? " match" : " matches")
        : filter === "repos"
          ? "Recent projects"
          : "Recent");
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(entry);
  }
  const title = seed ? "Similar posts" : (feed?.name ?? "Search posts");
  return (
    <List
      isLoading={loading}
      navigationTitle="Opportunity Radar"
      isShowingDetail={results.length > 0}
      selectedItemId={focused}
      onSelectionChange={(id) => setFocused(id ?? undefined)}
      searchBarPlaceholder={title}
      searchBarAccessory={
        seed ? (
          <List.Dropdown
            tooltip="Filter similar posts by topic"
            value={topic}
            onChange={setTopic}
          >
            <List.Dropdown.Item title={allTopics} value="all" />
            {seed.topics
              .filter((t) => shared.has(t) && t !== allTopics)
              .map((t) => (
                <List.Dropdown.Item key={t} value={t} title={t} />
              ))}
          </List.Dropdown>
        ) : !feed ? (
          <List.Dropdown
            tooltip="Filter by channel"
            value={filter}
            onChange={setFilter}
          >
            <List.Dropdown.Item title="All channels" value="all" />
            {Object.entries(channels)
              .filter(
                ([id]) =>
                  !source ||
                  stories.some(
                    (post) => post.channel === id && post.source === source,
                  ),
              )
              .map(([id, c]) => (
                <List.Dropdown.Item
                  key={id}
                  title={c.title}
                  value={id}
                  icon={channelTile(id as Channel)}
                />
              ))}
          </List.Dropdown>
        ) : undefined
      }
    >
      <List.EmptyView
        icon={Icon.MagnifyingGlass}
        title={scheduled ? "No scheduled matches yet" : "No matching posts"}
        description={
          scheduled
            ? "Manage daily updates on the dashboard."
            : "Try another topic or adjust the source filters."
        }
        actions={
          seed ? (
            <ActionPanel>
              <Action.Push
                title="Track Similar Posts"
                target={<FeedForm seed={seed} />}
              />
            </ActionPanel>
          ) : feed ? (
            <ActionPanel>
              <Action.Push
                title="Edit Feed"
                target={<FeedForm feed={feed} />}
              />
            </ActionPanel>
          ) : undefined
        }
      />
      {[...groups].map(([name, entries]) => (
        <List.Section
          key={name}
          title={name}
          subtitle={
            scheduled
              ? "Daily updates · " + scheduled.status
              : seed
                ? "Related posts"
                : [source, entries[0]?.post.stale ? "Cached" : label]
                    .filter(Boolean)
                    .join(" · ")
          }
        >
          {entries.map(({ post, overlap }) => {
            return (
              <List.Item
                key={post.id}
                id={post.id}
                title={post.title}
                icon={{ value: sourceIcons[post.source], tooltip: post.byline }}
                keywords={[
                  post.source,
                  post.headline,
                  post.byline,
                  ...post.topics,
                  post.product ?? "",
                ]}
                accessories={[
                  {
                    text: post.age,
                    tooltip: post.activity,
                  },
                ]}
                detail={
                  <List.Item.Detail
                    markdown={storyDetail(post, seed, overlap)}
                  />
                }
                actions={<Actions story={post} seed={seed} feed={feed} />}
              />
            );
          })}
        </List.Section>
      ))}
    </List>
  );
}
