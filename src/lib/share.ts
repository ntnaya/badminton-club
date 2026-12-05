export const lineShare = (text: string) => `https://line.me/R/share?text=${encodeURIComponent(text)}`;

/** ลิงก์เต็มของหน้าในเว็บ ใช้ได้เฉพาะฝั่งเบราว์เซอร์ */
export const pageUrl = (path: string) => `${typeof window === "undefined" ? "" : window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
