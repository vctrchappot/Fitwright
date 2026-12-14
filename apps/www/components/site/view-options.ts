"use client"

import { useSyncExternalStore } from "react"

// Keep the static page available before hydration. Updating a filter should
// replace the current history entry, so Back skips intermediate keystrokes.
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify)
  window.addEventListener("fitwright:options", notify)
  return () => {
    window.removeEventListener("popstate", notify)
    window.removeEventListener("fitwright:options", notify)
  }
}

export function useViewOptions() {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => ""
  )
  return new URLSearchParams(search)
}

export function updateOptions(changes: Record<string, string>) {
  const url = new URL(location.href)
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  history.replaceState(null, "", url)
  window.dispatchEvent(new Event("fitwright:options"))
}

export function filterSuffix(query: string, category: string) {
  const params = new URLSearchParams()
  if (query) params.set("q", query)
  if (category) params.set("category", category)
  return params.size ? "?" + params.toString() : ""
}
