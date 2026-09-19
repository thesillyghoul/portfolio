import type { ProjectInstance, ProjectResponse } from "@/types/project";
import { transformProject } from "@/lib/supabase/transform";
import supabase from "@/lib/supabase/client";

export async function getProjects(): Promise<ProjectInstance[]> {
  const { data, error } = await supabase.from("projects").select<string, ProjectResponse>("*");

  if (!data || error) {
    if (error) console.error("Error fetching projects:", error.message);
    return [];
  }
  return data.map(transformProject);
}
