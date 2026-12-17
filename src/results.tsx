import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useState } from "react";
import { FeedForm } from "./create-feed";
import { icons } from "./icons";
import { Feed, matches, related } from "./matching";
import { channels, Channel, Story, stories } from "./stories";

function Actions({
  story,
  seed,
  feed,
}: {
  story: Story;
  seed?: Story;
  feed?: Feed;
}) {
  const track = seed ?? story;
  return (
    <ActionPanel title={story.title}>
      <ActionPanel.Section>
        {seed ? (
          <Action.Push
            title="Track Similar Posts"
            icon={Icon.Pin}
            target={<FeedForm seed={track} />}
          />
        ) : (
          <Action.Push
            title="Find Similar Posts"
            icon={Icon.MagnifyingGlass}
            target={<Results seed={story} />}
          />
        )}
        {story.url && (
          <Action.OpenInBrowser title="Open Original Post" url={story.url} />
        )}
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
            shortcut={{ modifiers: ["cmd", "shift"], key: "t" }}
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
          shortcut={{ modifiers: ["cmd"], key: "n" }}
          target={<FeedForm />}
        />
        <Action.CopyToClipboard
          title="Copy Story"
          content={[story.title, story.summary, story.insight, story.url]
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
}: {
  channel?: Channel;
  seed?: Story;
  feed?: Feed;
  selected?: string;
}) {
  const [filter, setFilter] = useState<string>(channel ?? "all");
  const results = seed
    ? related(seed)
    : (feed
        ? matches(feed)
        : stories.filter((s) => filter === "all" || s.channel === filter)
      ).map((post) => ({ post, overlap: [] as string[] }));
  const title = seed
    ? "Similar to " + seed.title
    : (feed?.name ?? "Opportunity Radar");
  return (
    <List
      navigationTitle={title}
      isShowingDetail={results.length > 0}
      selectedItemId={selected}
      searchBarPlaceholder="Search posts, products and topics…"
      searchBarAccessory={
        !seed && !feed ? (
          <List.Dropdown
            tooltip="Filter by channel"
            value={filter}
            onChange={setFilter}
          >
            <List.Dropdown.Item title="All channels" value="all" />
            {Object.entries(channels).map(([id, c]) => (
              <List.Dropdown.Item
                key={id}
                title={c.title}
                value={id}
                icon={icons[id as Channel]}
              />
            ))}
          </List.Dropdown>
        ) : undefined
      }
    >
      <List.EmptyView
        icon={Icon.MagnifyingGlass}
        title="No matching examples"
        description="Try another topic or adjust the source filters."
        actions={
          feed ? (
            <ActionPanel>
              <Action.Push
                title="Edit Feed"
                target={<FeedForm feed={feed} />}
              />
            </ActionPanel>
          ) : undefined
        }
      />
      <List.Section
        title={seed ? "Similar posts" : (feed?.name ?? "Posts")}
        subtitle={results.length + " examples"}
      >
        {results.map(({ post, overlap }) => {
          const channel = channels[post.channel];
          const md = [
            "**" + channel.title + "**  ·  " + post.source,
            "## " + post.title,
            post.summary,
            "**" + channel.takeaway + "**  \n" + post.insight,
            seed ? "**Shared topics**  \n" + overlap.join(" · ") : "",
            post.url ? "[Open original post](" + post.url + ")" : "",
          ]
            .filter(Boolean)
            .join("\n\n");
          return (
            <List.Item
              key={post.id}
              id={post.id}
              title={post.title}
              icon={icons[post.channel]}
              keywords={[post.source, ...post.topics, post.product ?? ""]}
              accessories={[{ text: post.source }]}
              detail={<List.Item.Detail markdown={md} />}
              actions={<Actions story={post} seed={seed} feed={feed} />}
            />
          );
        })}
      </List.Section>
    </List>
  );
}
