// Editorial examples for the offline preview. Do not infer live activity or rankings.
export const sources = ["Reddit", "X", "GitHub", "Product Hunt"] as const;
export type Source = (typeof sources)[number];
export const channels = {
  pain: {
    title: "Pain Points",
    description: "Frustrations with existing tools",
    takeaway: "What would help",
  },
  switching: {
    title: "Switching",
    description: "People looking for alternatives",
    takeaway: "Must-have feature",
  },
  repos: {
    title: "Breakout Repos",
    description: "Fast-growing projects on GitHub",
    takeaway: "Why it stands out",
  },
  launches: {
    title: "New Launches",
    description: "New products on Product Hunt",
    takeaway: "Who it helps",
  },
  requests: {
    title: "Feature Requests",
    description: "Ideas from open-source users",
    takeaway: "Requested behavior",
  },
};
export type Channel = keyof typeof channels;

export type Story = {
  id: string;
  channel: Channel;
  source: Source;
  title: string;
  summary: string;
  insight: string;
  topics: string[];
  product?: string;
  url?: string;
};

export const stories: Story[] = [
  {
    id: "clockify",
    channel: "switching",
    source: "Reddit",
    title: "Leaving Clockify",
    summary:
      "A long-time user wants a free, open-source timer for Linux and Android. They need to review a full year of work without piecing together monthly reports.",
    insight:
      "Export a year of time entries to one spreadsheet, including categories and durations.",
    topics: ["Time tracking", "Annual reports", "CSV export", "Offline timers"],
    product: "Clockify",
    url: "https://www.reddit.com/r/ProductivityApps/comments/1ylqq19/",
  },
  {
    id: "pdf",
    channel: "pain",
    source: "Reddit",
    title: "Slow PDF exports",
    summary:
      "An editor freezes while exporting a report with dozens of images. The designer splits it into four files just to meet a deadline.",
    insight: "Show progress and let editing continue during large exports.",
    topics: ["PDF", "Export", "Background tasks"],
  },
  {
    id: "folio",
    channel: "repos",
    source: "GitHub",
    title: "Local-first editor",
    summary:
      "A Markdown editor saves plain files locally. A small team can review changes in Git and keep editing on a flight.",
    insight:
      "The same notes open in any editor, with a readable revision history.",
    topics: ["Local-first", "Notes", "Markdown"],
    product: "Folio",
  },
  {
    id: "toggl",
    channel: "pain",
    source: "Reddit",
    title: "Yearly totals in Toggl",
    summary:
      "A freelancer wants a single file with hours, projects and billable rates for the tax year. Combining monthly spreadsheets takes an afternoon.",
    insight:
      "A date range picker and one CSV export would remove the manual work.",
    topics: ["Time tracking", "Annual reports", "CSV export"],
    product: "Toggl",
  },
  {
    id: "dates",
    channel: "launches",
    source: "Product Hunt",
    title: "Dateleaf",
    summary:
      "Turn a school notice or conference agenda into calendar events. Review the dates before adding them to a calendar.",
    insight: "Parents who receive schedules in PDFs and screenshots.",
    topics: ["PDF", "Calendar", "Automation"],
    product: "Dateleaf",
  },
  {
    id: "focus",
    channel: "requests",
    source: "GitHub",
    title: "Single-task focus mode",
    summary:
      "People want to pick one list and see only the next task. Finishing it should reveal the next one automatically.",
    insight:
      "Hide the backlog during a focus session and bring it back on demand.",
    topics: ["To-do lists", "Focus", "Automation"],
    product: "Task Kit",
  },
  {
    id: "mate",
    channel: "switching",
    source: "Reddit",
    title: "Replacing Todo Mate",
    summary:
      "A user wants the same simple daily checklist on their phone and in a browser, including a free web version.",
    insight: "Recurring tasks should only appear on the days they are due.",
    topics: ["To-do lists", "Calendar", "Automation"],
    product: "Todo Mate",
    url: "https://www.reddit.com/r/ProductivityApps/comments/1ykpfw6/",
  },
  {
    id: "linux",
    channel: "requests",
    source: "GitHub",
    title: "An offline Linux timer",
    summary:
      "A consultant moves between client sites with unreliable Wi-Fi. They want to start a timer without a connection and sync later.",
    insight:
      "Queue entries locally and handle overlapping timers on reconnect.",
    topics: ["Time tracking", "Offline timers", "Local-first"],
    product: "Timebox",
  },
  {
    id: "alternatives",
    channel: "switching",
    source: "X",
    title: "Toggl alternatives",
    summary:
      "A two-person studio needs a timer with project reports and a predictable price. The team wants to keep its historical data.",
    insight: "Import old entries and export time by client.",
    topics: ["Time tracking", "CSV export", "Pricing"],
    product: "Toggl",
  },
  {
    id: "timer",
    channel: "launches",
    source: "Product Hunt",
    title: "Timer Grove",
    summary:
      "An offline menu bar timer groups work by project and prepares a spreadsheet for each client.",
    insight: "Freelancers who need to invoice more than one project each week.",
    topics: ["Time tracking", "Offline timers", "CSV export"],
    product: "Timer Grove",
  },
  {
    id: "kit",
    channel: "repos",
    source: "GitHub",
    title: "CLI for small agents",
    summary:
      "A terminal tool records every tool call in plain text so developers can replay a failing step.",
    insight: "A short, shareable trace makes it easier to reproduce a bug.",
    topics: ["Developer tools", "AI agents", "Debugging"],
    product: "Pocketkit",
  },
  {
    id: "sync",
    channel: "pain",
    source: "X",
    title: "Mobile sync conflicts",
    summary:
      "Writing a note on a phone and editing it later on a laptop sometimes produces two copies.",
    insight: "Show the difference between the copies before merging.",
    topics: ["Local-first", "Notes", "Sync"],
  },
  {
    id: "notes",
    channel: "switching",
    source: "X",
    title: "Moving off cloud notes",
    summary:
      "A writer wants to keep years of notes on disk and search them without an account.",
    insight: "Preserve internal links and attachments during migration.",
    topics: ["Notes", "Local-first", "Markdown"],
  },
  {
    id: "sift",
    channel: "repos",
    source: "GitHub",
    title: "Search across notes",
    summary:
      "A small indexer searches local Markdown, PDFs and code snippets in one pass.",
    insight: "The index stays on the device and updates only changed files.",
    topics: ["Notes", "Local-first", "PDF", "Search"],
    product: "Sift",
  },
  {
    id: "markdown",
    channel: "requests",
    source: "GitHub",
    title: "Export to Markdown",
    summary:
      "Teams want to review exported notes in a pull request without losing comments or internal links.",
    insight: "Keep images in a linked folder and preserve stable filenames.",
    topics: ["Markdown", "Notes", "Export"],
    product: "Slate",
  },
  {
    id: "calendar",
    channel: "pain",
    source: "Reddit",
    title: "Dates buried in PDFs",
    summary:
      "A parent has to copy dates out of school announcements and screenshots into a family calendar.",
    insight:
      "Extract upcoming events and let the parent confirm them before importing.",
    topics: ["PDF", "Calendar", "Automation"],
    url: "https://www.reddit.com/r/ProductivityApps/comments/1ykkjfu/",
  },
  {
    id: "relay",
    channel: "repos",
    source: "GitHub",
    title: "Run tests in parallel",
    summary:
      "A test runner distributes slow tests across workers based on previous timings.",
    insight: "Developers can replay the failed group locally.",
    topics: ["Developer tools", "Debugging", "Background tasks"],
    product: "Relay",
  },
  {
    id: "slate",
    channel: "launches",
    source: "Product Hunt",
    title: "Slate Notes",
    summary:
      "A shared notebook with local drafts, quick search and plain Markdown exports.",
    insight: "Small teams that want portable meeting notes.",
    topics: ["Notes", "Search", "Markdown"],
    product: "Slate",
  },
  {
    id: "debug",
    channel: "requests",
    source: "GitHub",
    title: "Replay a failed tool call",
    summary:
      "Developers want to inspect which step caused a long-running agent task to fail.",
    insight: "Replay one step with edited arguments and a clear cost preview.",
    topics: ["AI agents", "Debugging", "Developer tools"],
    product: "Pocketkit",
  },
  {
    id: "repair",
    channel: "repos",
    source: "GitHub",
    title: "Local PDF toolkit",
    summary:
      "A command-line utility compresses image-heavy files without sending them to a server.",
    insight: "Batch compression can run overnight on a laptop.",
    topics: ["PDF", "Export", "Developer tools"],
    product: "Paperstack",
  },
  {
    id: "paste",
    channel: "launches",
    source: "Product Hunt",
    title: "Pastekit",
    summary:
      "A keyboard-first tool keeps reusable code snippets available across editors.",
    insight: "Developers who frequently switch between a terminal and an IDE.",
    topics: ["Developer tools", "Search", "Local-first"],
    product: "Pastekit",
  },
  {
    id: "inbox",
    channel: "switching",
    source: "Reddit",
    title: "A simpler team inbox",
    summary:
      "A small studio wants to move away from per-seat pricing while keeping shared replies and saved searches.",
    insight: "A fixed team price and easy export of conversations.",
    topics: ["Pricing", "Search", "Export"],
  },
  {
    id: "alert",
    channel: "pain",
    source: "X",
    title: "Too many reminders",
    summary:
      "A personal calendar and a work calendar both send alerts for the same meeting.",
    insight: "Group duplicate events and choose one reminder.",
    topics: ["Calendar", "Sync", "Focus"],
  },
  {
    id: "quiet",
    channel: "launches",
    source: "Product Hunt",
    title: "Quiet Queue",
    summary:
      "Choose a project and work through one task at a time with notifications paused.",
    insight: "People who need fewer distractions when they start a task.",
    topics: ["Focus", "To-do lists"],
    product: "Quiet Queue",
  },
  {
    id: "repeat",
    channel: "requests",
    source: "GitHub",
    title: "Recurring reminders",
    summary:
      "A checklist should reset only on chosen weekdays and skip missed days.",
    insight:
      "Allow a repeat rule per task with a clear preview of the next date.",
    topics: ["Calendar", "To-do lists", "Automation"],
    product: "Task Kit",
  },
];
