import { useEffect, useRef } from "react";

export default function Scroll() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      window.requestAnimationFrame(() => {
        if (!barRef.current) return;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        barRef.current.style.transform = `scaleX(${docHeight > 0 ? window.scrollY / docHeight : 0})`;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={barRef} className="fixed z-20 left-0 top-0 h-0.5 w-full bg-current origin-left will-change-transform" />
  );
}
