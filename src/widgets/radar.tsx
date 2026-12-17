import {
  Action,
  ActionPanel,
  Icon,
  launchCommand,
  LaunchType,
  Widget,
} from "@raycast/api";
import { icons } from "../icons";
import { stories } from "../stories";
import { matches } from "../matching";
import { useLibrary } from "../storage";

function launch(
  name: "browse" | "similar" | "create-feed" | "feeds",
  context?: { story: string } | { feedId: string },
) {
  return launchCommand({
    name,
    type: LaunchType.UserInitiated,
    context,
  });
}

export default function Radar() {
  const { library, error } = useLibrary(true);
  const active = library?.feeds.find((f) => f.id === library.pin);
  const items = active ? matches(active) : stories.slice(0, 3);
  return (
    <Widget.List
      layout={Widget.List.Layout.Rows}
      isLoading={!library && !error}
      actions={
        <ActionPanel>
          {active && (
            <Action
              title="View Pinned Feed"
              icon={Icon.Pin}
              onAction={() => launch("feeds", { feedId: active.id })}
            />
          )}
          <Action
            title="Browse Public Channels"
            icon={Icon.Compass}
            onAction={() => launch("browse")}
          />
          <Action
            title="Create Custom Feed"
            icon={Icon.Plus}
            onAction={() => launch("create-feed")}
          />
          <Action
            title="Manage Feeds"
            icon={Icon.Rss}
            onAction={() => launch("feeds")}
          />
        </ActionPanel>
      }
    >
      {error || items.length === 0 ? (
        <Widget.EmptyState
          title={error ? "Cannot read feeds" : "No sample matches"}
          subtitle={
            error
              ? "Reopen Raycast to retry"
              : "Edit the pinned feed or browse public channels"
          }
        />
      ) : (
        items.slice(0, 12).map((s) => (
          <Widget.List.Item
            key={s.id}
            id={s.id}
            title={s.title}
            icon={{
              value: icons[s.channel],
              tooltip: (active?.name ?? "Opportunity Radar") + " · Preview",
            }}
            actions={
              <ActionPanel>
                <Action
                  title="View Story"
                  icon={Icon.Eye}
                  onAction={() => launch("browse", { story: s.id })}
                />
                <Action
                  title="Find Similar Posts"
                  icon={Icon.MagnifyingGlass}
                  onAction={() => launch("similar", { story: s.id })}
                />
                <Action
                  title="Track Similar Posts"
                  icon={Icon.Pin}
                  onAction={() => launch("create-feed", { story: s.id })}
                />
              </ActionPanel>
            }
          />
        ))
      )}
    </Widget.List>
  );
}
