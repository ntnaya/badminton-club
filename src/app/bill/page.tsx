"use client";
import { LineButton } from "@/components/line-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/input";
import { amountFor, type BillMode } from "@/lib/billing";
import { ME } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const MODES: [BillMode, string][] = [["equal", "หารเท่า"], ["flat", "เหมา"], ["shuttle", "ตามลูก"]];

export default function BillPage() {
  const { bill, setBill, players, shuttles, paid, togglePaid } = useStore();
  // คิดเงินคนที่มาแล้ว หรือมีชื่อว่าใช้ลูกไปแล้ว
  const names = players.filter((p) => p.status !== "absent" || shuttles.some((s) => s.includes(p.name))).map((p) => p.name);
  const amount = (n: string) => amountFor(n, bill, names, shuttles);
  const used = (n: string) => shuttles.filter((s) => s.includes(n)).length;
  const total = names.reduce((sum, n) => sum + amount(n), 0);
  const how = bill.mode === "flat" ? `เหมาคนละ ${bill.flat} บาท`
    : bill.mode === "equal" ? `ค่าสนาม ${bill.court} + ลูก ${shuttles.length} ลูก × ${bill.price} ÷ ${names.length} คน`
    : `สนาม ${bill.court} ÷ ${names.length} คน + ลูกที่ใช้ ${used(ME)} ลูก × ${bill.price} ÷ 4`;
  const summary = ["ค่าก๊วนวันนี้", ...names.map((n) => `${n} ${amount(n)} บาท${paid.includes(n) ? " (จ่ายแล้ว)" : ""}`)].join("\n");
  const number = (key: "court" | "flat" | "price", label: string) => (
    <Field id={key} label={label} type="number" min={0} value={bill[key] || ""} onChange={(e) => setBill({ ...bill, [key]: Math.max(0, Number(e.target.value)) })} />
  );
  return (
    <>
      <h1 className="text-3xl font-bold">ค่าก๊วนวันนี้</h1>
      <div role="group" aria-label="วิธีคิดเงิน" className="grid grid-cols-3 gap-1 rounded-full bg-accent p-1">
        {MODES.map(([m, label]) => <button key={m} aria-pressed={bill.mode === m} onClick={() => setBill({ ...bill, mode: m })} className={cn("min-h-11 cursor-pointer rounded-full text-sm font-bold", bill.mode === m && "bg-foreground text-white")}>{label}</button>)}
      </div>
      <Card className="bg-primary text-white"><p className="text-sm">ยอดของคุณ ({ME})</p><b className="text-5xl">฿{names.includes(ME) ? amount(ME) : 0}</b><p className="text-sm">{how}</p><p className="text-sm">ปัดขึ้นเป็นบาท · เก็บได้รวม ฿{total}</p></Card>
      <Card>
        {bill.mode === "flat" ? number("flat", "ราคาเหมาต่อคน (บาท)") : <>{number("court", "ค่าสนาม (บาท)")}{number("price", "ราคาลูกแบดต่อลูก (บาท)")}<p className="text-sm">ใช้ไป {shuttles.length} ลูก (กดเพิ่มลูกที่หน้าคิว)</p></>}
      </Card>
      <LineButton label="แชร์ยอดเข้า LINE" text={summary} path="/bill/" />
      <Card>
        <h2 className="font-bold">จ่ายแล้ว {paid.filter((n) => names.includes(n)).length}/{names.length}</h2>
        {names.map((n) => { const on = paid.includes(n); return (
          <div key={n} className="flex items-center gap-2"><div className="flex-1"><b className="break-all">{n}</b>{bill.mode === "shuttle" && <p className="text-xs text-muted-foreground">ใช้ร่วม {used(n)} ลูก</p>}</div><b>฿{amount(n)}</b><Button variant={on ? "default" : "outline"} aria-pressed={on} aria-label={`สถานะจ่ายเงินของ ${n}`} onClick={() => togglePaid(n)}>{on ? "จ่ายแล้ว" : "ยังไม่จ่าย"}</Button></div>
        ); })}
      </Card>
      <Card className="items-center"><div className="flex size-36 items-center justify-center rounded-2xl border-2 border-dashed text-center text-sm text-muted-foreground">QR พร้อมเพย์<br />(ตัวอย่าง)</div></Card>
    </>
  );
}
