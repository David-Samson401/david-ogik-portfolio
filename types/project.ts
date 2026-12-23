export interface Project {
  id: string;
  title: string;
  /** One sentence: what it is. */
  summary: string;
  /** A short paragraph for the case study opening. */
  intro: string;
  image: string;
  imageAlt: string;
  /** Extra screenshot shown inside the case study. */
  detailImage?: { src: string; alt: string };
  stack: string[];
  year: number;
  liveUrl: string;
  /** Leave out while the repository is private. */
  githubUrl?: string;
  /** The project's own colours, used for its band on every page. */
  colors: { background: string; text: string };
  details: { heading: string; body: string }[];
}
