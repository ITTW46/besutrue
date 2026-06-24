import { promises as fs } from "fs";
import path from "path";
import type { SiteContent } from "./types";

// เก็บข้อมูลร้านเป็นไฟล์ JSON ไว้ใน /content/site.json
// หมายเหตุ: บนโฮสต์แบบ serverless (เช่น Vercel) ระบบไฟล์เป็น read-only
// ถ้าจะใช้งานจริงควรเปลี่ยนไปเก็บใน database หรือ Vercel Blob/Edge Config
const CONTENT_PATH = path.join(process.cwd(), "content", "site.json");

export async function getContent(): Promise<SiteContent> {
  const raw = await fs.readFile(CONTENT_PATH, "utf-8");
  return JSON.parse(raw) as SiteContent;
}

export async function saveContent(content: SiteContent): Promise<void> {
  const json = JSON.stringify(content, null, 2);
  await fs.writeFile(CONTENT_PATH, json + "\n", "utf-8");
}
