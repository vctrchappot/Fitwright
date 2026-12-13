"use client"

import { useState, type ReactNode } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Navbar01 } from "@/registry/blocks/navbar-01/navbar-01"
import { presets } from "@/lib/presets"

export function Preview({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState("default")
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <div data-preset={preset}>
      <Navbar01
        id="navigation"
        action={null}
        tools={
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
        }
      />
      {children}
    </div>
  )
}
