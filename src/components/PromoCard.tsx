import type { Promotion } from "@/lib/types";

export function PromoCard({ promo }: { promo: Promotion }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-latte bg-white/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sage hover:shadow-lg hover:shadow-fern/10">
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-fern to-sage transition-transform duration-300 group-hover:scale-x-100" />
      {promo.badge && (
        <span className="absolute right-5 top-5 rounded-full bg-fern px-3 py-1 text-xs font-bold text-cream">
          {promo.badge}
        </span>
      )}
      <h3 className="pr-20 font-display text-xl font-bold text-espresso">
        {promo.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso/70">
        {promo.description}
      </p>
      {promo.price && (
        <p className="mt-4 font-display text-2xl font-bold text-caramel">
          {promo.price}
        </p>
      )}
    </article>
  );
}
