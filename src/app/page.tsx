"use client";
import Link from "next/link";
import { useState } from "react";
import { AvatarStack } from "@/components/avatars";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ME, TODAY } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export default function Home() {
  const { sessions, queue } = useStore();
  const [msg, setMsg] = useState("");
  const s = sessions.find((x) => x.date === TODAY)!;
  const share = async () => {
    try { await navigator.clipboard.writeText(`${location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/s/?id=${s.id}`); setMsg("คัดลอกลิงก์แล้ว"); }
    catch { setMsg("คัดลอกไม่ได้ในเบราว์เซอร์นี้"); }
  };
  return (
    <>
      <div className="flex items-center justify-between"><div><p className="text-sm">หวัดดี {ME}</p><h1 className="text-3xl font-bold">วันนี้ตีกัน!</h1></div><Mascot size={72} /></div>
      <Card className="bg-primary text-white">
        <span className="self-start rounded-full bg-accent px-3 text-xs font-bold text-accent-foreground">วันนี้ {s.time}</span>
        <h2 className="text-lg font-bold">{s.title}</h2>
        <p className="text-sm">{s.place}</p>
        <AvatarStack names={s.players} />
        <progress aria-label="จำนวนที่ลงแล้ว" value={Math.min(s.players.length, s.max)} max={s.max} className="h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-yellow-300 [&::-webkit-progress-bar]:bg-white/30 [&::-webkit-progress-value]:bg-yellow-300" />
        <p className="text-sm">ลงแล้ว {s.players.length}/{s.max}</p>
        <Button asChild variant="secondary"><Link href={`/s?id=${s.id}`}>ลงชื่อเลย</Link></Button>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-violet-200"><b className="text-3xl">{Object.values(queue.games).reduce((a, b) => a + b, 0) / 4}</b>เกมที่จบวันนี้</Card>
        <Card className="bg-green-200"><b className="text-3xl">{sessions.length}</b>รอบเดือนนี้</Card>
      </div>
      <Button asChild variant="outline"><Link href="/scores">ดูสกอร์วันนี้</Link></Button>
      <Card className="flex-row items-center justify-between"><b>ชวนเพื่อนมาเติม</b><Button onClick={share}>คัดลอกลิงก์</Button></Card>
      <p role="status" className="text-center text-sm font-bold">{msg}</p>
    </>
  );
}
