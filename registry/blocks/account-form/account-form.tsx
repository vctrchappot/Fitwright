"use client"

import { useId, useState, type ReactNode } from "react"
import { useFormStatus } from "react-dom"
import { Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Link = { label: string; href: string }
export type AccountFormProps = {
  action?: string | ((data: FormData) => void | Promise<void>)
  error?: string
  brand?: ReactNode
  title?: string
  description?: string
  emailLabel?: string
  passwordLabel?: string
  showLabel?: string
  hideLabel?: string
  submitLabel?: string
  pendingLabel?: string
  prompt?: string
  alternate?: Link
  demoNotice?: string
  demoResult?: string
}

function Submit({ label, busy }: { label: string; busy: string }) {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="h-11 w-full hover:bg-primary hover:brightness-95 motion-safe:transition-[background-color,filter] motion-reduce:transition-none"
    >
      {pending ? busy : label}
    </Button>
  )
}

export function AccountForm({
  register = false,
  action,
  error,
  brand = (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="size-7 fill-primary"
      >
        <path d="M0 22 10 5h6L6 22zm8 5L21 5h6L14 27zm9 0 9-15 6 10h-6l-3 5z" />
      </svg>
      Relayline
    </>
  ),
  title = register ? "Create your account" : "Welcome back",
  description = register
    ? "Start monitoring your first five URLs for free."
    : "Sign in to manage your monitors and alerts.",
  emailLabel = "Email address",
  passwordLabel = "Password",
  showLabel = "Show password",
  hideLabel = "Hide password",
  submitLabel = register ? "Create account" : "Sign in",
  pendingLabel = register ? "Creating account…" : "Signing in…",
  prompt = register ? "Already have an account?" : "New to Relayline?",
  alternate = register
    ? { label: "Sign in", href: "/signin" }
    : { label: "Create an account", href: "/signup" },
  demoNotice = "Preview only. Use sample details.",
  demoResult = "Preview complete. No details were sent.",
  recovery,
  passwordHint,
  minLength,
}: AccountFormProps & {
  register?: boolean
  recovery?: Link
  passwordHint?: string
  minLength?: number
}) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const demo = !action
  const linkStyle =
    "font-medium text-primary underline-offset-4 hover:underline"
  return (
    <div className="mx-auto w-full max-w-sm">
      {brand && (
        <div className="mb-8 flex items-center gap-2 font-heading text-xl font-semibold tracking-heading">
          {brand}
        </div>
      )}
      <h1
        id={id}
        className="font-heading text-3xl font-semibold tracking-heading text-balance sm:text-4xl"
      >
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-sm leading-6 tracking-copy text-pretty text-muted-foreground">
          {description}
        </p>
      )}
      <form
        aria-labelledby={id}
        className="mt-7 grid gap-5"
        method={typeof action === "string" && action ? "post" : undefined}
        action={
          action ||
          (() => {
            setVisible(false)
            setSubmitted(true)
          })
        }
        onInput={demo ? () => setSubmitted(false) : undefined}
      >
        <div className="grid gap-2">
          <label
            htmlFor={id + "-email"}
            className="text-sm font-medium tracking-copy"
          >
            {emailLabel}
          </label>
          <Input
            id={id + "-email"}
            type="email"
            name={demo ? undefined : "email"}
            autoComplete={demo ? "off" : "username"}
            required
            className="h-11 px-3 motion-reduce:transition-none"
          />
        </div>
        <div className="grid gap-2">
          <div className="flex flex-wrap justify-between gap-2 text-sm tracking-copy">
            <label htmlFor={id + "-password"} className="font-medium">
              {passwordLabel}
            </label>
            {recovery && (
              <a className={linkStyle} href={recovery.href}>
                {recovery.label}
              </a>
            )}
          </div>
          <div className="relative">
            <Input
              id={id + "-password"}
              type={visible ? "text" : "password"}
              name={demo ? undefined : "password"}
              required
              minLength={minLength}
              autoComplete={
                demo ? "off" : register ? "new-password" : "current-password"
              }
              aria-describedby={passwordHint ? id + "-hint" : undefined}
              className="h-11 pr-12 pl-3 motion-reduce:transition-none"
            />
            <Button
              type="button"
              variant="ghost"
              aria-label={visible ? hideLabel : showLabel}
              aria-controls={id + "-password"}
              onClick={() => setVisible(!visible)}
              className="absolute top-1/2 right-1 size-9 -translate-y-1/2 text-muted-foreground motion-reduce:transition-none"
            >
              {visible ? <EyeOff /> : <Eye />}
            </Button>
          </div>
          {passwordHint && (
            <p
              id={id + "-hint"}
              className="text-sm tracking-copy text-muted-foreground"
            >
              {passwordHint}
            </p>
          )}
        </div>
        {error && (
          <p role="alert" className="text-sm font-medium tracking-copy">
            {error}
          </p>
        )}
        <Submit label={submitLabel} busy={pendingLabel} />
      </form>
      <p className="mt-5 text-center text-sm leading-6 tracking-copy text-muted-foreground">
        {prompt}{" "}
        <a className={linkStyle} href={alternate.href}>
          {alternate.label}
        </a>
      </p>
      {demo && (
        <p
          role="status"
          className="mt-5 border-t pt-4 text-center text-xs leading-5 tracking-copy text-muted-foreground"
        >
          {submitted ? demoResult : demoNotice}
        </p>
      )}
    </div>
  )
}
