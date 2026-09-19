import { currentYear } from "@/utils/date";
import { BugIcon } from "lucide-react";
import Line from "@/components/lib/Line";
import config from "@/config";

export default function Footer() {
  return (
    <>
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm mt-16 md:mt-10">
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-bold tracking-wider mb-4">Care to Guess?</h3>
          <p>When the shutter snaps, who is the artist,</p>
          <p>and who is the subject?</p>
          <Line className="w-1/5 mt-2" />
        </div>
        <div className="flex flex-col items-center mt-6 md:mt-0">
          <h3 className="text-xl font-bold tracking-wider mb-4">Get in Touch</h3>
          <div className="relative grid grid-cols-2 gap-4">
            <div className="absolute inset-0 flex items-center justify-center">
              <BugIcon className="w-5" />
            </div>
            <div className="w-4 h-4 border-t-2 border-l-2 border-current"></div>
            <div className="w-4 h-4 border-t-2 border-r-2 border-current"></div>
            <div className="w-4 h-4 border-b-2 border-l-2 border-current"></div>
            <div className="w-4 h-4 border-b-2 border-r-2 border-current"></div>
          </div>
          <a
            href="https://thesillyghoul.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="my-4 hover:text-secondary transition-colors duration-250">
            @thesillyghoul
          </a>
          <a href={`tel:${config.meta.phone}`} className="hover:text-secondary transition-colors duration-250">
            {config.meta.phone}
          </a>
          <a href={`mailto:${config.meta.email}`} className="hover:text-secondary transition-colors duration-250">
            {config.meta.email}
          </a>
        </div>
        <div className="flex flex-col items-center mt-6 md:mt-0">
          <h3 className="text-xl font-bold tracking-wider mb-4">!important Note</h3>
          <p>Always remember, you're absolutely unique,</p>
          <p>just like everyone else.</p>
          <Line className="w-1/5 mt-2" />
        </div>
      </section>
      <section className="text-center text-xs pt-4 pb-2">
        &copy; {currentYear} &middot; Dipkiran Shrestha &middot; All Rights Reserved
      </section>
    </>
  );
}
