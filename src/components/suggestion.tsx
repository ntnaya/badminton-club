"use client";
import { useState } from "react";
import { Avatar } from "@/components/avatars";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { available, pairKey, suggest } from "@/lib/queue";
import { useStore } from "@/lib/store";

export function Suggestion({ court, active }: { court: number; active: boolean }) {
  const { queue, players, levels, start } = useStore();
  const [roll, setRoll] = useState(0);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const base = active ? suggest(queue, players, roll) : null;
  if (!base) return <Card><h2 className="font-bold">คอร์ท {court + 1} ว่าง</h2><p className="text-sm">{active ? "ต้องมีคนพร้อมเล่นอย่างน้อย 4 คน" : "จัดคอร์ทก่อนหน้าให้เสร็จก่อน"}</p></Card>;

  const list = available(queue, players);
  const names = base.map((n) => (list.some((p) => p.name === edits[n]) ? edits[n] : n));
  const four = names.map((n) => list.find((p) => p.name === n)!);
  const sum = [four[0].level + four[1].level, four[2].level + four[3].level];
  const gap = Math.max(...four.map((p) => p.level)) - Math.min(...four.map((p) => p.level));
  const maxGames = Math.max(...four.map((p) => queue.games[p.name] ?? 0));
  const skipped = list.filter((p) => !names.includes(p.name) && (queue.games[p.name] ?? 0) < maxGames);
  const repeat = [[0, 1], [2, 3]].filter(([a, b]) => queue.partners.includes(pairKey(names[a], names[b])));
  const reasons = [
    skipped.length ? `มีคนที่เล่นน้อยกว่ารออยู่: ${skipped.map((p) => p.name).join(" ")}` : "เลือกคนที่เล่นน้อยเกมก่อน",
    gap <= 2 ? "ระดับห่างกันไม่เกิน 2 ขั้น" : `ระดับห่างกัน ${gap} ขั้น`,
    repeat.length ? "มีคู่ที่เคยคู่กันแล้ววันนี้" : "ทั้งสองคู่ยังไม่เคยคู่กันวันนี้",
  ];
  const reset = () => { setEdits({}); setRoll(0); };

  return (
    <Card>
      <h2 className="font-bold">คอร์ท {court + 1} ว่าง · จัดคู่รอบถัดไป</h2>
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-primary p-3 text-white">
        {[0, 2].map((t) => (
          <div key={t} className="flex flex-col items-center gap-2">
            <b className="text-sm">ทีม {t / 2 + 1}</b>
            {[t, t + 1].map((k) => (
              <div key={k} className="flex flex-col items-center gap-1">
                <Avatar name={names[k]} />
                <select aria-label={`ผู้เล่นคนที่ ${k + 1} คอร์ท ${court + 1}`} className="min-h-11 rounded-xl bg-white px-2 text-sm text-foreground" value={names[k]} onChange={(e) => setEdits({ ...edits, [base[k]]: e.target.value })}>
                  {list.filter((p) => p.name === names[k] || !names.includes(p.name)).map((p) => <option key={p.name} value={p.name}>{p.name} · {levels[p.level - 1]}</option>)}
                </select>
              </div>
            ))}
          </div>
        ))}
        <p className="col-span-2 text-center text-sm">แต้มระดับรวม {sum[0]} : {sum[1]}</p>
      </div>
      <div className="rounded-2xl bg-accent p-3 text-sm text-accent-foreground"><b>ทำไมจัดคู่นี้</b><ul className="list-disc pl-5">{reasons.map((r) => <li key={r}>{r}</li>)}</ul></div>
      <Button variant="outline" onClick={() => { setEdits({}); setRoll(roll + 1); }}>สุ่มใหม่</Button>
      <Button onClick={() => { start(court, names); reset(); }}>ยืนยัน ลงคอร์ท {court + 1}</Button>
    </Card>
  );
}
