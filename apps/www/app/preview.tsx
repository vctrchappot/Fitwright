"use client"

import { useState, type ReactNode } from "react"
import { Moon, Sun, Layers } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { presets } from "@/lib/presets"

export function Preview({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState("default")
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <div data-preset={preset}>
      <header className="border-b px-gutter">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-heading text-lg font-semibold tracking-heading">
            <Layers className="size-5 text-primary" aria-hidden="true" />
            Fitwright
            <span className="ml-2 hidden border-l pl-4 font-mono text-xs font-normal tracking-normal text-muted-foreground sm:inline">
              Hero 01
            </span>
          </div>
          <div className="flex items-center gap-3">
            <select
              aria-label="Preset"
              className="h-9 rounded-md border bg-background px-2 text-sm"
              value={preset}
              onChange={(event) => setPreset(event.target.value)}
            >
              {presets.map(({ name, title }) => (
                <option key={name} value={name}>
                  {name === "default" ? "Default" : title}
                </option>
              ))}
            </select>
            <Button
              aria-label="Toggle dark mode"
              variant="outline"
              size="icon"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              <Moon className="dark:hidden" />
              <Sun className="hidden dark:block" />
            </Button>
          </div>
        </div>
      </header>
      {children}
    </div>
  )
}
