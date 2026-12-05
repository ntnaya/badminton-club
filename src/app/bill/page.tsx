"use client";
import { Minus, Plus } from "lucide-react";
import { LineButton } from "@/components/line-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/input";
import { SHUTTLE_PRICE } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export default function BillPage() {
  const { bill, setBill, queue, paid, togglePaid } = useStore();
  const players = [...queue.courts.flat(), ...queue.waiting];
  const each = Math.ceil((bill.court + bill.shuttles * SHUTTLE_PRICE) / players.length);
  const summary = [`ค่าก๊วนวันนี้ คนละ ${each} บาท`, `ค่าสนาม ${bill.court} + ลูก ${bill.shuttles} ลูก ÷ ${players.length} คน`, `ยังไม่จ่าย: ${players.filter((n) => !paid.includes(n)).join(", ") || "ครบแล้ว"}`].join("\n");
  return (
    <>
      <h1 className="text-3xl font-bold">หารค่าก๊วน</h1>
      <Card className="items-center bg-primary text-white"><p>คนละ</p><b className="text-6xl">฿{each}</b><p className="text-sm">ค่าสนาม {bill.court} + ลูก {bill.shuttles} ลูก ÷ {players.length} คน</p></Card>
      <LineButton label="แชร์ยอดเข้า LINE" text={summary} path="/bill/" />
      <Card>
        <Field id="court" label="ค่าสนาม (บาท)" type="number" min={0} value={bill.court || ""} onChange={(e) => setBill({ ...bill, court: Math.max(0, Number(e.target.value)) })} />
        <div className="flex items-center justify-between"><b className="text-sm">ลูกแบด (ลูกละ {SHUTTLE_PRICE})</b><div className="flex items-center gap-3">
          <Button size="icon" variant="outline" aria-label="ลดลูกแบด" onClick={() => setBill({ ...bill, shuttles: Math.max(0, bill.shuttles - 1) })}><Minus className="size-4" /></Button>{bill.shuttles}
          <Button size="icon" variant="outline" aria-label="เพิ่มลูกแบด" onClick={() => setBill({ ...bill, shuttles: bill.shuttles + 1 })}><Plus className="size-4" /></Button>
        </div></div>
      </Card>
      <Card className="items-center"><div className="flex size-36 items-center justify-center rounded-2xl border-2 border-dashed text-center text-sm text-muted-foreground">QR พร้อมเพย์<br />(ตัวอย่าง)</div></Card>
      <Card>
        <h2 className="font-bold">จ่ายแล้ว {paid.length}/{players.length}</h2>
        {players.map((n) => { const on = paid.includes(n); return <div key={n} className="flex items-center justify-between">{n}<Button variant={on ? "default" : "outline"} aria-pressed={on} onClick={() => togglePaid(n)}>{on ? "จ่ายแล้ว" : "ยังไม่จ่าย"}</Button></div>; })}
      </Card>
    </>
  );
}
