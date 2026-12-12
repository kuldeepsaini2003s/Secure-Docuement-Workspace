import { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn.js";

interface ModalProps {
  open: boolean;
  title: string;
  size?: "sm" | "md" | "lg";
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ open, title, size = "md", onClose, children }: ModalProps) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div
        className={cn(
          "w-full rounded-xl border border-slate-200 bg-white",
          size === "sm" && "max-w-sm",
          size === "md" && "max-w-md",
          size === "lg" && "max-w-lg"
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
