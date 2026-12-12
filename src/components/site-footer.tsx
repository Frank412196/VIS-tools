import Link from "next/link";
import { SITE_NAME, TOOLS } from "@/lib/tools";

export default function SiteFooter() {
  return (
    <footer className="bg-zinc-900 text-zinc-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <Link href="/" className="font-display text-2xl font-black">
            {SITE_NAME}
          </Link>
          <p className="mt-2 text-zinc-400">
            名單和紀錄只留在你的瀏覽器分頁，重新整理就會清空。
          </p>
        </div>
        <nav aria-label="頁尾">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {TOOLS.map(({ href, name }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="underline-offset-4 hover:underline"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
