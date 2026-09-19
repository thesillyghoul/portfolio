export interface ProjectResponse {
  id: string;
  slug: string;
  title: string;
  repo: string;
  description: string;
  techs: string[];
  live: string | null;
  created_at: string;
}

export interface ProjectInstance {
  id: string;
  slug: string;
  title: string;
  repo: string;
  description: string;
  techs: string[];
  live: string | null;
  createdAt: string;
}
