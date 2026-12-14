"use client"

import { useState, useSyncExternalStore } from "react"
import { Check, Copy, Sparkles } from "lucide-react"

const subscribe = () => () => {}
export function useOrigin() {
  return useSyncExternalStore(
    subscribe,
    () => location.origin,
    () => ""
  )
}

export function CopyButton({
  value,
  label,
  compact = false,
  prompt = false,
}: {
  value: string
  label: string
  compact?: boolean
  prompt?: boolean
}) {
  const [state, setState] = useState("idle")
  const Icon = state === "done" ? Check : prompt ? Sparkles : Copy
  const text =
    state === "done"
      ? "Copied"
      : state === "error"
        ? "Select text to copy"
        : label
  return (
    <div className="relative z-10 shrink-0">
      <button
        type="button"
        title={text}
        aria-label={text}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value)
            setState("done")
            setTimeout(() => setState("idle"), 1800)
          } catch {
            setState(state === "error" ? "idle" : "error")
          }
        }}
        className={`inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-medium ${compact ? "w-9 text-muted-foreground hover:bg-muted hover:text-foreground" : "border bg-background px-3 hover:bg-muted"}`}
      >
        <Icon aria-hidden="true" className="size-4" />
        {!compact && text}
        {compact && state === "done" && (
          <span
            role="status"
            className="pointer-events-none absolute right-0 bottom-full mb-1 rounded-md bg-foreground px-2 py-1 text-xs text-background"
          >
            Copied
          </span>
        )}
      </button>
      {state === "error" && (
        <textarea
          aria-label={label}
          readOnly
          onFocus={(e) => e.target.select()}
          value={value}
          className="absolute top-full right-0 z-10 w-60 rounded-md border bg-background p-2 text-sm"
        />
      )}
    </div>
  )
}

export function Snippet({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-2 rounded-lg border bg-muted/40 p-2">
      <pre
        tabIndex={0}
        className="min-w-0 p-2 font-mono text-[13px] leading-6 wrap-anywhere whitespace-pre-wrap"
      >
        <code>{value}</code>
      </pre>
      <CopyButton compact value={value} label={label} />
    </div>
  )
}
