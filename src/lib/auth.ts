import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "besutrue_admin";

function secret(): string {
  return process.env.SESSION_SECRET || "dev-secret-change-me";
}

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "besutrue123";
}

// สร้าง token แบบ HMAC จากคำว่า "admin" + คีย์ลับ จึงไม่ต้องเก็บ session ฝั่งเซิร์ฟเวอร์
export function createSessionToken(): string {
  return createHmac("sha256", secret()).update("admin").digest("hex");
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyPassword(input: string): boolean {
  return safeCompare(input, adminPassword());
}

export function isValidToken(token: string | undefined): boolean {
  if (!token) return false;
  return safeCompare(token, createSessionToken());
}

// ใช้ในฝั่งเซิร์ฟเวอร์ (route handler / server component) เพื่อตรวจว่าล็อกอินอยู่ไหม
export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return isValidToken(store.get(SESSION_COOKIE)?.value);
}
