"use client";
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
  const { queue, finish } = useStore();
  return (
    <>
      <h1 className="text-3xl font-bold">คิวสด</h1>
      <Card className="flex-row items-center justify-between bg-yellow-200"><div><b className="text-xl">เตรียมวอร์ม</b><p className="text-sm">{queue.waiting.join(" ")}</p></div><Mascot size={56} mood="open" /></Card>
      {queue.courts.map((c, i) => (
        <Card key={i} className={cn("text-white", i % 2 ? "bg-violet-700" : "bg-primary")}>
          <h2 className="font-bold">คอร์ท {i + 1}</h2>
          <div className="flex items-center justify-between"><Team names={c.slice(0, 2)} /><b>VS</b><Team names={c.slice(2)} /></div>
          <Button variant="secondary" onClick={() => finish(i)}>จบเกม</Button>
        </Card>
      ))}
      <Card><h2 className="font-bold">คิวต่อไป</h2>{queue.waiting.map((n) => <div key={n} className="flex items-center gap-3"><Avatar name={n} /><span className="flex-1">{n}</span><span className="text-xs">{queue.games[n] ?? 0} เกม</span></div>)}</Card>
    </>
  );
}
