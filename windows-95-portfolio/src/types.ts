export interface AppWindow {
  id: string;
  title: string;
  icon: string; // lucide icon name or emoji or custom identifier
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  width: number;
  height: number;
  x: number;
  y: number;
}

export interface Project {
  id: string;
  name: string;
  githubUrl: string;
  liveUrl?: string;
  releaseUrl?: string;
  primaryLanguage: string;
  description: string;
  bullets: string[];
  date: string;
}
