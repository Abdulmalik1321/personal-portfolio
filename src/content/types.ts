import type { sections, projects, jobs, mentionedRepos } from "./structure";

export type Lang = "en" | "ar";
export type Section = (typeof sections)[number];
export type ProjectId = (typeof projects)[number];

type Project = {
  status: string;
  summary: string;
  work: string[];
  layers: [string[], string[], string[]];
  scope?: string;
};

export type Content = {
  name: string;
  headline: string;
  description: string;
  intro: string;
  location: string;
  nav: Record<Section, string>;
  skip: string;
  menu: string;
  cv: string;
  contact: string;
  top: string;
  selected: string;
  details: string;
  close: string;
  diagram: string;
  layers: [string, string, string];
  visit: string;
  mentionsTitle: string;
  mentions: Record<(typeof mentionedRepos)[number], { name: string; description: string }>;
  projects: Record<ProjectId, Project>;
  jobs: Record<(typeof jobs)[number], { org: string; role: string; period: string; work: string[] }>;
  skills: { title: string; body: string }[];
  qualifications: { name: string; org: string; detail: string; period?: string }[];
  more: string;
  other: string[];
  languages: string;
};
