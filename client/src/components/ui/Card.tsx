import { HTMLAttributes } from "react";
import { cn } from "../../lib/cn.js";

const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white",
        className
      )}
      {...props}
    />
  );
};

export default Card;
