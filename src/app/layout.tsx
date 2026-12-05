import type { Metadata } from "next";
import { Suspense } from "react";
import { BottomNav } from "@/components/bottom-nav";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = { title: "ก๊วนแบด", description: "ลงชื่อ จัดคิว และหารค่าก๊วนแบด", robots: { index: false } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;700&display=swap" />
      </head>
      <body>
        <StoreProvider>
          <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-3 bg-background px-4 pt-5 pb-28">
            <Suspense>{children}</Suspense>
          </main>
          <Suspense><BottomNav /></Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
