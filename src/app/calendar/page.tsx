"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ME, TODAY } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const FILTERS = ["ทั้งหมด", "ที่ฉันลง", "ว่างอยู่"] as const;

export default function CalendarPage() {
  const { sessions } = useStore();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ทั้งหมด");
  const [day, setDay] = useState(TODAY);
  const shown = sessions.filter((s) => filter === "ทั้งหมด" || (filter === "ที่ฉันลง" ? s.players.includes(ME) : s.players.length < s.max)).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <h1 className="text-3xl font-bold">ปฏิทินก๊วน</h1>
      <div className="flex gap-2">{FILTERS.map((f) => <Button key={f} variant={filter === f ? "default" : "secondary"} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</Button>)}</div>
      <Card>
        <h2 className="font-bold">ธันวาคม 2026</h2>
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"].map((d) => <span key={d} className="text-muted-foreground">{d}</span>)}
          <span />
          {Array.from({ length: 31 }, (_, i) => {
            const date = `2026-12-${String(i + 1).padStart(2, "0")}`;
            const has = shown.some((s) => s.date === date);
            return <button key={date} onClick={() => setDay(date)} aria-pressed={day === date} aria-label={`วันที่ ${i + 1}${has ? " มีรอบ" : ""}`} className={cn("h-11 cursor-pointer rounded-full", has && "bg-accent font-bold text-accent-foreground", day === date && "bg-primary text-white")}>{i + 1}</button>;
          })}
        </div>
      </Card>
      {shown.length === 0 && <Card>ไม่มีรอบตามตัวกรองนี้</Card>}
      {shown.map((s) => (
        <Link key={s.id} href={`/s?id=${s.id}`}>
          <Card className={cn("flex-row items-center", s.date === day && "ring-2 ring-primary")}>
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-2xl font-bold">{Number(s.date.slice(8))}</span>
            <span><b className="block">{s.title}</b><span className="text-sm text-muted-foreground">{s.time} · {s.place} · {s.players.length}/{s.max}</span></span>
          </Card>
        </Link>
      ))}
      <Button asChild><Link href={`/sessions/new?date=${day}`}>+ สร้างรอบใหม่</Link></Button>
    </>
  );
}
