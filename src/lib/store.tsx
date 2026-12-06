"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Bill } from "./billing";
import { initialLevels, initialPlayers, initialSessions, type Session } from "./mock-data";
import { finishGame, startGame, swapPlayer, type Player, type QueueState, type Status } from "./queue";

export type Match = { id: string; court: number; a: string[]; b: string[]; scoreA: number; scoreB: number };
const SAVE_KEY = "badminton-demo-v2";

function useMockStore() {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [queue, setQueue] = useState<QueueState>({ courts: [["ต้น", "มายด์", "บอส", "แพร"], ["นัท", "ฝน", "เจ", "อิง"]], waiting: ["โอ๊ต", "พลอย"], games: {}, partners: [] });
  const [bill, setBill] = useState<Bill>({ mode: "equal", court: 600, flat: 100, price: 25 });
  const [shuttles, setShuttles] = useState<string[][]>(() => Array.from({ length: 8 }, (_, i) => (i % 2 ? ["นัท", "ฝน", "เจ", "อิง"] : ["ต้น", "มายด์", "บอส", "แพร"])));
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [levels, setLevels] = useState(initialLevels);
  const [paid, setPaid] = useState<string[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [scores, setScores] = useState<[number, number][]>([[0, 0], [0, 0]]);
  const [ready, setReady] = useState(false);

  // เก็บข้อมูลเดโมไว้ในเบราว์เซอร์นี้ รีเฟรชแล้วไม่หาย
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- โหลดครั้งเดียวหลัง mount กัน hydration ไม่ตรง */
    try {
      const d = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
      if (d) { setSessions(d.sessions); setQueue(d.queue); setBill(d.bill); setPaid(d.paid); setMatches(d.matches); setScores(d.scores); setShuttles(d.shuttles); setPlayers(d.players); setLevels(d.levels); }
    } catch {}
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ sessions, queue, bill, paid, matches, scores, shuttles, players, levels })); } catch {}
  }, [ready, sessions, queue, bill, paid, matches, scores, shuttles, players, levels]);

  const resetScore = (i: number) => setScores((all) => all.map((s, k) => (k === i ? [0, 0] : s)));

  return {
    sessions, matches, scores, queue, bill, setBill, paid, shuttles, players, levels,
    setStatus: (name: string, status: Status) => setPlayers((all) => all.map((p) => (p.name === name ? { ...p, status } : p))),
    setLevel: (name: string, level: number) => setPlayers((all) => all.map((p) => (p.name === name ? { ...p, level } : p))),
    renameLevel: (i: number, label: string) => setLevels((all) => all.map((l, k) => (k === i ? label : l))),
    addGuest: (name: string, level: number) => {
      setPlayers((all) => [...all, { name, level, status: "ready" }]);
      setQueue((q) => ({ ...q, waiting: [...q.waiting, name] }));
    },
    start: (i: number, four: string[]) => { setQueue((q) => startGame(q, i, four)); resetScore(i); },
    swap: (out: string, into: string) => setQueue((q) => swapPlayer(q, out, into)),
    addSession: (s: Omit<Session, "id" | "players">) => setSessions((all) => [...all, { ...s, id: crypto.randomUUID?.() ?? String(Date.now()), players: [] }]),
    join: (id: string, name: string) => setSessions((all) => all.map((s) => (s.id === id && !s.players.includes(name) ? { ...s, players: [...s.players, name] } : s))),
    leave: (id: string, name: string) => setSessions((all) => all.map((s) => (s.id === id ? { ...s, players: s.players.filter((p) => p !== name) } : s))),
    addPoint: (court: number, team: 0 | 1, delta: number) => setScores((all) => all.map((s, k) => {
      if (k !== court) return s;
      const next: [number, number] = [s[0], s[1]];
      next[team] = Math.min(30, Math.max(0, next[team] + delta));
      return next;
    })),
    addShuttle: (court: number) => { const four = queue.courts[court]; if (four.length === 4) setShuttles((all) => [...all, four]); },
    undoShuttle: () => setShuttles((all) => all.slice(0, -1)),
    removeMatch: (id: string) => setMatches((all) => all.filter((m) => m.id !== id)),
    finish: (i: number) => {
      const [scoreA, scoreB] = scores[i];
      const c = queue.courts[i];
      if (c.length < 4) return;
      if (scoreA !== scoreB) setMatches((all) => [{ id: `${Date.now()}-${i}`, court: i + 1, a: c.slice(0, 2), b: c.slice(2), scoreA, scoreB }, ...all]);
      setQueue((q) => finishGame(q, i));
      resetScore(i);
    },
    togglePaid: (n: string) => setPaid((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n])),
  };
}

const Ctx = createContext<ReturnType<typeof useMockStore> | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <Ctx.Provider value={useMockStore()}>{children}</Ctx.Provider>;
}
export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
