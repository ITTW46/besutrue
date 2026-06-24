import { getContent } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import type { MenuItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const { menu } = await getContent();

  // จัดกลุ่มเมนูตามหมวดหมู่ โดยคงลำดับที่พบครั้งแรกไว้
  const groups: { category: string; items: MenuItem[] }[] = [];
  for (const item of menu) {
    let group = groups.find((g) => g.category === item.category);
    if (!group) {
      group = { category: item.category, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <Reveal>
        <header className="text-center">
          <span className="inline-block rounded-full border border-fern/30 bg-white/50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-fern">
            เมนู
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-espresso">
            เมนูทั้งหมด
          </h1>
          <p className="mt-3 text-espresso/60">
            คัดวัตถุดิบคุณภาพ ทำสดใหม่ทุกออเดอร์
          </p>
        </header>
      </Reveal>

      <div className="mt-12 space-y-12">
        {groups.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 70}>
            <div>
              <h2 className="font-display text-2xl font-bold text-fern">
                {group.category}
              </h2>
              <div className="mt-4 divide-y divide-latte/70">
                {group.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 rounded-lg px-2 py-4 transition-colors hover:bg-white/60"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-espresso">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-espresso/60">
                        {item.description}
                      </p>
                    </div>
                    <span className="whitespace-nowrap font-display text-lg font-bold text-coffee">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
