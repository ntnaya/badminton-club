"use client";
import Link from "next/link";
import { Avatar } from "@/components/avatars";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

function Team({ names }: { names: string[] }) {
  return <div className="flex gap-2">{names.map((n) => <div key={n} className="flex flex-col items-center text-xs"><Avatar name={n} />{n}</div>)}</div>;
}

export default function QueuePage() {
  const { queue, finish, scores, addPoint, bill, addShuttle, matches } = useStore();
  return (
    <>
      <h1 className="text-3xl font-bold">คิวสด</h1>
      <Card className="flex-row items-center justify-between bg-yellow-200"><div><b className="text-xl">เตรียมวอร์ม</b><p className="text-sm">{queue.waiting.join(" ")}</p></div><Mascot size={56} mood="open" /></Card>
      <Card className="flex-row items-center justify-between"><p className="text-sm">ใช้ลูกแบดแล้ว <b>{bill.shuttles}</b> ลูก</p><Button asChild variant="outline"><Link href="/scores">ดูสกอร์ ({matches.length})</Link></Button></Card>
      {queue.courts.map((c, i) => (
        <Card key={i} className={cn("text-white", i % 2 ? "bg-violet-700" : "bg-primary")}>
          <h2 className="font-bold">คอร์ท {i + 1}</h2>
          <div className="flex items-center justify-between"><Team names={c.slice(0, 2)} /><b>VS</b><Team names={c.slice(2)} /></div>
          <div className="grid grid-cols-2 gap-3">
            {([0, 1] as const).map((t) => {
              const team = `คอร์ท ${i + 1} ทีม ${t + 1}`;
              return (
                <div key={t} className="flex flex-col items-center gap-2 rounded-2xl bg-white/15 p-2">
                  <output aria-label={`คะแนน ${team}`} className="text-5xl font-bold tabular-nums">{scores[i][t]}</output>
                  <div className="flex gap-2">
                    <Button size="icon" variant="secondary" aria-label={`ลดคะแนน ${team}`} onClick={() => addPoint(i, t, -1)}>−</Button>
                    <Button variant="secondary" aria-label={`เพิ่มคะแนน ${team}`} onClick={() => addPoint(i, t, 1)}>+1</Button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={addShuttle}>+ ลูกแบด</Button>
            <Button variant="secondary" onClick={() => finish(i)}>{scores[i][0] === scores[i][1] ? "จบเกม (ไม่บันทึก)" : "บันทึกและจบเกม"}</Button>
          </div>
        </Card>
      ))}
      <Card><h2 className="font-bold">คิวต่อไป</h2>{queue.waiting.map((n) => <div key={n} className="flex items-center gap-3"><Avatar name={n} /><span className="flex-1">{n}</span><span className="text-xs">{queue.games[n] ?? 0} เกม</span></div>)}</Card>
    </>
  );
}
