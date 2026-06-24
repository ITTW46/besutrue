"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * ห่อเนื้อหาให้ค่อย ๆ ปรากฏเมื่อเลื่อนหน้าจอมาถึง (scroll reveal)
 * - delay (ms) ใช้ทำเอฟเฟกต์ทยอยขึ้นทีละชิ้น (stagger)
 * - เคารพ prefers-reduced-motion ผ่าน CSS ใน globals.css
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
