import { cn } from "@/lib/utils";
const COLORS = ["bg-orange-200", "bg-green-200", "bg-violet-200", "bg-pink-200", "bg-sky-200", "bg-yellow-200"];
export function Avatar({ name }: { name: string }) {
  const color = COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
  return <span title={name} className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-white font-bold text-foreground", color)}>{name.replace(/^[เแโใไ]/, "")[0]}</span>;
}
export function AvatarStack({ names }: { names: string[] }) {
  return (
    <div className="flex -space-x-2">
      {names.slice(0, 5).map((n) => <Avatar key={n} name={n} />)}
      {names.length > 5 && <span className="inline-flex size-10 items-center justify-center rounded-full border-2 border-white bg-foreground text-xs font-bold text-white">+{names.length - 5}</span>}
    </div>
  );
}
