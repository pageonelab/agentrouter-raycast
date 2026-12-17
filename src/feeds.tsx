import {
  Action,
  ActionPanel,
  Alert,
  Color,
  confirmAlert,
  Icon,
  LaunchProps,
  List,
  showToast,
  Toast,
} from "@raycast/api";
import { FeedForm, promptFor } from "./create-feed";
import { matches } from "./matching";
import { Results } from "./results";
import { deleteFeed, pinFeed, useLibrary } from "./storage";

export default function Feeds({
  launchContext,
}: LaunchProps<{ launchContext: { feedId?: string } }>) {
  const { library, error } = useLibrary();
  const current = library?.feeds.find(
    (feed) => feed.id === launchContext?.feedId,
  );
  if (current) return <Results feed={current} />;
  const create = (
    <Action.Push
      title="Create Custom Feed"
      icon={Icon.Plus}
      shortcut={{ modifiers: ["cmd"], key: "n" }}
      target={<FeedForm />}
    />
  );
  return (
    <List
      isLoading={!library && !error}
      searchBarPlaceholder="Search saved feeds…"
    >
      <List.EmptyView
        icon={Icon.Rss}
        title={error ? "Cannot read saved feeds" : "No saved feeds"}
        description={
          error
            ? "Try opening this command again."
            : "Create a feed to personalize the widget."
        }
        actions={<ActionPanel>{create}</ActionPanel>}
      />
      {library?.feeds.map((feed) => {
        const active = feed.id === library.pin;
        return (
          <List.Item
            key={feed.id}
            title={feed.name}
            subtitle={matches(feed).length + " examples"}
            icon={
              active ? { source: Icon.Pin, tintColor: Color.Green } : Icon.Rss
            }
            accessories={
              active
                ? [{ tag: { value: "On widget", color: Color.Green } }]
                : []
            }
            actions={
              <ActionPanel>
                <Action.Push
                  title="View Matches"
                  icon={Icon.Eye}
                  target={<Results feed={feed} />}
                />
                <Action
                  title={active ? "Restore Public Widget" : "Pin to Widget"}
                  icon={active ? Icon.PinDisabled : Icon.Pin}
                  onAction={async () => {
                    await pinFeed(active ? undefined : feed.id);
                    await showToast({
                      style: Toast.Style.Success,
                      title: active
                        ? "Public widget restored"
                        : "Pinned " + feed.name,
                    });
                  }}
                />
                <Action.Push
                  title="Edit Feed"
                  icon={Icon.Pencil}
                  shortcut={{ modifiers: ["cmd"], key: "e" }}
                  target={<FeedForm feed={feed} />}
                />
                <Action.CopyToClipboard
                  title="Copy AgentRouter Prompt"
                  content={promptFor(feed)}
                />
                {create}
                <Action
                  title="Delete Feed"
                  style={Action.Style.Destructive}
                  icon={Icon.Trash}
                  shortcut={{ modifiers: ["ctrl"], key: "x" }}
                  onAction={async () => {
                    if (
                      await confirmAlert({
                        title: "Delete “" + feed.name + "”?",
                        primaryAction: {
                          title: "Delete",
                          style: Alert.ActionStyle.Destructive,
                        },
                      })
                    )
                      await deleteFeed(feed.id);
                  }}
                />
              </ActionPanel>
            }
          />
        );
      })}
    </List>
  );
}
