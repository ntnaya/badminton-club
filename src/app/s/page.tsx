"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/avatars";
import { Mascot } from "@/components/mascot";
import { LineButton } from "@/components/line-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/input";
import { useStore } from "@/lib/store";

export default function JoinPage() {
  const id = useSearchParams().get("id") ?? "";
  const { sessions, join, leave } = useStore();
  const [notice, setNotice] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [joined, setJoined] = useState("");
  const s = sessions.find((x) => x.id === id);
  if (!s) return <Card>ไม่พบรอบนี้ <Button asChild><Link href="/calendar">ไปปฏิทิน</Link></Button></Card>;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return setError("กรอกชื่อเล่นก่อน");
    if (s!.players.includes(n)) return setError("ชื่อนี้ลงแล้ว");
    join(id, n); setJoined(n); setName(""); setError("");
  }
  function withdraw(name: string) {
    const i = s!.players.indexOf(name);
    const promoted = i < s!.max ? s!.players[s!.max] : undefined;
    leave(id, name); setJoined("");
    setNotice(promoted ? `${name} ถอนแล้ว · ${promoted} เลื่อนเป็นตัวจริง` : `${name} ถอนแล้ว`);
  }
  const roster = [`${s.title} ${s.date} ${s.time}`, s.place, ...s.players.map((p, i) => `${i + 1}. ${p}${i < s.max ? "" : " (สำรอง)"}`)].join("\n");
  const day = s.date.replaceAll("-", "");
  const [start, end] = s.time.split("–").map((t) => t.replace(":", "").trim() + "00");
  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(s.title)}&location=${encodeURIComponent(s.place)}&dates=${day}T${start}/${day}T${end}&ctz=Asia/Bangkok`;
  return (
    <>
      <h1 className="text-3xl font-bold">{s.title}</h1>
      <p className="text-muted-foreground">{s.date} · {s.time} · {s.place}</p>
      {joined && (
        <Card className="items-center text-center" role="status">
          <Mascot size={110} /><b className="text-2xl">{s.players.indexOf(joined) < s.max ? "ได้ที่แล้ว!" : "อยู่คิวสำรองนะ"}</b>
          {end && <Button asChild><a href={gcal} target="_blank" rel="noreferrer">เพิ่มลง Google Calendar</a></Button>}
          <Button asChild variant="outline"><a href={`https://line.me/R/share?text=${encodeURIComponent("มาตีแบดกัน " + s.title + " " + s.date + " " + s.time)}`} target="_blank" rel="noreferrer">ชวนเพื่อนผ่าน LINE</a></Button>
        </Card>
      )}
      <Card>
        <form onSubmit={submit} className="flex flex-col gap-2">
          <Field id="nick" label="ชื่อเล่น" value={name} onChange={(e) => setName(e.target.value)} />
          <p role="alert" className="text-sm text-red-700">{error}</p>
          <Button type="submit">ลงชื่อ</Button>
        </form>
      </Card>
      <Card>
        <h2 className="font-bold">รายชื่อ {Math.min(s.players.length, s.max)}/{s.max}{s.players.length > s.max && ` · สำรอง ${s.players.length - s.max}`}</h2>
        <p role="status" className="text-sm font-bold text-primary">{notice}</p>
        {s.players.map((p, i) => <div key={p} className="flex items-center gap-3"><Avatar name={p} /><span className="flex-1 break-all">{p}</span><span className="text-xs text-muted-foreground">{i < s.max ? "ตัวจริง" : "สำรอง"}</span><Button variant="secondary" aria-label={`ถอนชื่อ ${p}`} onClick={() => withdraw(p)}>ถอน</Button></div>)}
        <LineButton label="แชร์รายชื่อเข้า LINE" text={roster} path={`/s/?id=${s.id}`} />
      </Card>
    </>
  );
}
