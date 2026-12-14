"use client"

import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

export type Project = {
  title: string
  image: string
  alt: string
  drawing: ReactNode
  views: readonly [string, string]
}

export function ProjectStudy({ project }: { project: Project }) {
  const [drawing, setDrawing] = useState(false)
  return (
    <figure>
      <div className="grid aspect-[3/2] grid-cols-1 grid-rows-1 place-items-center overflow-hidden rounded-lg bg-muted/40">
        <div
          aria-hidden={!drawing}
          inert={!drawing}
          className="col-start-1 row-start-1 size-full aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-200"
        >
          {project.drawing}
        </div>
        <picture
          aria-hidden={drawing}
          className="col-start-1 row-start-1 size-full aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-200"
        >
          <img
            className="size-full object-cover"
            width={1200}
            height={800}
            alt={project.alt}
            src={project.image}
          />
        </picture>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-medium tracking-copy">
          {project.title}
        </span>
        <div
          className="flex gap-1 rounded-lg bg-muted p-1"
          role="group"
          aria-label={project.title}
        >
          {project.views.map((view, i) => (
            <Button
              key={view}
              type="button"
              variant="ghost"
              aria-pressed={Number(drawing) === i}
              onClick={() => setDrawing(i === 1)}
              className="h-8 rounded-md px-3 text-xs text-muted-foreground aria-pressed:border-border aria-pressed:bg-card aria-pressed:text-foreground motion-reduce:transition-none"
            >
              {view}
            </Button>
          ))}
        </div>
      </figcaption>
    </figure>
  )
}
