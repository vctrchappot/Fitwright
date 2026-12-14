"use client"

import { Dialog } from "@base-ui/react/dialog"
import {
  BookOpen,
  CornerDownLeft,
  FileText,
  LayoutTemplate,
  Palette,
  Search,
  Square,
} from "lucide-react"
import { useRouter } from "next/navigation"
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"

import { catalog } from "@/lib/catalog"

type Entry = {
  group: string
  title: string
  detail?: string
  href: string
  keywords: string
  kind: "page" | "doc" | "block" | "template"
}

const pages: Entry[] = [
  {
    group: "Pages",
    title: "Browse blocks",
    href: "/blocks",
    kind: "page",
    keywords: "catalogue gallery all",
  },
  {
    group: "Pages",
    title: "Templates",
    href: "/templates",
    kind: "page",
    keywords: "pages full",
  },
  {
    group: "Pages",
    title: "Theme presets",
    href: "/specimen",
    kind: "page",
    keywords: "specimen colours fonts dark",
  },
  {
    group: "Docs",
    title: "Get started",
    href: "/docs#setup",
    kind: "doc",
    keywords: "install installation registry components.json",
  },
  {
    group: "Docs",
    title: "Choose a preset",
    href: "/docs#preset",
    kind: "doc",
    keywords: "theme tokens css",
  },
  {
    group: "Docs",
    title: "Page order",
    href: "/docs#order",
    kind: "doc",
    keywords: "structure layout",
  },
  {
    group: "Docs",
    title: "Styling",
    href: "/docs#styling",
    kind: "doc",
    keywords: "tokens customise",
  },
  {
    group: "Docs",
    title: "AI tools",
    href: "/docs#agents",
    kind: "doc",
    keywords: "llms prompt agent",
  },
]

const entries: Entry[] = [
  ...pages,
  ...catalog.map((item) => ({
    group: item.category === "Template" ? "Templates" : "Blocks",
    title: item.title,
    detail:
      item.category === "Template"
        ? item.name
        : `${item.category} · ${item.name}`,
    href: item.path,
    kind:
      item.category === "Template" ? ("template" as const) : ("block" as const),
    keywords: `${item.name} ${item.category} ${item.description}`,
  })),
]

const icons = {
  page: Square,
  doc: BookOpen,
  block: FileText,
  template: LayoutTemplate,
}

const noop = () => () => {}
function useShortcutLabel() {
  return useSyncExternalStore(
    noop,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "⌘K"
  )
}

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const router = useRouter()
  const list = useRef<HTMLUListElement>(null)
  const id = useId()
  const shortcut = useShortcutLabel()

  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener("keydown", toggle)
    return () => window.removeEventListener("keydown", toggle)
  }, [])

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return entries.filter((entry) => {
      const text = `${entry.title} ${entry.keywords}`.toLowerCase()
      return words.every((word) => text.includes(word))
    })
  }, [query])
  const groups = [...new Set(results.map((entry) => entry.group))]

  useEffect(() => {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" })
  }, [active])

  function go(entry: Entry | undefined) {
    if (!entry) return
    setOpen(false)
    router.push(entry.href)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) {
          setQuery("")
          setActive(0)
        }
      }}
    >
      <Dialog.Trigger className="group flex h-9 w-9 cursor-pointer items-center justify-center gap-2 rounded-lg border bg-card text-sm tracking-copy text-muted-foreground shadow-card hover:bg-muted hover:text-foreground md:w-52 md:justify-start md:px-3 lg:w-60">
        <Search aria-hidden="true" className="size-4 shrink-0" />
        <span className="whitespace-nowrap max-md:sr-only">Search…</span>
        <kbd
          aria-hidden="true"
          className="ml-auto hidden rounded-sm border bg-background px-1.5 font-mono text-[0.6875rem] whitespace-nowrap md:block"
        >
          {shortcut}
        </kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-[2px] transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed top-[12vh] left-1/2 z-50 flex max-h-[min(34rem,76vh)] w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-float transition-[opacity,scale] duration-150 data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none">
          <Dialog.Title className="sr-only">Search Fitwright</Dialog.Title>
          <div className="flex items-center gap-3 border-b px-4">
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            <input
              autoFocus
              role="combobox"
              aria-expanded="true"
              aria-controls={`${id}-list`}
              aria-activedescendant={
                results[active] ? `${id}-${active}` : undefined
              }
              aria-label="Search blocks, templates and docs"
              placeholder="Search blocks, templates and docs…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault()
                  const step = event.key === "ArrowDown" ? 1 : -1
                  setActive((index) =>
                    results.length
                      ? (index + step + results.length) % results.length
                      : 0
                  )
                } else if (event.key === "Enter") {
                  event.preventDefault()
                  go(results[active])
                }
              }}
              className="h-13 min-w-0 flex-1 bg-transparent text-base tracking-copy outline-none placeholder:text-muted-foreground"
            />
            <Dialog.Close className="rounded-sm border px-1.5 font-mono text-[0.6875rem] text-muted-foreground hover:text-foreground">
              Esc
            </Dialog.Close>
          </div>
          <ul
            ref={list}
            id={`${id}-list`}
            role="listbox"
            aria-label="Results"
            className="min-h-0 flex-1 overflow-y-auto p-2"
          >
            {groups.map((group) => (
              <li key={group} role="presentation">
                <p
                  aria-hidden="true"
                  className="px-2 pt-3 pb-1.5 font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase first:pt-1"
                >
                  {group}
                </p>
                <ul role="group" aria-label={group}>
                  {results.map((entry, index) => {
                    if (entry.group !== group) return null
                    const Icon =
                      entry.href === "/specimen" ? Palette : icons[entry.kind]
                    return (
                      <li
                        key={entry.href}
                        id={`${id}-${index}`}
                        role="option"
                        aria-selected={index === active}
                        onPointerMove={() => setActive(index)}
                        onClick={() => go(entry)}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm tracking-copy aria-selected:bg-accent aria-selected:text-accent-foreground"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground"
                        />
                        <span className="truncate">{entry.title}</span>
                        {entry.detail && (
                          <span className="ml-auto shrink-0 truncate font-mono text-xs text-muted-foreground max-sm:hidden">
                            {entry.detail}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
            {!results.length && (
              <li
                role="presentation"
                className="px-2 py-10 text-center text-sm text-muted-foreground"
              >
                No results for “{query}”
              </li>
            )}
          </ul>
          <div className="flex items-center gap-4 border-t bg-muted/40 px-4 py-2.5 font-mono text-[0.6875rem] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <kbd className="rounded-sm border bg-background px-1">↑</kbd>
              <kbd className="rounded-sm border bg-background px-1">↓</kbd>
              to move
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="grid rounded-sm border bg-background px-1 py-0.5">
                <CornerDownLeft aria-label="Enter" className="size-3" />
              </kbd>
              to open
            </span>
            <span className="ml-auto">{results.length} results</span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
