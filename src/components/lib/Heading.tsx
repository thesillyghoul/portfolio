import type { ReactNode } from "react";
import Line from "@/components/lib/Line";

interface HeadingProps {
  children: ReactNode;
}

export default function Heading({ children }: HeadingProps) {
  return (
    <div className="flex items-center justify-center gap-x-4 lg:gap-x-8 border-x-2 px-4 lg:px-8 mt-[5vh] h-[5vh] mb-16">
      <Line className="flex-1" />
      <h3 className="tracking-widest text-2xl md:text-3xl lg:text-4xl">{children}</h3>
      <Line className="flex-1" />
    </div>
  );
}
