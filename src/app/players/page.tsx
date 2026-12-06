"use client";
import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/avatars";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/input";
import { available, type Player } from "@/lib/queue";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const LABEL = { ready: ["พร้อม", "bg-green-200"], playing: ["กำลังเล่น", "bg-orange-200"], rest: ["พัก", "bg-yellow-200"], absent: ["ยังไม่มา", "bg-violet-200"], left: ["กลับบ้าน", "bg-sky-200"] } as const;
const SELECT = "min-h-11 rounded-xl border border-input bg-white px-2 text-sm";

export default function PlayersPage() {
  const { players, levels, queue, setStatus, setLevel, renameLevel, addGuest, swap } = useStore();
  const [name, setName] = useState("");
  const [level, setGuestLevel] = useState(2);
  const [message, setMessage] = useState("");
  const playing = new Set(queue.courts.flat());
  const state = (p: Player) => (playing.has(p.name) ? "playing" : p.status);
  const count = (s: string) => players.filter((p) => state(p) === s).length;
  const substitute = available(queue, players)[0]?.name;
  const options = levels.map((l, i) => <option key={i} value={i + 1}>{l}</option>);

  function add(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return setMessage("กรอกชื่อเล่นก่อน");
    if (players.some((p) => p.name === n)) return setMessage("มีชื่อนี้แล้ว");
    addGuest(n, level); setName(""); setMessage(`เพิ่ม ${n} แล้ว`);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">ใครพร้อมบ้าง</h1>
      <p className="text-sm text-muted-foreground">คนที่พัก กลับบ้าน หรือยังไม่มา จะไม่ถูกเรียกลงคิว</p>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        {(["ready", "rest", "absent"] as const).map((s) => <Card key={s} className={cn("items-center gap-0", LABEL[s][1])}><b className="text-2xl">{count(s)}</b>{LABEL[s][0]}</Card>)}
      </div>
      <Button asChild variant="outline"><Link href="/queue">ไปหน้าคิว</Link></Button>
      {players.map((p) => {
        const s = state(p);
        return (
          <Card key={p.name}>
            <div className="flex items-center gap-3">
              <Avatar name={p.name} />
              <div className="flex flex-1 flex-col items-start"><b className="break-all">{p.name}</b><span className={cn("rounded-full px-2 text-xs font-bold", LABEL[s][1])}>{LABEL[s][0]}</span></div>
              <select aria-label={`ระดับมือของ ${p.name}`} className={SELECT} value={p.level} onChange={(e) => setLevel(p.name, Number(e.target.value))}>{options}</select>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {s === "playing" && <Button variant="outline" disabled={!substitute} onClick={() => swap(p.name, substitute!)}>{substitute ? `เปลี่ยนเป็น ${substitute}` : "ไม่มีตัวเปลี่ยน"}</Button>}
              {s === "ready" && <><Button variant="outline" aria-label={`พัก ${p.name}`} onClick={() => setStatus(p.name, "rest")}>พัก</Button><Button variant="outline" aria-label={`${p.name} กลับบ้าน`} onClick={() => setStatus(p.name, "left")}>กลับบ้าน</Button></>}
              {(s === "rest" || s === "left") && <Button variant="outline" aria-label={`${p.name} กลับมาเล่น`} onClick={() => setStatus(p.name, "ready")}>กลับมาเล่น</Button>}
              {s === "rest" && <Button variant="outline" aria-label={`${p.name} กลับบ้าน`} onClick={() => setStatus(p.name, "left")}>กลับบ้าน</Button>}
              {s === "absent" && <Button variant="outline" aria-label={`เช็กอิน ${p.name}`} onClick={() => setStatus(p.name, "ready")}>เช็กอิน</Button>}
            </div>
          </Card>
        );
      })}
      <Card>
        <h2 className="font-bold">เพิ่มขาจร</h2>
        <form onSubmit={add} className="flex flex-col gap-2">
          <Field id="guest" label="ชื่อเล่น" value={name} onChange={(e) => setName(e.target.value)} />
          <label className="flex items-center justify-between text-sm font-bold">ระดับมือ<select className={SELECT} value={level} onChange={(e) => setGuestLevel(Number(e.target.value))}>{options}</select></label>
          <Button type="submit">+ เพิ่มขาจร</Button>
          <p role="status" className="text-sm font-bold">{message}</p>
        </form>
      </Card>
      <Card>
        <h2 className="font-bold">ชื่อระดับมือของก๊วน</h2>
        {levels.map((l, i) => <Field key={i} id={`level-${i}`} label={`ขั้นที่ ${i + 1}`} value={l} maxLength={12} onChange={(e) => renameLevel(i, e.target.value)} />)}
      </Card>
    </>
  );
}
