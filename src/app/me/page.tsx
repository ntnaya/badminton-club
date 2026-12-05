"use client";
import { useState } from "react";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ME } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export default function MePage() {
  const { sessions, queue } = useStore();
  const [msg, setMsg] = useState("");
  return (
    <>
      <div className="flex flex-col items-center"><Mascot size={100} mood="open" /><h1 className="text-3xl font-bold">{ME}</h1><p className="text-muted-foreground">สายตบ · ระดับกลาง</p></div>
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-orange-200"><b className="text-3xl">{queue.games[ME] ?? 0}</b>เกมวันนี้</Card>
        <Card className="bg-sky-200"><b className="text-3xl">{sessions.filter((s) => s.players.includes(ME)).length}</b>รอบที่ลง</Card>
      </div>
      <Card className="bg-foreground text-white"><h2 className="text-lg font-bold">อัปเป็น Pro</h2><p className="text-sm">รอบประจำ · จับคู่ตามฝีมือ · ธีมการ์ด</p><Button onClick={() => setMsg("ตัวอย่าง ยังไม่มีการเก็บเงิน")}>79 บาท/เดือน (ทดลอง)</Button><p role="status" className="text-sm">{msg}</p></Card>
    </>
  );
}
