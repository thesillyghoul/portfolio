import type { ProjectInstance, ProjectResponse } from "@/types/project";

export const transformProject = (project: ProjectResponse): ProjectInstance => ({
  id: project.id,
  slug: project.slug,
  title: project.title,
  repo: project.repo,
  description: project.description,
  techs: project.techs,
  live: project.live,
  createdAt: project.created_at
});
