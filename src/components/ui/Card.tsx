import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentProps<"div"> {
  glow?: boolean;
}

/** Glass surface used for every panel on the site. */
export function Card({ glow, className, ...props }: CardProps) {
  return <div className={cn("glass rounded-2xl", glow && "glow-border", className)} {...props} />;
}
