import type { ComponentProps } from "react"
import { Bell, SlidersHorizontal, Users } from "lucide-react"
import { Sidebar01 } from "@/registry/blocks/sidebar-01/sidebar-01"
import { PageHeader01 } from "@/registry/blocks/page-header-01/page-header-01"
import { SettingsForm01 } from "@/registry/blocks/settings-form-01/settings-form-01"

export type SettingsProps = {
  sidebar?: Omit<ComponentProps<typeof Sidebar01>, "children">
  header?: ComponentProps<typeof PageHeader01>
  form?: ComponentProps<typeof SettingsForm01>
}
export function Settings({ sidebar, header, form }: SettingsProps) {
  return (
    <Sidebar01
      label="Settings"
      links={[
        { label: "General", href: "#workspace", icon: <SlidersHorizontal /> },
        { label: "Notifications", href: "#notifications", icon: <Bell /> },
        { label: "Recipients", href: "#recipients", icon: <Users /> },
      ]}
      {...sidebar}
    >
      <div className="mx-auto max-w-4xl">
        <PageHeader01
          id="settings"
          title="Workspace settings"
          description="Choose who hears about incidents and which updates they receive."
          {...header}
        />
        <SettingsForm01 {...form} />
      </div>
    </Sidebar01>
  )
}
