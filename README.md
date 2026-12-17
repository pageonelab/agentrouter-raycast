# Opportunity Radar for Raycast

Spot a recurring product problem and turn it into a personal feed. Open a story in the Raycast widget, compare similar requests, then pin the ones you care about.

**Local preview** · The extension includes 25 examples across five channels. Some examples link to public discussions. The others illustrate possible requests, projects and launches. Source labels describe the examples. The extension does not fetch live posts, schedule searches or charge your wallet.

## Run on macOS

Install [Raycast](https://www.raycast.com/) with widget support and Node.js 22.22.2 or newer. The preview was tested with Raycast 2.17.1.

```sh
git clone https://github.com/pageonelab/agentrouter-raycast.git
cd agentrouter-raycast
npm ci
npm run dev
```

In Raycast, open **Manage Widgets**, enable **Opportunity Radar** and select **Done**. The widget, commands and forms follow your Raycast theme. You can also search for **Browse Public Channels** without enabling the widget.

## Try a time tracking feed

1. Open **Leaving Clockify** from the widget or the **Switching** channel.
2. Press Return for **Find Similar Posts**. Check what the requests have in common.
3. Press Return for **Track Similar Posts**. Edit the suggested products, topics or sources.
4. Choose **Continue to Save** to preview the matches. Choose **Save and Pin Locally**.
5. Open **Manage Feeds** and press ⌘ K to edit the feed, switch feeds or restore the public widget.

| Command | What you can do |
| --- | --- |
| Browse Public Channels | Explore Pain Points, Switching, Breakout Repos, New Launches and Feature Requests. |
| Find Similar Posts | Choose a starting example. Results are ranked by the number of shared topics. |
| Create Custom Feed | Enter comma-separated products or topics. Any phrase can match, within your selected sources. |
| Manage Feeds | View, edit, pin or delete saved feeds. Only one feed can be pinned at a time. |

## Accounts and privacy

Browsing, matching and saving work without signing in. Raycast stores feeds locally on your Mac. Deleting a pinned feed restores the public widget.

At the save step, press ⌘ K for two optional [AgentRouter](https://agentrouter.to) actions.

- **Continue with AgentRouter** registers an OAuth client for this installation, requests the `read` scope with PKCE and verifies the account using `/v1/me`. Raycast manages the tokens. Feed filters stay local even when connected.
- **Copy AgentRouter Prompt** copies a research request with your filters to the clipboard. You choose where to use it. Copying it does not run a search.

## Development

The example data lives in [stories.ts](src/stories.ts) and the matching rules in [matching.ts](src/matching.ts). Run `npm run typecheck` to check TypeScript or `npm run build` to build all commands and the widget.

## License

[MIT](LICENSE) · The radar icon uses artwork from [Lucide](https://lucide.dev/icons/radar). See [third-party notices](THIRD-PARTY-NOTICES).
