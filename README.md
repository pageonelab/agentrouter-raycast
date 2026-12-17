# Opportunity Radar

See what people wish their tools could do. Find a problem on Reddit or X, compare similar posts, and pin a feed to your Raycast widget on macOS or Windows.

**Public channels and local feeds are free.** You can use both without an account. Optional daily searches use [AgentRouter](https://www.agentrouter.to) credits after you approve them on the dashboard.

## Run from source on macOS or Windows

Install [Raycast](https://www.raycast.com/) 2.16 or later, Git and Node.js 22.22.2 or later. Run these commands in Terminal or PowerShell.

```sh
git clone https://github.com/pageonelab/agentrouter-raycast.git
cd agentrouter-raycast
npm ci
npm run dev
```

Leave the development command running. Open **Browse Public Channels** in Raycast and add **Opportunity Radar** in **Manage Widgets**. No environment file, provider keys or local server are required. The extension reads live data from `https://api.agentrouter.to`.

## Find a problem worth solving

Open **Browse Public Channels** and choose a channel. Select an item and press Enter to open the original Reddit or X post, GitHub repository or issue, or Product Hunt page.

| Channel | What you’ll find |
| --- | --- |
| Pain Points | Tasks people struggle with on Reddit and X |
| Switching | People looking for alternatives and explaining why they switched |
| Breakout Repos | Projects on GitHub Trending |
| New Launches | Today’s Product Hunt launches and yesterday’s top picks |
| Feature Requests | Open GitHub issues asking for new features |

AgentRouter refreshes the public channels every six hours. Rankings reflect each source, including discussion, recent growth, and how new a post is.

## Follow a topic

Suppose a small team is moving from Slack to Discord to cut costs. How many other teams are looking for a cheaper chat app?

1. Select a post. If you see a related post count under **Explore**, click it to compare discussions. The **Compare Related Posts** command lists only discussions that have matches.
2. Choose **Track Similar Posts** to edit the products, topics, and sources. You can start a feed even if there are no related posts yet.
3. Choose **Continue to Save** to preview local matches, then **Save and Pin Locally**.
4. In **Manage Widgets**, enable **Opportunity Radar**. Choose **Cards** for larger headlines or **Compact List** for more posts.

Comparison runs locally. It looks for two or more shared terms in discussion titles and skips common words. It does not start a web search or use credits. Choose **Track Repository** on GitHub Trending or **Track This Product** on Product Hunt to start a feed for a specific project.

To start from scratch, open **Create Custom Feed**. Try `Slack, Discord, Microsoft Teams` under **Products** and `team chat, meeting notes` under **Include**. Local feeds match any listed product or phrase in the public posts from your selected sources.

Use **Manage Feeds** to edit a feed, pin a different one, or restore the public widget. Only one feed can be pinned at a time.

## Optional paid searches

Daily updates run a separate search for your filters, even when Raycast is closed.

1. In **Manage Feeds**, choose **Set up Daily Updates**. Sign in to AgentRouter with the same account in Raycast and your browser.
2. Review the filters, UTC hour, and daily spending limit per feed. Choose $0.05, $0.10, or $0.25. You can turn on email alerts for low balances and skipped updates.
3. Choose **Enable daily updates** on the dashboard to authorize recurring searches. A completed search can cost credits even if it finds no matches.

If your balance is too low, the search is skipped at no charge. Add funds to resume at the next scheduled time.

**To stop future charges**, open [Raycast settings in AgentRouter](https://www.agentrouter.to/signin?next=/settings/raycast) and choose **Stop updates**. An in-progress search may still be charged. Editing or deleting a local feed, disconnecting your account, or uninstalling the extension leaves the schedule in place. Review and approve edits on the dashboard to change an existing schedule.

## Privacy

- Local matching runs on this device. Raycast caches public results for up to 24 hours and keeps up to 300 story IDs and timestamps to prioritize unread posts.
- AgentRouter uses GPT-6 Luna to screen public titles and excerpts for spam and relevance. This review excludes your private filters and scheduled results.
- **Sync Scheduled Feeds** uses read-only OAuth access to retrieve your feeds, matches, and balance. Raycast stores the tokens. When you set up daily updates, your draft filters travel to the dashboard in the URL fragment.
- **Copy AgentRouter Prompt** copies text to the clipboard.

## Contributing

Run `npm run typecheck`, `npm run lint` and `npm run build` before submitting changes. Raycast may require an organization member to sign in to the Raycast CLI to validate the publisher.

Keep API keys and provider credentials on the server. Before sharing logs, screenshots or bug reports, remove authorization headers, sign-in links, private feed filters and wallet details. Never paste secrets into a public issue or pull request.

## License

[MIT](LICENSE) · The app icon is the AgentRouter brand mark. See [third-party notices](THIRD-PARTY-NOTICES) for [Lucide](https://lucide.dev/) icons and source marks.
