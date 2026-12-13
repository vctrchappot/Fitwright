"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { presets } from "@/lib/presets"

const PresetContext = createContext<{
  preset: string
  setPreset: (preset: string) => void
} | null>(null)

export function Preview({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState("default")
  return (
    <PresetContext value={{ preset, setPreset }}>
      <div data-preset={preset}>{children}</div>
    </PresetContext>
  )
}

export function PreviewTools() {
  const { resolvedTheme, setTheme } = useTheme()
  const context = useContext(PresetContext)
  if (!context) return null
  const { preset, setPreset } = context
  return (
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
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <Moon className="dark:hidden" />
        <Sun className="hidden dark:block" />
      </Button>
    </div>
  )
}
