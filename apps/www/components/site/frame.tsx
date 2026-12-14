"use client"

import { useEffect, useRef, useState } from "react"

export function Frame({
  name,
  title,
  preset = "default",
  width = 1120,
  thumbnail = false,
  state,
}: {
  name: string
  title: string
  preset?: string
  width?: number
  thumbnail?: boolean
  state?: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(0)
  const [height, setHeight] = useState(700)
  useEffect(() => {
    const element = host.current!
    const observer = new ResizeObserver(() =>
      setScale(Math.min(1, element.clientWidth / width))
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [width])
  useEffect(() => {
    const iframe = frame.current!
    const observer = new ResizeObserver(([entry]) =>
      setHeight(Math.ceil(entry.contentRect.height))
    )
    function measure() {
      observer.disconnect()
      const body = iframe.contentDocument?.body
      if (body && iframe.contentDocument?.URL !== "about:blank")
        observer.observe(body)
    }
    iframe.addEventListener("load", measure)
    measure()
    return () => {
      observer.disconnect()
      iframe.removeEventListener("load", measure)
    }
  }, [])
  const h =
    thumbnail &&
    (name.endsWith("-landing") ||
      name === "pricing-page" ||
      name === "settings" ||
      name === "dashboard" ||
      name === "sidebar-01")
      ? Math.min(height, 900)
      : height
  return (
    <div
      ref={host}
      className={thumbnail ? "w-full" : "mx-auto w-full"}
      style={{ maxWidth: width }}
    >
      <div
        className="relative mx-auto overflow-hidden rounded-md bg-background ring-1 ring-border"
        style={{ height: h * scale }}
      >
        <iframe
          ref={frame}
          title={title}
          tabIndex={thumbnail ? -1 : undefined}
          loading={thumbnail ? "lazy" : "eager"}
          src={`/preview/${name}?preset=${preset}${state ? "&state=" + state : ""}`}
          style={{ width, height: h, transform: `scale(${scale})` }}
          className="absolute top-0 left-0 origin-top-left border-0"
        />
      </div>
    </div>
  )
}
