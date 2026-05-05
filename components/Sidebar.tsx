"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_GROUPS, NAV_ITEMS } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-72 shrink-0 flex-col border-r border-bone/10 bg-ink lg:flex">
      <div className="flex flex-col gap-1 px-8 pb-10 pt-10">
        <span className="editorial-eyebrow">Media Horse</span>
        <h1 className="font-serif text-3xl leading-none text-bone">Studio</h1>
        <span className="mt-3 h-px w-10 bg-gold" />
      </div>

      <nav className="flex-1 overflow-y-auto px-4 pb-10">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((item) => item.group === group.id);
          if (items.length === 0) return null;

          return (
            <div key={group.id} className="mb-8">
              <div className="px-4 pb-3">
                <span className="editorial-eyebrow">{group.label}</span>
              </div>
              <ul className="flex flex-col gap-1">
                {items.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={[
                          "group relative flex items-center justify-between rounded-sm px-4 py-2.5 text-sm transition-colors",
                          isActive
                            ? "bg-bone/[0.04] text-bone"
                            : "text-editorial hover:bg-bone/[0.02] hover:text-bone",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "absolute left-0 top-1/2 h-4 w-px -translate-y-1/2 transition-colors",
                            isActive ? "bg-gold" : "bg-transparent",
                          ].join(" ")}
                          aria-hidden
                        />
                        <span className="font-light tracking-wide">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-bone/10 px-8 py-6">
        <p className="editorial-eyebrow">Operator</p>
        <p className="mt-2 text-sm text-bone">Media Horse</p>
        <p className="text-xs text-editorial">Internal studio · v0.1</p>
      </div>
    </aside>
  );
}
