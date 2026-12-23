export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  name: string;
  /** What it is, in a few words */
  kind: string;
  summary: string;
  year: number;
  role: string;
  stack: string[];
  image: ProjectImage;
  gallery?: (ProjectImage & { caption: string })[];
  /** Leave out while the repository is private: visitors would get a 404 */
  codeUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  sections: { heading: string; text: string[] }[];
}

export interface EarlierProject {
  name: string;
  summary: string;
  codeUrl: string;
  liveUrl: string;
}
