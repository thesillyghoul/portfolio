import { DownloadIcon, MenuIcon } from "lucide-react";
import { source } from "@/utils/image";
import { slide } from "@/utils/slide";
import { useState } from "react";
import Overlay from "@/components/lib/Overlay";
import config from "@/config";

export default function Home() {
  const [showResume, setShowResume] = useState<boolean>(false);
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);

  const navLinks = (
    <>
      <li>
        <button
          onClick={() => slide("whoami")}
          className="cursor-pointer hover:text-secondary transition-colors duration-250">
          whoami
        </button>
      </li>
      <li>
        <button
          onClick={() => setShowResume(true)}
          className="cursor-pointer hover:text-secondary transition-colors duration-250">
          resume
        </button>
      </li>
      <li>
        <button
          onClick={() => slide("project")}
          className="cursor-pointer hover:text-secondary transition-colors duration-250">
          project
        </button>
      </li>
      <li>
        <a
          href="https://thesillyghoul.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="hover:text-secondary transition-colors duration-250">
          contact
        </a>
      </li>
    </>
  );

  return (
    <>
      <nav className="flex items-center justify-between min-h-[10vh] tracking-widest">
        <h3 className="text-2xl lg:text-3xl">PORTFOLIO</h3>
        <ul className="hidden lg:flex items-center gap-x-6">{navLinks}</ul>
        <h3 className="hidden lg:block text-lg border-x-2 text-center px-6">Adomin</h3>
        <button onClick={() => setShowMobileMenu(true)} aria-label="menu" className="w-8 lg:hidden">
          <MenuIcon className="w-full" />
        </button>
      </nav>
      <Overlay isOpen={showMobileMenu} onClose={() => setShowMobileMenu(false)}>
        <ul className="flex flex-col items-center gap-y-2">{navLinks}</ul>
      </Overlay>
      <div className="grid min-h-[80vh] mb-[10vh] lg:grid-cols-2">
        <div className="flex flex-col items-center justify-center order-2 lg:order-1">
          <p className="text-2xl lg:text-4xl tracking-wide">Dipkiran Shrestha</p>
          <p className="text-sm md:text-lg mt-2">&middot; just &middot;</p>
          <p className="font-bold text-4xl md:text-5xl lg:text-7xl tracking-wider font-mono">anotherCoder</p>
          <p className="font-semibold text-sm md:text-base mt-4">is it human to adore life?</p>
          <p className="text-xs md:text-base">I adore Ado.</p>
        </div>
        <div className="flex items-center justify-center order-1 lg:order-2">
          <div className="relative flex items-center justify-center w-3/5 md:w-1/3 lg:w-1/2 p-8 lg:p-12">
            <img src={source("avatar")} alt="avatar" className="relative aspect-square rounded-full" />
            <div className="absolute w-12 h-12 md:w-16 md:h-16 border-t-2 border-l-2 top-0 left-0"></div>
            <div className="absolute w-12 h-12 md:w-16 md:h-16 border-t-2 border-r-2 top-0 right-0"></div>
            <div className="absolute w-12 h-12 md:w-16 md:h-16 border-b-2 border-l-2 bottom-0 left-0"></div>
            <div className="absolute w-12 h-12 md:w-16 md:h-16 border-b-2 border-r-2 bottom-0 right-0"></div>
          </div>
        </div>
      </div>
      <Overlay isOpen={showResume} onClose={() => setShowResume(false)}>
        <img
          src={source("resume")}
          alt="resume"
          className="object-contain object-center rounded md:rounded-xl h-full bg-current"
        />
        <a
          href={`${config.supabase.url}/storage/v1/object/media/others/resume.pdf?download=DipkiranShrestha`}
          target="_blank"
          rel="noreferrer"
          aria-label="download"
          className="absolute bottom-0.5 md:bottom-2 w-5 text-background">
          <DownloadIcon className="w-full" />
        </a>
      </Overlay>
    </>
  );
}
