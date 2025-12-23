"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/stays", label: "Stays" },
  { href: "/drive", label: "Drive" },
  { href: "/events", label: "Events" },
  { href: "/services", label: "Services" },
  { href: "/concierge", label: "Concierge" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  // Exact match OR child routes (e.g. /stays/[id])
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between px-10 py-6 border-b border-white/10">
      {/* Logo */}
      <Link href="/" className="font-serif text-2xl tracking-wide text-opv-bone no-underline">
        OPV
      </Link>

      {/* Nav */}
      <nav className="flex items-center gap-10 text-sm">
        {nav.map((item) => {
          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "relative no-underline transition",
                active ? "text-opv-bone" : "text-opv-sand hover:text-opv-bone",
              ].join(" ")}
            >
              {item.label}

              {/* active underline */}
              <span
                className={[
                  "pointer-events-none absolute left-0 -bottom-2 h-[2px] w-full rounded-full transition-opacity",
                  active ? "opacity-100 bg-opv-gold" : "opacity-0 bg-opv-gold",
                ].join(" ")}
              />
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
