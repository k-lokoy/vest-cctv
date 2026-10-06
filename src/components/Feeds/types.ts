export type FeedSource = {
  id: string;
  name: string;
  url: string;
}

export type Feed = {
  id: string;
  title: string;
  src: string;
  source: FeedSource;
}
