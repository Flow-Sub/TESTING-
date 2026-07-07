export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  spanClass: string;
  aspectClass: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  category: string;
  image: string;
  rotation: string; // e.g. "-rotate-3", "rotate-6"
}
