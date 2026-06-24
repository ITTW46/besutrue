import Link from "next/link";
import type { Business } from "@/lib/types";

export function Footer({ business }: { business: Business }) {
  return (
    <footer id="contact" className="mt-20 bg-forest text-cream/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-cream">
            {business.name}
          </h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
            {business.tagline} ที่อยากให้ทุกแก้วและทุกจานเป็นช่วงเวลาดี ๆ ของคุณ
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-sage">
            ติดต่อ
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="text-cream/80">{business.address}</li>
            <li>
              โทร:{" "}
              <a className="hover:text-sage" href={`tel:${business.phone}`}>
                {business.phone}
              </a>
            </li>
            <li>
              อีเมล:{" "}
              <a className="hover:text-sage" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-sage">
            เวลาเปิด - ปิด
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {business.hours.map((h, i) => (
              <li key={i} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-cream/60">{h.time}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-4 text-sm">
            {business.social.facebook && (
              <a className="hover:text-sage" href={business.social.facebook}>
                Facebook
              </a>
            )}
            {business.social.instagram && (
              <a className="hover:text-sage" href={business.social.instagram}>
                Instagram
              </a>
            )}
            {business.social.line && (
              <span className="text-cream/80">LINE {business.social.line}</span>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-cream/50 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {business.name}. เทมเพลตตัวอย่าง (mockup)
          </span>
          <Link href="/admin" className="hover:text-sage">
            หลังบ้าน (Admin)
          </Link>
        </div>
      </div>
    </footer>
  );
}
