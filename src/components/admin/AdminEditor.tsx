"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { SiteContent, Promotion, MenuItem, Hours } from "@/lib/types";

type Status = "idle" | "saving" | "saved" | "error";

function newId(prefix: string) {
  const rand =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${rand}`;
}

/* ---------- small reusable inputs ---------- */

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-espresso">{label}</span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-latte bg-white px-3 py-2 text-sm text-espresso outline-none focus:border-fern focus:ring-2 focus:ring-fern/30"
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-espresso">{label}</span>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-latte bg-white px-3 py-2 text-sm text-espresso outline-none focus:border-fern focus:ring-2 focus:ring-fern/30"
      />
    </label>
  );
}

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-latte bg-white/70 p-6 shadow-sm">
      <h2 className="font-display text-xl font-bold text-espresso">{title}</h2>
      {description && (
        <p className="mt-1 text-sm text-espresso/60">{description}</p>
      )}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

/* ---------- main editor ---------- */

export function AdminEditor({
  initialContent,
}: {
  initialContent: SiteContent;
}) {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function patchBusiness<K extends keyof SiteContent["business"]>(
    key: K,
    value: SiteContent["business"][K],
  ) {
    setContent((c) => ({ ...c, business: { ...c.business, [key]: value } }));
  }

  function patchSocial(key: keyof SiteContent["business"]["social"], value: string) {
    setContent((c) => ({
      ...c,
      business: {
        ...c.business,
        social: { ...c.business.social, [key]: value },
      },
    }));
  }

  function patchHero<K extends keyof SiteContent["hero"]>(
    key: K,
    value: SiteContent["hero"][K],
  ) {
    setContent((c) => ({ ...c, hero: { ...c.hero, [key]: value } }));
  }

  /* hours */
  function updateHour(i: number, patch: Partial<Hours>) {
    setContent((c) => {
      const hours = c.business.hours.map((h, idx) =>
        idx === i ? { ...h, ...patch } : h,
      );
      return { ...c, business: { ...c.business, hours } };
    });
  }
  function addHour() {
    setContent((c) => ({
      ...c,
      business: {
        ...c.business,
        hours: [...c.business.hours, { days: "", time: "" }],
      },
    }));
  }
  function removeHour(i: number) {
    setContent((c) => ({
      ...c,
      business: {
        ...c.business,
        hours: c.business.hours.filter((_, idx) => idx !== i),
      },
    }));
  }

  /* promotions */
  function updatePromo(id: string, patch: Partial<Promotion>) {
    setContent((c) => ({
      ...c,
      promotions: c.promotions.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  }
  function addPromo() {
    setContent((c) => ({
      ...c,
      promotions: [
        ...c.promotions,
        {
          id: newId("promo"),
          title: "โปรโมชั่นใหม่",
          description: "",
          badge: "",
          price: "",
          active: true,
        },
      ],
    }));
  }
  function removePromo(id: string) {
    setContent((c) => ({
      ...c,
      promotions: c.promotions.filter((p) => p.id !== id),
    }));
  }

  /* menu */
  function updateMenu(id: string, patch: Partial<MenuItem>) {
    setContent((c) => ({
      ...c,
      menu: c.menu.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  }
  function addMenu() {
    setContent((c) => ({
      ...c,
      menu: [
        ...c.menu,
        {
          id: newId("m"),
          category: "ทั่วไป",
          name: "เมนูใหม่",
          description: "",
          price: "",
        },
      ],
    }));
  }
  function removeMenu(id: string) {
    setContent((c) => ({
      ...c,
      menu: c.menu.filter((m) => m.id !== id),
    }));
  }

  async function save() {
    setStatus("saving");
    setErrorMsg("");
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setStatus("saved");
        router.refresh();
        setTimeout(() => setStatus("idle"), 2500);
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error || "บันทึกไม่สำเร็จ");
        setStatus("error");
      }
    } catch {
      setErrorMsg("เกิดข้อผิดพลาดในการเชื่อมต่อ");
      setStatus("error");
    }
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.refresh();
  }

  const b = content.business;

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      {/* Sticky action bar */}
      <div className="sticky top-[73px] z-30 -mx-5 mb-6 border-b border-latte bg-cream/90 px-5 py-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-bold text-espresso">
              จัดการข้อมูลร้าน
            </h1>
            <p className="text-xs text-espresso/60">
              แก้ไขแล้วกด &quot;บันทึก&quot; เพื่ออัปเดตหน้าเว็บทันที
            </p>
          </div>
          <div className="flex items-center gap-3">
            {status === "saved" && (
              <span className="text-sm font-medium text-green-600">
                ✓ บันทึกแล้ว
              </span>
            )}
            {status === "error" && (
              <span className="text-sm font-medium text-red-600">{errorMsg}</span>
            )}
            <Link
              href="/"
              className="rounded-full border border-coffee/30 px-4 py-2 text-sm font-medium text-coffee hover:bg-white/60"
            >
              ดูหน้าเว็บ
            </Link>
            <button
              onClick={save}
              disabled={status === "saving"}
              className="rounded-full bg-fern px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-fern-dark disabled:opacity-60"
            >
              {status === "saving" ? "กำลังบันทึก..." : "บันทึก"}
            </button>
            <button
              onClick={logout}
              className="rounded-full px-3 py-2 text-sm font-medium text-espresso/60 hover:text-espresso"
            >
              ออกจากระบบ
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Business */}
        <Card title="ข้อมูลร้าน" description="ชื่อร้าน ที่อยู่ เบอร์ติดต่อ และอีเมล">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="ชื่อร้าน" value={b.name} onChange={(v) => patchBusiness("name", v)} />
            <Field label="คำโปรย (tagline)" value={b.tagline} onChange={(v) => patchBusiness("tagline", v)} />
          </div>
          <Area label="เกี่ยวกับร้าน" value={b.about} onChange={(v) => patchBusiness("about", v)} rows={4} />
          <Area label="ที่อยู่" value={b.address} onChange={(v) => patchBusiness("address", v)} rows={2} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="เบอร์ติดต่อ" value={b.phone} onChange={(v) => patchBusiness("phone", v)} />
            <Field label="อีเมล" value={b.email} onChange={(v) => patchBusiness("email", v)} />
          </div>
          <Field label="ลิงก์แผนที่ (Google Maps)" value={b.mapUrl} onChange={(v) => patchBusiness("mapUrl", v)} />
        </Card>

        {/* Social */}
        <Card title="โซเชียลมีเดีย">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Facebook" value={b.social.facebook} onChange={(v) => patchSocial("facebook", v)} />
            <Field label="Instagram" value={b.social.instagram} onChange={(v) => patchSocial("instagram", v)} />
            <Field label="LINE" value={b.social.line} onChange={(v) => patchSocial("line", v)} />
          </div>
        </Card>

        {/* Hours */}
        <Card title="เวลาเปิด - ปิด">
          {b.hours.map((h, i) => (
            <div key={i} className="flex items-end gap-3">
              <div className="flex-1">
                <Field label="วัน" value={h.days} onChange={(v) => updateHour(i, { days: v })} />
              </div>
              <div className="flex-1">
                <Field label="เวลา" value={h.time} onChange={(v) => updateHour(i, { time: v })} />
              </div>
              <button
                onClick={() => removeHour(i)}
                className="mb-1 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50"
              >
                ลบ
              </button>
            </div>
          ))}
          <button
            onClick={addHour}
            className="rounded-full border border-dashed border-coffee/40 px-4 py-2 text-sm font-medium text-coffee hover:bg-white/60"
          >
            + เพิ่มช่วงเวลา
          </button>
        </Card>

        {/* Hero */}
        <Card title="แบนเนอร์หน้าแรก (Hero)">
          <Field label="หัวข้อใหญ่" value={content.hero.heading} onChange={(v) => patchHero("heading", v)} />
          <Area label="คำอธิบาย" value={content.hero.subheading} onChange={(v) => patchHero("subheading", v)} rows={2} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="ข้อความปุ่ม" value={content.hero.ctaText} onChange={(v) => patchHero("ctaText", v)} />
            <Field label="ลิงก์ปุ่ม" value={content.hero.ctaHref} onChange={(v) => patchHero("ctaHref", v)} />
          </div>
        </Card>

        {/* Promotions */}
        <Card title="โปรโมชั่น" description="เปิด/ปิดและแก้ไขโปรโมชั่นที่จะแสดงบนหน้าแรก">
          {content.promotions.map((p) => (
            <div key={p.id} className="rounded-xl border border-latte bg-cream/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-medium text-espresso">
                  <input
                    type="checkbox"
                    checked={p.active}
                    onChange={(e) => updatePromo(p.id, { active: e.target.checked })}
                    className="h-4 w-4 accent-fern"
                  />
                  {p.active ? "กำลังแสดง" : "ซ่อนอยู่"}
                </label>
                <button
                  onClick={() => removePromo(p.id)}
                  className="rounded-lg px-3 py-1 text-sm text-red-500 hover:bg-red-50"
                >
                  ลบโปรนี้
                </button>
              </div>
              <div className="space-y-3">
                <Field label="ชื่อโปรโมชั่น" value={p.title} onChange={(v) => updatePromo(p.id, { title: v })} />
                <Area label="รายละเอียด" value={p.description} onChange={(v) => updatePromo(p.id, { description: v })} rows={2} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="ป้าย (badge)" value={p.badge} onChange={(v) => updatePromo(p.id, { badge: v })} placeholder="เช่น ลด 25%" />
                  <Field label="ราคา" value={p.price} onChange={(v) => updatePromo(p.id, { price: v })} placeholder="เช่น 129.-" />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addPromo}
            className="rounded-full border border-dashed border-coffee/40 px-4 py-2 text-sm font-medium text-coffee hover:bg-white/60"
          >
            + เพิ่มโปรโมชั่น
          </button>
        </Card>

        {/* Menu */}
        <Card title="เมนู" description="จัดการรายการอาหารและเครื่องดื่ม">
          {content.menu.map((m) => (
            <div key={m.id} className="rounded-xl border border-latte bg-cream/50 p-4">
              <div className="mb-3 flex justify-end">
                <button
                  onClick={() => removeMenu(m.id)}
                  className="rounded-lg px-3 py-1 text-sm text-red-500 hover:bg-red-50"
                >
                  ลบเมนูนี้
                </button>
              </div>
              <div className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="หมวดหมู่" value={m.category} onChange={(v) => updateMenu(m.id, { category: v })} placeholder="เช่น กาแฟ" />
                  <Field label="ราคา" value={m.price} onChange={(v) => updateMenu(m.id, { price: v })} placeholder="เช่น 75.-" />
                </div>
                <Field label="ชื่อเมนู" value={m.name} onChange={(v) => updateMenu(m.id, { name: v })} />
                <Area label="รายละเอียด" value={m.description} onChange={(v) => updateMenu(m.id, { description: v })} rows={2} />
              </div>
            </div>
          ))}
          <button
            onClick={addMenu}
            className="rounded-full border border-dashed border-coffee/40 px-4 py-2 text-sm font-medium text-coffee hover:bg-white/60"
          >
            + เพิ่มเมนู
          </button>
        </Card>
      </div>
    </div>
  );
}
