export type Status = "ready" | "rest" | "absent" | "left";
export type Player = { name: string; level: number; status: Status };

/** courts: [] = คอร์ทว่าง · waiting: คนที่ไม่ได้อยู่ในคอร์ท เรียงตามลำดับที่รอ */
export type QueueState = { courts: string[][]; waiting: string[]; games: Record<string, number>; partners: string[] };

export const pairKey = (a: string, b: string) => [a, b].sort().join("|");

/** คนที่พร้อมลง เรียงจากเล่นน้อยเกมก่อน ถ้าเท่ากันคนรอนานกว่าได้ก่อน */
export function available(q: QueueState, players: Player[]): Player[] {
  const byName = new Map(players.map((p) => [p.name, p]));
  return q.waiting
    .map((n) => byName.get(n))
    .filter((p): p is Player => p?.status === "ready")
    .sort((a, b) => (q.games[a.name] ?? 0) - (q.games[b.name] ?? 0));
}

const spread = (g: Player[]) => Math.max(...g.map((p) => p.level)) - Math.min(...g.map((p) => p.level));

/** แบ่ง 4 คนเป็น 2 ทีมให้ระดับรวมสูสี ถ้าเท่ากันเลือกคู่ที่ยังไม่เคยคู่กัน */
export function splitTeams(four: Player[], partners: string[]): Player[] {
  const [a, b, c, d] = four;
  const options = [[a, b, c, d], [a, c, b, d], [a, d, b, c]];
  const cost = ([w, x, y, z]: Player[]) =>
    Math.abs(w.level + x.level - y.level - z.level) * 10 + Number(partners.includes(pairKey(w.name, x.name))) + Number(partners.includes(pairKey(y.name, z.name)));
  return options.sort((x, y) => cost(x) - cost(y))[0];
}

/** เสนอ 4 คน: คนหัวคิวได้ลงเสมอ แล้วหาอีก 3 คนที่ระดับห่างกันไม่เกิน 2 ขั้น · roll ใช้สุ่มชุดถัดไป */
export function suggest(q: QueueState, players: Player[], roll = 0): string[] | null {
  const list = available(q, players);
  if (list.length < 4) return null;
  const [first, ...rest] = list;
  const groups: Player[][] = [];
  for (let i = 0; i < rest.length; i++)
    for (let j = i + 1; j < rest.length; j++)
      for (let k = j + 1; k < rest.length; k++) {
        const g = [first, rest[i], rest[j], rest[k]];
        if (spread(g) <= 2) groups.push(g);
      }
  // เรียงให้ชุดที่ใช้คนหัวคิวมากที่สุดมาก่อน
  const rank = (g: Player[]) => g.reduce((sum, p) => sum + list.indexOf(p), 0);
  groups.sort((x, y) => rank(x) - rank(y));
  const pick = groups.length ? groups[roll % groups.length] : list.slice(0, 4);
  return splitTeams(pick, q.partners).map((p) => p.name);
}

/** จบเกมในคอร์ท i: ผู้เล่นกลับไปต่อท้ายคิว คอร์ทว่างรอยืนยันชุดใหม่ */
export function finishGame(q: QueueState, i: number): QueueState {
  const out = q.courts[i];
  if (out.length < 4) return q;
  const games = { ...q.games };
  out.forEach((p) => (games[p] = (games[p] ?? 0) + 1));
  const partners = [...q.partners, pairKey(out[0], out[1]), pairKey(out[2], out[3])];
  return { games, partners, courts: q.courts.map((c, k) => (k === i ? [] : c)), waiting: [...q.waiting, ...out] };
}

export function startGame(q: QueueState, i: number, four: string[]): QueueState {
  if (q.courts[i].length || new Set(four).size !== 4 || !four.every((n) => q.waiting.includes(n))) return q;
  return { ...q, courts: q.courts.map((c, k) => (k === i ? four : c)), waiting: q.waiting.filter((n) => !four.includes(n)) };
}

/** เปลี่ยนคนในคอร์ทกับคนที่รออยู่ */
export function swapPlayer(q: QueueState, out: string, into: string): QueueState {
  if (!q.waiting.includes(into) || !q.courts.some((c) => c.includes(out))) return q;
  return { ...q, courts: q.courts.map((c) => c.map((n) => (n === out ? into : n))), waiting: [...q.waiting.filter((n) => n !== into), out] };
}
