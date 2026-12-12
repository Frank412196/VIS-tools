import Link from "next/link";
import { SITE_NAME } from "@/lib/tools";
import SiteNav from "./site-nav";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
      <Link
        href="/"
        aria-label={`${SITE_NAME}首頁`}
        className="flex items-center gap-2.5 font-display text-lg font-black whitespace-nowrap"
      >
        <svg viewBox="0 0 32 28" aria-hidden className="h-7 w-8">
          <path
            d="M 10 8 V 5 a 3 3 0 0 1 3 -3 h 6 a 3 3 0 0 1 3 3 v 3"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
          />
          <rect y={8} width={32} height={20} rx={3} className="fill-board" />
          <rect y={15} width={32} height={3} fill="white" />
          <rect x={12} y={12} width={8} height={9} rx={1.5} className="fill-tag" />
        </svg>
        <span className="max-sm:sr-only">{SITE_NAME}</span>
        <span aria-hidden className="sm:hidden">
          VIS
        </span>
      </Link>
      <SiteNav />
    </header>
  );
}
