import * as React from "react";
export function Field({ label, id, ...props }: React.ComponentProps<"input"> & { label: string; id: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-bold">{label}</label>
      <input id={id} className="min-h-11 rounded-xl border border-input bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-ring" {...props} />
    </div>
  );
}
