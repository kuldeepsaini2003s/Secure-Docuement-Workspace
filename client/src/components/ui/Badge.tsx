import { HTMLAttributes } from "react";
import { cn } from "../../lib/cn.js";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "success" | "warning" | "danger";
}

const Badge = ({ tone = "neutral", className, ...props }: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        tone === "neutral" && "bg-slate-100 text-slate-600",
        tone === "success" && "bg-green-50 text-green-700",
        tone === "warning" && "bg-amber-50 text-amber-700",
        tone === "danger" && "bg-red-50 text-red-700",
        className
      )}
      {...props}
    />
  );
};

export default Badge;
