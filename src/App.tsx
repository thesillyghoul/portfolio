import { useState } from "react";
import Project from "@/components/Project";
import Scroll from "@/components/Scroll";
import Splash from "@/components/Splash";
import Footer from "@/components/Footer";
import About from "@/components/About";
import Home from "@/components/Home";

export default function App() {
  const [splash, setSplash] = useState<boolean>(true);

  return (
    <div className="font-inter text-primary bg-background">
      <Splash splash={splash} onClose={() => setSplash(false)} />
      <div className={`${splash ? "opacity-0" : "opacity-100"} px-4 md:px-8 lg:px-12 transition-opacity duration-500`}>
        <Scroll />
        <Home />
        <About />
        <Project />
        <Footer />
      </div>
    </div>
  );
}
