export type QueueState = { courts: string[][]; waiting: string[]; games: Record<string, number> };

/** จบเกมในคอร์ท i: คนเล่นน้อยเกมได้ลงก่อน ถ้าเท่ากันคนรอนานกว่าได้ก่อน */
export function finishGame(q: QueueState, i: number): QueueState {
  const out = q.courts[i];
  const games = { ...q.games };
  out.forEach((p) => (games[p] = (games[p] ?? 0) + 1));
  const pool = [...q.waiting, ...out];
  const next = [...pool].sort((a, b) => (games[a] ?? 0) - (games[b] ?? 0)).slice(0, 4);
  return { games, courts: q.courts.map((c, k) => (k === i ? next : c)), waiting: pool.filter((p) => !next.includes(p)) };
}
