# Besutrue — เทมเพลตเว็บไซต์คาเฟ่ + หลังบ้าน

เว็บไซต์ตัวอย่าง (mockup) สำหรับร้านกาแฟ/คาเฟ่ พร้อมหน้าโปรโมทสินค้า และระบบหลังบ้าน
สำหรับแก้ไข **โปรโมชั่น / ที่อยู่ / เบอร์ติดต่อ / อีเมล / เมนู** ได้เองโดยไม่ต้องแก้โค้ด

สร้างด้วย **Next.js 16 (App Router) + React 19 + Tailwind CSS v4**

---

## เริ่มใช้งาน

```bash
npm install
npm run dev
```

เปิด http://localhost:3000

| หน้า | URL | คำอธิบาย |
| --- | --- | --- |
| หน้าแรก | `/` | Hero, โปรโมชั่น, เกี่ยวกับร้าน, เมนูแนะนำ, ที่อยู่ |
| เมนูทั้งหมด | `/menu` | รายการเมนูแบ่งตามหมวดหมู่ |
| หลังบ้าน | `/admin` | แก้ไขข้อมูลร้าน (ต้องใส่รหัสผ่าน) |

---

## หลังบ้าน (Admin)

เข้าที่ `/admin` แล้วใส่รหัสผ่าน แก้ไขข้อมูลแล้วกด **"บันทึก"** หน้าเว็บจะอัปเดตทันที

แก้ไขได้:
- ข้อมูลร้าน: ชื่อ, คำโปรย, เกี่ยวกับร้าน, ที่อยู่, เบอร์โทร, อีเมล, ลิงก์แผนที่
- โซเชียล: Facebook, Instagram, LINE
- เวลาเปิด-ปิด (เพิ่ม/ลบได้)
- แบนเนอร์หน้าแรก (Hero)
- โปรโมชั่น: เพิ่ม/ลบ/เปิด-ปิดการแสดง
- เมนู: เพิ่ม/ลบ/แก้ไข

### รหัสผ่าน

คัดลอก `.env.example` เป็น `.env.local` แล้วตั้งค่า:

```bash
cp .env.example .env.local
```

```
ADMIN_PASSWORD=changeme
SESSION_SECRET=<ใส่ค่าสุ่มยาว ๆ>
```

> ถ้าไม่ตั้ง env โค้ดจะ fallback เป็นรหัส `besutrue123` (ดู `src/lib/auth.ts`) — **ตั้งรหัสจริงก่อนใช้งาน**
> ไฟล์ `.env.local` ถูก gitignore ไว้แล้ว จะไม่ถูก push ขึ้น repo

---

## ข้อมูลทั้งหมดอยู่ที่ไหน

ทุกอย่างเก็บในไฟล์เดียว: [`content/site.json`](content/site.json)
จะแก้ผ่านหน้า `/admin` หรือแก้ไฟล์ตรง ๆ ก็ได้

---

## โครงสร้างโปรเจกต์

```
src/
  app/
    page.tsx            หน้าแรก
    menu/page.tsx       หน้าเมนู
    admin/page.tsx      หลังบ้าน (เช็ก login ฝั่งเซิร์ฟเวอร์)
    api/
      content/route.ts  GET = อ่านข้อมูล, POST = บันทึก (ต้อง login)
      login/route.ts    ตรวจรหัสผ่าน + ตั้ง cookie
      logout/route.ts   ออกจากระบบ
  components/
    Navbar.tsx, Footer.tsx, PromoCard.tsx
    admin/LoginForm.tsx, admin/AdminEditor.tsx
  lib/
    types.ts            โครงสร้างข้อมูล (TypeScript)
    content.ts          อ่าน/เขียน content/site.json
    auth.ts             ตรวจรหัสผ่าน + session cookie
content/site.json       ข้อมูลร้านทั้งหมด
```

---

## POS (ระบบขายหน้าร้าน)

โฟลเดอร์ `pos/` เป็นแอปแยกต่างหาก (มี dependencies/บิลด์ของตัวเอง) และถูก **gitignore ไว้**
จึงไม่รวมมากับ repo นี้ เพราะ `pos/content/settings.json` เก็บคีย์จริง (LINE token, PromptPay)
ถ้าจะเผยแพร่ POS ให้ทำเป็น repo แยกและล้างคีย์ใน `settings.json` ออกก่อน

---

## ปรับแต่งหน้าตา

- สี/ฟอนต์: [`src/app/globals.css`](src/app/globals.css) (ธีม `@theme` ของ Tailwind v4)
- โทนสีปัจจุบัน: ครีม–กาแฟ–คาราเมล (อุ่น เหมาะกับคาเฟ่)

---

## หมายเหตุก่อน deploy จริง

ตอนนี้ข้อมูลเก็บเป็นไฟล์ `site.json` ซึ่งทำงานได้ดีตอนรันบนเครื่อง/เซิร์ฟเวอร์ Node ปกติ
แต่บนโฮสต์แบบ **serverless (เช่น Vercel)** ระบบไฟล์เป็น read-only การกด "บันทึก" จะไม่ถาวร

ถ้าจะใช้งานจริงบน Vercel ให้เปลี่ยนที่เก็บข้อมูลใน [`src/lib/content.ts`](src/lib/content.ts)
ไปเป็นอย่างใดอย่างหนึ่ง (โครงสร้าง API เดิมใช้ต่อได้เลย):
- Vercel Edge Config / Blob
- ฐานข้อมูล เช่น Neon Postgres หรือ Upstash Redis (ผ่าน Vercel Marketplace)
```
