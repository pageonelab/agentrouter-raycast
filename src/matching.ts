import { Story, Source } from "./stories";

export type Feed = {
  id: string;
  name: string;
  products: string[];
  terms: string[];
  sources: Source[];
};

export function terms(value: string) {
  return [
    ...new Set(
      value
        .split(/[,，]/)
        .map((t) => t.trim())
        .filter(Boolean),
    ),
  ];
}

export function related(seed: Story, pool: Story[]) {
  return pool
    .filter((post) => post.id !== seed.id)
    .map((post) => ({
      post,
      overlap: seed.topics.filter((t) => post.topics.includes(t)),
    }))
    .filter((match) => match.overlap.length > 0)
    .sort((a, b) => b.overlap.length - a.overlap.length);
}

export function matches(feed: Feed, pool: Story[]) {
  return pool.filter((post) => {
    if (!feed.sources.includes(post.source)) return false;
    const haystack = [
      post.product,
      post.title,
      post.headline,
      post.summary,
      post.insight,
      ...post.topics,
    ]
      .join(" ")
      .toLowerCase();
    return [...feed.products, ...feed.terms].some((term) =>
      haystack.includes(term.toLowerCase()),
    );
  });
}
