import { useEffect, type ReactNode } from "react";
import { CircleXIcon } from "lucide-react";

interface OverlayProps {
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
}

export default function Overlay({ isOpen, children, onClose }: OverlayProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return isOpen ? (
    <section
      onClick={onClose}
      className="fixed inset-0 z-10 flex items-center justify-center bg-black/80 pointer-events-auto">
      <div className="relative flex flex-col items-center justify-center gap-y-2 max-w-[90vw] max-h-[90vh]">
        <button aria-label="close" onClick={onClose} className="w-5">
          <CircleXIcon className="w-full" />
        </button>
        {children}
      </div>
    </section>
  ) : null;
}
