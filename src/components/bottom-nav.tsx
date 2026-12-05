"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, House, User, Wallet, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "บ้าน", icon: House },
  { href: "/calendar", label: "ปฏิทิน", icon: CalendarDays },
  { href: "/queue", label: "คิว", icon: Zap },
  { href: "/bill", label: "เงิน", icon: Wallet },
  { href: "/me", label: "ฉัน", icon: User },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="เมนูหลัก" className="fixed inset-x-0 bottom-0 mx-auto grid max-w-md grid-cols-5 bg-white px-2 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {items.map(({ href, label, icon: Icon }) => {
        const on = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={on ? "page" : undefined} className={cn("flex min-h-12 flex-col items-center justify-center rounded-2xl text-xs text-muted-foreground", on && "bg-foreground text-white")}>
            <Icon className="size-5" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
