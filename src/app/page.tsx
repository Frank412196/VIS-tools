import Link from "next/link";
import ToolIllustration from "@/components/tool-illustration";
import { SITE_NAME, TOOLS } from "@/lib/tools";

const HANG_DELAYS = ["0ms", "120ms", "240ms"];

export default function Home() {
  return (
    <main className="flex-1">
      {/* 洞洞板：工具就掛在上面，點了就能拿來用 */}
      <section className="bg-board text-white">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-10">
          <h1 className="font-display text-[clamp(2.5rem,8.5vw,6.5rem)] leading-[1.1] font-black tracking-tight whitespace-nowrap">
            {SITE_NAME}
          </h1>
          <p className="mt-5 text-lg sm:text-xl">
            抽獎、專注、看運勢。不用註冊，挑一個就能用。
          </p>
        </div>

        <div className="bg-[radial-gradient(circle,var(--color-board-hole)_3.5px,transparent_4px)] bg-size-[32px_32px] bg-repeat-round">
          <ul className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 pt-6 pb-14 sm:gap-12 sm:px-6 sm:pt-8 sm:pb-20 lg:gap-20">
            {TOOLS.map(({ href, name }, index) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex flex-col items-center gap-4 rounded-lg outline-offset-8 focus-visible:outline-3 focus-visible:outline-white sm:gap-6"
                >
                  <span
                    className="block w-full max-w-64 origin-[50%_4%] animate-hang motion-reduce:animate-none"
                    style={{ animationDelay: HANG_DELAYS[index] }}
                  >
                    <ToolIllustration href={href} />
                  </span>
                  <span className="rounded-sm bg-tag px-2.5 py-1 font-display text-sm font-black whitespace-nowrap text-zinc-900 group-hover:bg-white sm:px-5 sm:py-2 sm:text-2xl">
                    {name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="tools-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <h2
          id="tools-heading"
          className="font-display text-3xl font-black sm:text-4xl"
        >
          箱子裡有什麼
        </h2>
        <ul className="mt-8 border-b-2 border-foreground">
          {TOOLS.map(({ href, name, summary, goodFor, action }) => (
            <li
              key={href}
              className="grid gap-x-10 gap-y-5 border-t-2 border-foreground py-10 md:grid-cols-[14rem_1fr_auto] md:items-center"
            >
              <h3 className="font-display text-3xl font-black">{name}</h3>
              <div className="max-w-xl">
                <p className="text-lg leading-8">{summary}</p>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  適合：{goodFor}
                </p>
              </div>
              <Link
                href={href}
                className="justify-self-start rounded-sm bg-board px-6 py-3 text-lg font-bold text-white transition-colors hover:bg-board-hole"
              >
                {action}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
