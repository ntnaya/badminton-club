"use client";
import { createContext, useContext, useState } from "react";
import { initialSessions, type Session } from "./mock-data";
import { finishGame, type QueueState } from "./queue";

function useMockStore() {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [queue, setQueue] = useState<QueueState>({ courts: [["ต้น", "มายด์", "บอส", "แพร"], ["นัท", "ฝน", "เจ", "อิง"]], waiting: ["โอ๊ต", "พลอย"], games: {} });
  const [bill, setBill] = useState({ court: 600, shuttles: 8 });
  const [paid, setPaid] = useState<string[]>([]);
  return {
    sessions, queue, bill, setBill, paid,
    addSession: (s: Omit<Session, "id" | "players">) => setSessions((all) => [...all, { ...s, id: crypto.randomUUID?.() ?? String(Date.now()), players: [] }]),
    join: (id: string, name: string) => setSessions((all) => all.map((s) => (s.id === id && !s.players.includes(name) ? { ...s, players: [...s.players, name] } : s))),
    finish: (i: number) => setQueue((q) => finishGame(q, i)),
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
