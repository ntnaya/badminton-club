import * as React from "react";
import { cn } from "@/lib/utils";
export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-2 rounded-3xl bg-card p-4 shadow-[0_3px_14px_#7c2d1214]", className)} {...props} />;
}
