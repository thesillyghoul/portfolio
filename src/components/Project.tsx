import type { ProjectInstance } from "@/types/project";
import { EyeIcon, RadioIcon, SquareArrowOutUpRightIcon } from "lucide-react";
import { getProjects } from "@/services/project";
import { useEffect, useState } from "react";
import { source } from "@/utils/image";
import Heading from "@/components/lib/Heading";
import Loading from "@/components/lib/Loading";
import Overlay from "@/components/lib/Overlay";

export default function Project() {
  const [loading, setLoading] = useState<boolean>(true);
  const [preview, setPreview] = useState<string | null>(null);
  const [projects, setProjects] = useState<ProjectInstance[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const fetchedProjects = await getProjects();
        setProjects(fetchedProjects);
      } catch (error: unknown) {
        console.error("Error: failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <>
      <main id="project" className="min-h-screen">
        <Heading>projects</Heading>
        {loading ? (
          <Loading title="Projects" className="min-h-[80vh]" />
        ) : (
          <main className="grid lg:grid-cols-2 gap-4 px-4">
            {projects.map((project) => (
              <div key={project.id} className="flex flex-col border-2 rounded-xl p-4 md:p-8">
                <h3 className="flex justify-between items-center gap-x-4 text-lg md:text-xl font-bold">
                  {project.title}
                  <a
                    aria-label="repository"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 w-5">
                    <SquareArrowOutUpRightIcon className="w-full" />
                  </a>
                </h3>
                <p className="text-sm md:text-base mt-6 mr-8 mb-4">{project.description}</p>
                <div className="flex justify-between items-center gap-x-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techs.map((tech) => (
                      <span
                        key={`${project.slug}-${tech}`}
                        className="text-xs px-2 pb-1/4 bg-secondary text-background rounded-xl">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.live ? (
                    <a
                      aria-label="preview"
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 w-5">
                      <RadioIcon className="w-full" />
                    </a>
                  ) : (
                    <button
                      aria-label="preview"
                      onClick={() => setPreview(project.slug)}
                      className="shrink-0 cursor-pointer w-5">
                      <EyeIcon className="w-full" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </main>
        )}
      </main>
      {preview !== null && (
        <Overlay isOpen={preview !== null} onClose={() => setPreview(null)}>
          <img
            src={source(preview)}
            alt="preview"
            className="h-full object-contain object-center rounded md:rounded-xl"
          />
        </Overlay>
      )}
    </>
  );
}
