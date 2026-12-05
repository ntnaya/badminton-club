"use client";
import { Button } from "@/components/ui/button";
import { lineShare, pageUrl } from "@/lib/share";

export function LineButton({ label, text, path }: { label: string; text: string; path: string }) {
  return <Button variant="outline" onClick={() => window.open(lineShare(`${text}\n${pageUrl(path)}`), "_blank", "noopener,noreferrer")}>{label}</Button>;
}
