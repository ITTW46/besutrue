import Link from "next/link";
import { getContent } from "@/lib/content";
import { PromoCard } from "@/components/PromoCard";
import { Reveal } from "@/components/Reveal";
import { FloatingLeaves } from "@/components/FloatingLeaves";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { business, hero, promotions } = await getContent();
  const activePromos = promotions.filter((p) => p.active);

  return (
    <>
      {/* Hero */}
      <section className="hero-surface">
        <FloatingLeaves />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span
              className="enter inline-block rounded-full border border-fern/30 bg-white/50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-fern"
              style={{ animationDelay: "60ms" }}
            >
              {business.tagline}
            </span>
            <h1
              className="enter mt-5 font-display text-4xl font-bold leading-tight text-espresso md:text-5xl"
              style={{ animationDelay: "160ms" }}
            >
              {hero.heading}
            </h1>
            <p
              className="enter mt-5 max-w-md text-lg leading-relaxed text-espresso/70"
              style={{ animationDelay: "300ms" }}
            >
              {hero.subheading}
            </p>
            <div
              className="enter mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "440ms" }}
            >
              <Link
                href={hero.ctaHref}
                className="rounded-full bg-fern px-7 py-3 font-semibold text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-fern-dark hover:shadow-md"
              >
                {hero.ctaText}
              </Link>
              <Link
                href="#contact"
                className="rounded-full border border-fern/40 px-7 py-3 font-semibold text-fern transition-colors hover:bg-white/60"
              >
                หาทางมาร้าน
              </Link>
            </div>
          </div>

          <div
            className="enter mx-auto w-full max-w-sm"
            style={{ animationDelay: "320ms" }}
          >
            <div className="float-slow relative aspect-square w-full">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-moss to-forest shadow-xl" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-cream">
                <div className="relative">
                  <div className="pointer-events-none absolute -top-7 left-1/2 flex -translate-x-1/2 gap-1.5">
                    <span className="steam h-6 w-1 rounded-full bg-cream/50" />
                    <span
                      className="steam h-8 w-1 rounded-full bg-cream/50"
                      style={{ animationDelay: "0.7s" }}
                    />
                    <span
                      className="steam h-6 w-1 rounded-full bg-cream/50"
                      style={{ animationDelay: "1.3s" }}
                    />
                  </div>
                  <span className="text-7xl" aria-hidden>
                    ☕
                  </span>
                </div>
                <p className="mt-4 font-display text-2xl font-bold">
                  {business.name}
                </p>
                <p className="text-sm text-cream/70">freshly roasted daily</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section id="promotions" className="mx-auto max-w-6xl px-5 py-16">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-espresso">
            โปรโมชั่นตอนนี้
          </h2>
          <p className="mt-2 text-espresso/60">ข้อเสนอพิเศษที่กำลังเปิดอยู่</p>
        </Reveal>

        {activePromos.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activePromos.map((promo, i) => (
              <Reveal key={promo.id} delay={i * 90} className="h-full">
                <PromoCard promo={promo} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-latte bg-white/40 p-8 text-center text-espresso/50">
            ยังไม่มีโปรโมชั่นในขณะนี้ ติดตามเร็ว ๆ นี้
          </p>
        )}
      </section>

      <div className="section-divider mx-auto max-w-6xl" />

      {/* About */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 className="font-display text-3xl font-bold text-espresso">
            เรื่องราวของ {business.name}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-espresso/70">
            {business.about}
          </p>
        </section>
      </Reveal>

      {/* Location */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal>
          <div className="grid gap-8 rounded-3xl border border-latte bg-white/70 p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="font-display text-3xl font-bold text-espresso">
                แวะมาหาเรา
              </h2>
              <p className="mt-4 leading-relaxed text-espresso/70">
                {business.address}
              </p>
              <dl className="mt-6 space-y-1 text-sm text-espresso/70">
                <div className="flex gap-2">
                  <dt className="font-semibold text-espresso">โทร:</dt>
                  <dd>{business.phone}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-espresso">อีเมล:</dt>
                  <dd>{business.email}</dd>
                </div>
              </dl>
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-fern px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-fern-dark"
              >
                เปิดแผนที่ Google Maps
              </a>
            </div>
            <div className="rounded-2xl bg-sand/80 p-6">
              <h3 className="font-display text-xl font-bold text-espresso">
                เวลาเปิด - ปิด
              </h3>
              <ul className="mt-4 space-y-3">
                {business.hours.map((h, i) => (
                  <li
                    key={i}
                    className="flex justify-between border-b border-latte/70 pb-2 text-espresso/80"
                  >
                    <span className="font-medium">{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
