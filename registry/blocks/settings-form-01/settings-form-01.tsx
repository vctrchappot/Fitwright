"use client"

import { useId, useRef, useState, type ComponentProps } from "react"
import { Bell, Mail, Plus, Trash2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { EmptyState01 } from "@/registry/blocks/empty-state-01/empty-state-01"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type SettingsValues = {
  workspace: string
  email: string
  incidents: boolean
  recoveries: boolean
  weekly: boolean
  recipients: string[]
}
const defaults: SettingsValues = {
  workspace: "Production",
  email: "maya@example.com",
  incidents: true,
  recoveries: true,
  weekly: false,
  recipients: [],
}
const labels = {
  general: "Workspace details",
  workspace: "Workspace name",
  email: "Primary email",
  notifications: "Email notifications",
  recipients: "Additional recipients",
  incidents: "Incident alerts",
  incidentsHint: "When a second region confirms an outage.",
  recoveries: "Recovery notices",
  recoveriesHint: "When an affected monitor comes back online.",
  weekly: "Weekly summary",
  weeklyHint: "Uptime and response times every Monday.",
  add: "Add recipient",
  remove: "Remove recipient",
  recipient: "Recipient email",
  duplicate: "Enter a different address for each recipient.",
  invalid: "Enter a workspace name.",
  cancel: "Discard",
  save: "Save changes",
  saving: "Saving…",
  saved: "Changes saved.",
  error: "Couldn’t save changes. Please try again.",
  demo: "Preview only. Changes reset on reload.",
  previewSaved: "Changes applied to this preview.",
  dirty: "Unsaved changes",
}
export type SettingsForm01Props = {
  initialValues?: SettingsValues
  onSave?: (values: SettingsValues) => void | Promise<void>
  copy?: Partial<typeof labels>
  empty?: Pick<
    ComponentProps<typeof EmptyState01>,
    "title" | "description" | "illustration"
  >
}

export function SettingsForm01({
  initialValues = defaults,
  onSave,
  copy,
  empty,
}: SettingsForm01Props) {
  const text = { ...labels, ...copy }
  const id = useId()
  const focusNewRecipient = useRef(false)
  const [saved, setSaved] = useState(initialValues)
  const [draft, setDraft] = useState(initialValues)
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle"
  )
  const pending = status === "saving"
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft)
  const addresses = [draft.email, ...draft.recipients].map((value) =>
    value.trim().toLowerCase()
  )
  const duplicate = addresses.findIndex(
    (email, index) => !!email && addresses.indexOf(email) !== index
  )
  const invalid = !draft.workspace.trim()
  function change(update: Partial<SettingsValues>) {
    setStatus("idle")
    setDraft((current) => ({ ...current, ...update }))
  }
  async function save() {
    if (!dirty || pending || duplicate !== -1 || invalid) return
    const values = {
      ...draft,
      workspace: draft.workspace.trim(),
      email: draft.email.trim(),
      recipients: draft.recipients.map((email) => email.trim()),
    }
    setStatus("saving")
    try {
      await onSave?.(values)
      setSaved(values)
      setDraft(values)
      setStatus("saved")
    } catch {
      setStatus("error")
    }
  }
  const add = (
    <Button
      type="button"
      variant="outline"
      className="h-9 gap-2 px-3 motion-reduce:transition-none"
      onClick={() => {
        focusNewRecipient.current = true
        change({ recipients: [...draft.recipients, ""] })
      }}
    >
      <Plus />
      {text.add}
    </Button>
  )
  const heading =
    "flex items-center gap-2.5 font-heading text-base font-semibold tracking-heading [&_svg]:size-4 [&_svg]:text-muted-foreground"
  return (
    <SectionShell spacing="none" className="pb-8">
      <form
        className="col-span-full min-w-0"
        onSubmit={(event) => {
          event.preventDefault()
          void save()
        }}
      >
        <fieldset disabled={pending} className="grid min-w-0 gap-5">
          <section
            id="workspace"
            className="rounded-xl border bg-card p-5 text-card-foreground shadow-card sm:p-6"
          >
            <h2 className={heading}>
              <Mail aria-hidden="true" />
              {text.general}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="grid content-start gap-2">
                <label
                  htmlFor={id + "-workspace"}
                  className="text-sm font-medium tracking-copy"
                >
                  {text.workspace}
                </label>
                <Input
                  id={id + "-workspace"}
                  required
                  value={draft.workspace}
                  onChange={(e) => change({ workspace: e.target.value })}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? id + "-invalid" : undefined}
                  className="h-10 motion-reduce:transition-none"
                />
                {invalid && (
                  <p
                    id={id + "-invalid"}
                    role="alert"
                    className="text-sm tracking-copy"
                  >
                    {text.invalid}
                  </p>
                )}
              </div>
              <div className="grid content-start gap-2">
                <label
                  htmlFor={id + "-email"}
                  className="text-sm font-medium tracking-copy"
                >
                  {text.email}
                </label>
                <Input
                  id={id + "-email"}
                  type="email"
                  autoComplete="off"
                  required
                  value={draft.email}
                  onChange={(e) => change({ email: e.target.value })}
                  className="h-10 motion-reduce:transition-none"
                />
              </div>
            </div>
          </section>
          <section
            id="notifications"
            className="rounded-xl border bg-card px-5 pt-5 pb-1 text-card-foreground shadow-card sm:px-6 sm:pt-6 sm:pb-2"
          >
            <h2 className={heading}>
              <Bell aria-hidden="true" />
              {text.notifications}
            </h2>
            <div className="mt-1 divide-y">
              {(["incidents", "recoveries", "weekly"] as const).map((key) => (
                <div
                  className="flex items-center justify-between gap-6 py-4"
                  key={key}
                >
                  <div className="grid gap-1">
                    <label
                      className="text-sm font-medium tracking-copy"
                      htmlFor={id + key}
                    >
                      {text[key]}
                    </label>
                    <p
                      id={id + key + "-hint"}
                      className="text-sm leading-5 tracking-copy text-muted-foreground"
                    >
                      {text[`${key}Hint`]}
                    </p>
                  </div>
                  <Switch
                    id={id + key}
                    aria-label={text[key]}
                    aria-describedby={id + key + "-hint"}
                    checked={draft[key]}
                    onCheckedChange={(value) => change({ [key]: value })}
                    disabled={pending}
                    className="mr-1 motion-reduce:transition-none motion-reduce:**:transition-none"
                  />
                </div>
              ))}
            </div>
          </section>
          <section
            id="recipients"
            className="rounded-xl border bg-card p-5 text-card-foreground shadow-card sm:p-6"
          >
            <h2 className={heading}>
              <Users aria-hidden="true" />
              {text.recipients}
            </h2>
            {!draft.recipients.length ? (
              <EmptyState01 inset {...empty} action={add} />
            ) : (
              <div className="mt-5 grid justify-items-start gap-3">
                {draft.recipients.map((address, i) => (
                  <div key={i} className="flex w-full items-center gap-2">
                    <Input
                      ref={(node) => {
                        if (
                          node &&
                          focusNewRecipient.current &&
                          i === draft.recipients.length - 1
                        ) {
                          focusNewRecipient.current = false
                          node.focus()
                        }
                      }}
                      aria-label={text.recipient + " " + (i + 1)}
                      type="email"
                      required
                      autoComplete="off"
                      value={address}
                      onChange={(e) =>
                        change({
                          recipients: draft.recipients.map((item, index) =>
                            index === i ? e.target.value : item
                          ),
                        })
                      }
                      aria-invalid={duplicate === i + 1}
                      aria-describedby={
                        duplicate === i + 1 ? id + "-duplicate" : undefined
                      }
                      className="h-10 motion-reduce:transition-none"
                    />
                    <Button
                      type="button"
                      aria-label={text.remove + " " + (i + 1)}
                      variant="ghost"
                      size="icon"
                      className="size-10 text-muted-foreground motion-reduce:transition-none"
                      onClick={() =>
                        change({
                          recipients: draft.recipients.filter(
                            (_, index) => index !== i
                          ),
                        })
                      }
                    >
                      <Trash2 />
                    </Button>
                  </div>
                ))}
                {duplicate !== -1 && (
                  <p
                    role="alert"
                    id={id + "-duplicate"}
                    className="text-sm tracking-copy"
                  >
                    {text.duplicate}
                  </p>
                )}
                {add}
              </div>
            )}
          </section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              role={status === "error" ? "alert" : "status"}
              className="text-sm tracking-copy text-muted-foreground"
            >
              {status === "error"
                ? text.error
                : status === "saved"
                  ? onSave
                    ? text.saved
                    : text.previewSaved
                  : dirty
                    ? text.dirty
                    : onSave
                      ? null
                      : text.demo}
            </p>
            <div className="ml-auto flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!dirty || pending}
                onClick={() => {
                  setDraft(saved)
                  setStatus("idle")
                }}
                className="h-10 px-4 motion-reduce:transition-none"
              >
                {text.cancel}
              </Button>
              <Button
                type="submit"
                disabled={!dirty || pending || invalid || duplicate !== -1}
                className="h-10 px-4 hover:bg-primary hover:brightness-95 motion-safe:transition-[background-color,filter] motion-reduce:transition-none"
              >
                {pending ? text.saving : text.save}
              </Button>
            </div>
          </div>
        </fieldset>
      </form>
    </SectionShell>
  )
}
