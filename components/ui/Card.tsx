import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg border border-line-subtle bg-canvas-raised p-6",
          interactive &&
            "transition-[background-color,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-line hover:bg-canvas-overlay",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";
