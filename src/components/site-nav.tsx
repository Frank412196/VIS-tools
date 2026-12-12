"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS } from "@/lib/tools";

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="工具">
      <ul className="flex gap-4 text-sm sm:gap-8 sm:text-base">
        {TOOLS.map(({ href, name }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="block border-y-3 border-transparent py-2 whitespace-nowrap hover:border-b-current aria-[current=page]:border-b-board aria-[current=page]:font-bold dark:aria-[current=page]:border-b-tag"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
