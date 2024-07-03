export interface Project {
  id: string | null;
  name: string;
  description: string;
  technologyUsed: string;
  duration: string;
  order: number;
  media: string;
  mediaFile?: File | null;
  youtubeLink?: string;
}
