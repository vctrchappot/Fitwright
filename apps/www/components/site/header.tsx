"use client"

import Link from "next/link"
import { Moon, Sun, ArrowUpRight } from "lucide-react"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"

export function Header() {
  const path = usePathname()
  const template =
    path.endsWith("-landing") ||
    path === "/blocks/settings" ||
    path === "/blocks/dashboard" ||
    path === "/blocks/pricing-page"
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-3 px-gutter py-3.5 sm:gap-x-6 lg:gap-x-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-xl font-semibold tracking-heading"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="size-7 fill-primary"
          >
            <path d="M2 8 16 1l14 7-14 7zM2 12l12 6v13L2 25zm16 6 12-6v6l-12 6z" />
          </svg>
          Fitwright
        </Link>
        <nav className="order-last flex w-full gap-5 pt-3 text-sm font-medium tracking-copy sm:order-none sm:w-auto sm:pt-0">
          {Object.entries({
            Blocks: "/",
            Templates: "/templates",
            Docs: "/docs",
          }).map(([label, href]) => {
            const active =
              href === path ||
              (href === "/" && path.startsWith("/blocks") && !template) ||
              (href === "/templates" && template)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className="text-muted-foreground hover:text-foreground aria-current:text-foreground"
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle dark mode"
            className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-muted"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Moon className="size-[18px] dark:hidden" />
            <Sun className="hidden size-[18px] dark:block" />
          </button>
          <Link
            href="/docs"
            className="flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium tracking-copy text-primary-foreground hover:opacity-90 sm:px-4"
          >
            Get started <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
