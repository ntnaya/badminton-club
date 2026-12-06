export type BillMode = "equal" | "flat" | "shuttle";
export type Bill = { mode: BillMode; court: number; flat: number; price: number };

/** shuttles: ลูกแต่ละลูกเก็บชื่อ 4 คนที่ใช้ร่วมกัน */
export function amountFor(name: string, bill: Bill, names: string[], shuttles: string[][]) {
  if (bill.mode === "flat") return bill.flat;
  if (!names.length) return 0;
  if (bill.mode === "equal") return Math.ceil((bill.court + shuttles.length * bill.price) / names.length);
  const used = shuttles.filter((s) => s.includes(name)).length;
  return Math.ceil(bill.court / names.length + (used * bill.price) / 4);
}
