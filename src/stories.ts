export const sources = ["Reddit", "X", "GitHub", "Product Hunt"] as const;
export type Source = (typeof sources)[number];
export const channels = {
  pain: {
    title: "Pain Points",
    description: "Frustrations with existing tools",
  },
  switching: {
    title: "Switching",
    description: "People looking for alternatives",
  },
  repos: {
    title: "Breakout Repos",
    description: "Trending on GitHub",
  },
  launches: {
    title: "New Launches",
    description: "Product Hunt daily leaders",
  },
  requests: {
    title: "Feature Requests",
    description: "Ideas from open GitHub issues",
  },
};
export type Channel = keyof typeof channels;

export type Story = {
  id: string;
  channel: Channel;
  source: Source;
  title: string;
  headline: string;
  byline: string;
  age: string;
  activity: string;
  summary: string;
  insight: string;
  topics: string[];
  product?: string;
  url: string;
  section?: string;
  rank?: number;
  change?: number;
  debut?: boolean;
  growth?: number;
  sourceChecked?: number;
  stale?: boolean;
  partial?: boolean;
  published?: string;
};

export function openTitle(story: Story) {
  if (story.channel === "repos") return "Open Repository";
  if (story.channel === "requests") return "Open Issue";
  return "Open on " + story.source;
}

export function trackTitle(story: Story) {
  if (story.channel === "repos") return "Track Repository";
  if (story.channel === "launches") return "Track This Product";
  return story.channel === "requests"
    ? "Track Similar Issues"
    : "Track Similar Posts";
}
