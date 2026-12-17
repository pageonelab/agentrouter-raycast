import { Action, ActionPanel, Icon, LaunchProps, List } from "@raycast/api";
import { FeedForm } from "./create-feed";
import { icons } from "./icons";
import { Results } from "./results";
import { Channel, channels, stories } from "./stories";

export default function Browse({
  launchContext,
}: LaunchProps<{ launchContext: { story?: string } }>) {
  const story = stories.find((s) => s.id === launchContext?.story);
  if (story) return <Results channel={story.channel} selected={story.id} />;
  return (
    <List
      navigationTitle="Opportunity Radar"
      searchBarPlaceholder="Browse public channels…"
      selectedItemId="switching"
    >
      <List.Section
        title="Free channels"
        subtitle="Local preview · No sign-in needed"
      >
        {(Object.keys(channels) as Channel[]).map((id) => {
          const channel = channels[id];
          return (
            <List.Item
              key={id}
              id={id}
              icon={icons[id]}
              title={channel.title}
              subtitle={channel.description}
              accessories={[{ icon: Icon.ChevronRight }]}
              actions={
                <ActionPanel>
                  <Action.Push
                    title={"Open " + channel.title}
                    target={<Results channel={id} />}
                  />
                  <Action.Push
                    title="View All Posts"
                    icon={Icon.List}
                    target={<Results />}
                  />
                  <Action.Push
                    title="Create Custom Feed"
                    icon={Icon.Plus}
                    target={<FeedForm />}
                  />
                </ActionPanel>
              }
            />
          );
        })}
      </List.Section>
    </List>
  );
}
