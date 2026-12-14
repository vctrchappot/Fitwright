"use client"

import Link from "next/link"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"

import { CommandMenu } from "./command-menu"

const links = {
  Blocks: "/blocks",
  Templates: "/templates",
  Docs: "/docs",
  Themes: "/specimen",
}

export function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2 font-heading text-lg font-semibold tracking-heading"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="size-6 fill-primary"
      >
        <path d="M2 8 16 1l14 7-14 7zM2 12l12 6v13L2 25zm16 6 12-6v6l-12 6z" />
      </svg>
      Fitwright
    </Link>
  )
}

export function Header() {
  const path = usePathname()
  const template =
    path.endsWith("-landing") ||
    path === "/blocks/settings" ||
    path === "/blocks/dashboard" ||
    path === "/blocks/pricing-page"
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-4 px-gutter pt-2.5 sm:h-14 sm:flex-nowrap sm:pt-0 lg:gap-x-8">
        <Logo />
        <nav className="order-last -mx-2.5 flex w-[calc(100%+1.25rem)] min-w-0 gap-1 overflow-x-auto py-1.5 text-sm font-medium tracking-copy sm:order-none sm:mx-0 sm:w-auto sm:py-0">
          {Object.entries(links).map(([label, href]) => {
            const active =
              path === href ||
              (href === "/blocks" && path.startsWith("/blocks") && !template) ||
              (href === "/templates" && template)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className="rounded-md px-2.5 py-1.5 whitespace-nowrap text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground sm:aria-[current=page]:bg-muted"
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <CommandMenu />
          <button
            type="button"
            aria-label="Toggle dark mode"
            className="grid size-9 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Moon className="size-[18px] dark:hidden" />
            <Sun className="hidden size-[18px] dark:block" />
          </button>
        </div>
      </div>
    </header>
  )
}
