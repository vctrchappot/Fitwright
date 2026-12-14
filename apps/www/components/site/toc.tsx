"use client"

import { useEffect, useState } from "react"

/** "On this page" with the section in view marked as current. */
export function TableOfContents({
  items,
}: {
  items: { id: string; label: string }[]
}) {
  const [active, setActive] = useState(items[0]?.id)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-80px 0px -70% 0px" }
    )
    for (const { id } of items) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [items])
  return (
    <nav
      aria-label="On this page"
      className="flex flex-col gap-3 text-sm tracking-copy"
    >
      <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
        On this page
      </p>
      <ul className="flex flex-col border-l">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="-ml-px block border-l border-transparent py-1 pl-3 text-muted-foreground hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
