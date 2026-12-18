# Developing Opportunity Radar

## Run from source on macOS or Windows

Install [Raycast](https://www.raycast.com/) 2.16 or later, Git and Node.js 22.22.2 or later. Run these commands in Terminal or PowerShell.

```sh
git clone https://github.com/pageonelab/agentrouter-raycast.git
cd agentrouter-raycast
npm ci
npm run dev
```

Leave the development command running. Open **Browse Public Channels** in Raycast and add **Opportunity Radar** in **Manage Widgets**. No environment file, provider keys or local server are required. The extension reads public data from `https://api.agentrouter.to` only.

To [test a distribution build](https://developers.raycast.com/basics/prepare-an-extension-for-store) before submitting a Store PR, let the first development build finish registering the extension, stop it with Ctrl+C, then run `npm run build`. Reopen the command or widget in Raycast. The local installation uses the same live data and runs without a development server. Running `npm run dev` again restores live reloading.

## Validate changes

Run `npm run build` first to generate the manifest types. Then run `npm run typecheck` and `npm run lint`. Test the distribution build in Raycast before submitting it.

Keep API keys and provider credentials on the server. Before sharing logs, screenshots or bug reports, remove authorization headers, sign-in links, private feed filters and wallet details.

## Prepare the Store submission

Make changes in this repository. The Store submission lives under `extensions/opportunity-radar` in a fork of [raycast/extensions](https://github.com/raycast/extensions). Export a reviewed commit from this repository to a clean directory. The export contains only tracked extension files.

```sh
git archive --format=tar --output=../opportunity-radar.tar HEAD -- src assets metadata package.json package-lock.json tsconfig.json eslint.config.js README.md CHANGELOG.md THIRD-PARTY-NOTICES .gitignore .gitattributes
```

Check the submission branch for upstream edits before replacing the extension directory. Compare its contents against the export, including removed files. Push the submission branch to update the existing pull request.
