"use client";
import Link from "next/link";
import { LineButton } from "@/components/line-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ScoresPage() {
  const { matches, removeMatch } = useStore();
  const table = new Map<string, { win: number; loss: number }>();
  for (const m of matches) {
    for (const [team, won] of [[m.a, m.scoreA > m.scoreB], [m.b, m.scoreB > m.scoreA]] as const) {
      for (const name of team) {
        const r = table.get(name) ?? { win: 0, loss: 0 };
        table.set(name, won ? { ...r, win: r.win + 1 } : { ...r, loss: r.loss + 1 });
      }
    }
  }
  const ranking = [...table].sort(([, x], [, y]) => y.win - x.win || x.loss - y.loss);
  const line = (m: (typeof matches)[number]) => `${m.a.join("+")} ${m.scoreA}-${m.scoreB} ${m.b.join("+")}`;
  return (
    <>
      <h1 className="text-3xl font-bold">สกอร์วันนี้</h1>
      {matches.length === 0 ? (
        <Card className="items-center text-center"><p>ยังไม่มีเกมที่บันทึก</p><Button asChild><Link href="/queue">ไปนับคะแนน</Link></Button></Card>
      ) : (
        <>
          <Card>
            <h2 className="font-bold">อันดับ</h2>
            {ranking.map(([name, r], i) => <div key={name} className="flex gap-3"><b className="w-6">{i + 1}</b><span className="flex-1 break-all">{name}</span><span className="text-sm">ชนะ {r.win} · แพ้ {r.loss}</span></div>)}
          </Card>
          <LineButton label="แชร์ผลเข้า LINE" text={["ผลก๊วนวันนี้", ...matches.map(line)].join("\n")} path="/scores/" />
          {matches.map((m) => (
            <Card key={m.id}>
              <p className="text-xs text-muted-foreground">คอร์ท {m.court}</p>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
                <span className={cn(m.scoreA > m.scoreB && "font-bold text-primary")}>{m.a.join(" + ")}</span>
                <b className="text-2xl tabular-nums">{m.scoreA} - {m.scoreB}</b>
                <span className={cn(m.scoreB > m.scoreA && "font-bold text-primary")}>{m.b.join(" + ")}</span>
              </div>
              <Button variant="secondary" onClick={() => removeMatch(m.id)}>ลบผลนี้</Button>
            </Card>
          ))}
        </>
      )}
    </>
  );
}
