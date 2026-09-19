import { preload, source } from "@/utils/image";
import { useEffect } from "react";
import Loading from "@/components/lib/Loading";

interface SplashProps {
  splash: boolean;
  onClose: () => void;
}

const images = ["avatar", "profile", "resume"];

export default function Splash({ splash, onClose }: SplashProps) {
  useEffect(() => {
    document.body.style.overflow = splash ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [splash]);

  useEffect(() => {
    const minTimeout = new Promise((resolve) => setTimeout(resolve, 1000));
    const imagePromises = images.map((image) => preload(source(image)));

    Promise.all([...imagePromises, minTimeout]).then(onClose);
  }, [onClose]);

  return (
    <Loading
      title="Portfolio"
      className={`${splash ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 min-h-screen transition-opacity duration-500`}
    />
  );
}
