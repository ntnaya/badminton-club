// ข้อมูลสมมติทั้งหมด เปลี่ยนเป็น Firestore ในขั้นถัดไป
export type Session = { id: string; date: string; title: string; time: string; place: string; max: number; players: string[] };

export const TODAY = "2026-12-05";
export const ME = "ต้น";

export const initialSessions: Session[] = [
  { id: "s1", date: "2026-12-05", title: "ก๊วนเย็นวันเสาร์", time: "17:00–20:00", place: "สนามตัวอย่าง A", max: 12, players: ["ต้น", "มายด์", "บอส", "แพร", "นัท", "ฝน", "เจ", "อิง", "โอ๊ต", "พลอย"] },
  { id: "s2", date: "2026-12-09", title: "ตีหลังเลิกเรียน", time: "19:00–22:00", place: "สนามตัวอย่าง B", max: 8, players: ["บอส", "แพร", "เจ"] },
  { id: "s3", date: "2026-12-12", title: "ก๊วนเย็นวันเสาร์", time: "17:00–20:00", place: "สนามตัวอย่าง A", max: 12, players: [] },
];

export const initialLevels = ["P−", "P", "P+", "C"];
export const initialPlayers = (
  [["ต้น", 3], ["มายด์", 2], ["บอส", 2], ["แพร", 1], ["นัท", 2], ["ฝน", 1], ["เจ", 3], ["อิง", 2], ["โอ๊ต", 4], ["พลอย", 2]] as const
).map(([name, level]) => ({ name: name as string, level: level as number, status: "ready" as const }));
