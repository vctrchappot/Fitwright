"use client"

import { useState, useSyncExternalStore, type ReactNode } from "react"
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

export function Snippet({
  value,
  label,
  title,
  children,
}: {
  value: string
  label: string
  /** File name or language shown in the bar above the code. */
  title?: string
  /** Highlighted markup to show instead of the plain value. */
  children?: ReactNode
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-card">
      {title ? (
        <div className="flex h-11 items-center justify-between gap-3 border-b bg-muted/40 pr-1 pl-4">
          <span className="truncate font-mono text-xs text-muted-foreground">
            {title}
          </span>
          <CopyButton compact value={value} label={label} />
        </div>
      ) : null}
      <div className="relative flex min-w-0 items-start gap-2">
        <pre
          tabIndex={0}
          className="min-w-0 flex-1 overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          {children ?? <code>{value}</code>}
        </pre>
        {!title && (
          <div className="p-1.5">
            <CopyButton compact value={value} label={label} />
          </div>
        )}
      </div>
    </div>
  )
}
