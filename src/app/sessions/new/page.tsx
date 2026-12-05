"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/input";
import { TODAY } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

function NewForm() {
  const { addSession } = useStore();
  const router = useRouter();
  const date = useSearchParams().get("date") ?? TODAY;
  const [error, setError] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const max = Number(get("max"));
    if (!get("title") || !get("date") || !get("time") || !get("place") || !(max > 0)) return setError("กรอกข้อมูลให้ครบ");
    addSession({ title: get("title"), date: get("date"), time: get("time"), place: get("place"), max });
    router.push("/calendar");
  }
  return (
    <Card>
      <form onSubmit={submit} noValidate className="flex flex-col gap-3">
        <Field id="title" name="title" label="ชื่อรอบ" defaultValue="ก๊วนแบด" />
        <Field id="date" name="date" label="วันที่" type="date" defaultValue={date} />
        <Field id="time" name="time" label="เวลา" defaultValue="19:00–22:00" />
        <Field id="place" name="place" label="สนาม" />
        <Field id="max" name="max" label="จำนวนที่รับ" type="number" min={1} defaultValue={12} />
        <p role="alert" className="text-sm text-red-700">{error}</p>
        <Button type="submit">บันทึกรอบ</Button>
      </form>
    </Card>
  );
}

export default function NewSessionPage() {
  return (<><h1 className="text-3xl font-bold">สร้างรอบ</h1><Suspense><NewForm /></Suspense></>);
}
