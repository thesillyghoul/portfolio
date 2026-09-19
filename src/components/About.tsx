import { ExternalLinkIcon } from "lucide-react";
import { currentYear } from "@/utils/date";
import { source } from "@/utils/image";
import Heading from "@/components/lib/Heading";
import Line from "@/components/lib/Line";
import config from "@/config";

export default function About() {
  return (
    <section id="whoami" className="min-h-screen text-center">
      <Heading>about me</Heading>
      <div className="grid gap-x-5 gap-y-3 lg:grid-cols-2 items-center">
        <img src={source("profile")} alt="profile" className="mx-auto h-72 md:h-96 lg:h-164" />
        <div className="flex flex-col justify-center mt-8 px-4 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="text-sm md:text-base md:border-x-2 px-4">
              <h3 className="border-x-2 md:border-x-0 text-xl mb-2 md:mb-4 tracking-wider">Experience</h3>
              <p className="truncate">{currentYear - config.meta.bigBang}.5+ years</p>
              <p className="truncate">Hands-on Development</p>
            </div>
            <div className="text-sm md:text-base md:border-x-2 px-4">
              <h3 className="border-x-2 md:border-x-0 text-xl mb-2 md:mb-4 tracking-wider">Profession</h3>
              <p className="truncate">{config.job.position}</p>
              <p className="truncate">{config.job.location}</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4">
            <h3 className="font-bold text-2xl md:text-3xl mt-16">{config.meta.profession}</h3>
            <Line className="w-1/4" />
            <div className="text-sm md:text-base">
              <p>I focus on writing clean, optimized code and constantly building side projects.</p>
              <p>Always eager to explore new technologies and collaborate on cool ideas.</p>
            </div>
            <a
              href="https://thesillyghoul.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-sm md:text-base hover:text-secondary transition-colors duration-250">
              <span>Have a project in mind? Let's connect.</span> <ExternalLinkIcon className="w-5" />
            </a>
            <Line className="w-1/2" />
            <Line className="w-1/4" />
          </div>
        </div>
      </div>
    </section>
  );
}
