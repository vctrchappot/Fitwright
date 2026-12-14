"use client"

import { useSyncExternalStore } from "react"

import { packageManagers, type PackageManager } from "@/lib/catalog"
import { CopyButton } from "./copy"

const key = "fitwright:package-manager"
const names = Object.keys(packageManagers) as PackageManager[]

function subscribe(notify: () => void) {
  window.addEventListener("fitwright:package-manager", notify)
  window.addEventListener("storage", notify)
  return () => {
    window.removeEventListener("fitwright:package-manager", notify)
    window.removeEventListener("storage", notify)
  }
}

function read(): PackageManager {
  try {
    const value = localStorage.getItem(key)
    return names.find((name) => name === value) ?? "pnpm"
  } catch {
    return "pnpm"
  }
}

export function usePackageManager() {
  return useSyncExternalStore(subscribe, read, () => "pnpm" as const)
}

function choose(manager: PackageManager) {
  try {
    localStorage.setItem(key, manager)
  } catch {}
  window.dispatchEvent(new Event("fitwright:package-manager"))
}

/** A shadcn command with a remembered choice of package manager. */
export function CommandSnippet({
  args,
  label,
}: {
  /** Everything after `shadcn add`, e.g. `@fitwright/hero-01`. */
  args: string
  label: string
}) {
  const manager = usePackageManager()
  const command = `${packageManagers[manager]} ${args}`
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-card">
      <div className="flex h-11 items-center justify-between gap-3 border-b bg-muted/40 pr-1 pl-2">
        <div
          role="group"
          aria-label="Package manager"
          className="flex items-center gap-0.5"
        >
          {names.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={manager === name}
              onClick={() => choose(name)}
              className="h-7 cursor-pointer rounded-md px-2 font-mono text-xs text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:ring-1 aria-pressed:ring-border"
            >
              {name}
            </button>
          ))}
        </div>
        <CopyButton compact value={command} label={label} />
      </div>
      <pre
        tabIndex={0}
        className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <code>
          <span className="text-muted-foreground select-none">$ </span>
          {command}
        </code>
      </pre>
    </div>
  )
}
