import Link from "next/link";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/menu", label: "เมนู" },
  { href: "/#promotions", label: "โปรโมชั่น" },
  { href: "/#contact", label: "ติดต่อเรา" },
];

export function Navbar({ name, tagline }: { name: string; tagline: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-sage/40 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-fern text-cream font-display text-lg font-bold shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            B
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold text-espresso">
              {name}
            </span>
            <span className="block text-xs tracking-widest text-fern/80 uppercase">
              {tagline}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="nav-link text-sm font-medium text-espresso/80 transition-colors hover:text-fern"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/menu"
          className="rounded-full bg-fern px-5 py-2 text-sm font-semibold text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-fern-dark hover:shadow-md"
        >
          สั่งเลย
        </Link>
      </nav>
    </header>
  );
}
