import Link from "next/link"

import { Header } from "@/components/site/header"
import { Snippet } from "@/components/site/copy"
import { Setup } from "@/components/site/setup"
import { template } from "@/lib/catalog"

export const metadata = { title: "Get started · Fitwright" }
export default function Docs() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-gutter py-12 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-10">
        <nav
          aria-label="On this page"
          className="mb-10 flex flex-wrap gap-4 text-sm text-muted-foreground lg:sticky lg:top-12 lg:flex-col lg:self-start"
        >
          <a href="#setup">Getting started</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#settings">Settings</a>
          <a href="#auth">Account forms</a>
          <a href="#order">Page order</a>
          <a href="#pairing">Pairing blocks</a>
          <a href="#styling">Styling</a>
          <a href="#agents">AI tools</a>
        </nav>
        <article className="max-w-3xl min-w-0 space-y-5 leading-relaxed tracking-copy [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-heading [&_p]:text-muted-foreground">
          <h1
            id="setup"
            className="font-heading text-4xl font-semibold tracking-heading sm:text-5xl"
          >
            Get started
          </h1>
          <p>
            Fitwright adds editable React components to your project with the
            shadcn CLI. Start in a React 19 project with Tailwind CSS v4 and
            shadcn configured for Base UI. There’s no Fitwright runtime package.
          </p>
          <h2>1. Register Fitwright</h2>
          <p>
            Merge this entry into the registries object in{" "}
            <code>components.json</code>. Keep your existing aliases and
            registry entries. For local development, leave the Fitwright server
            running during installation.
          </p>
          <Setup />
          <h2>2. Choose a preset</h2>
          <p>
            Install one preset for the colour, type and spacing utilities.
            Review changes to your global CSS and font imports. Skip this step
            if you already have a Fitwright preset.
          </p>
          <Snippet
            value="pnpm dlx shadcn add @fitwright/preset-default"
            label="Copy preset command"
          />
          <h2>3. Add your first page</h2>
          <p>
            The <Link href={template.path}>SaaS landing page</Link> includes all
            ten Relayline blocks. For a studio, try the{" "}
            <Link href="/blocks/service-landing">service landing page</Link> and
            replace the sample email and metrics. For usage-based plans, try the{" "}
            <Link href="/blocks/pricing-page">pricing page</Link>. To install
            just one section, use the command on its{" "}
            <Link href="/">block page</Link> instead.
          </p>
          <Snippet value={template.command} label="Copy template command" />
          <p>
            Use the template in a page of your app. This example assumes the
            standard shadcn component alias.
          </p>
          <Snippet value={template.usage} label="Copy example" />
          <p>
            Replace the fictional customer names, logos, testimonials and
            pricing before publishing. Connect the navigation and closing action
            to your own signup flow.
          </p>
          <h2 id="dashboard">Dashboard</h2>
          <p>
            The <Link href="/blocks/dashboard">monitoring dashboard</Link>{" "}
            combines a sidebar, page header, metrics, chart and table. Replace
            the sample data through <code>metrics</code>, <code>chart</code> and{" "}
            <code>monitors</code>. The report exports all monitors as JSON.
          </p>
          <Snippet
            value="pnpm dlx shadcn add @fitwright/dashboard"
            label="Copy dashboard command"
          />
          <h2 id="settings">Workspace settings</h2>
          <p>
            The <Link href="/blocks/settings">settings page</Link> combines
            section navigation with a{" "}
            <Link href="/blocks/settings-form-01">notification form</Link> and
            an{" "}
            <Link href="/blocks/empty-state-01">illustrated empty state</Link>.
            Preview changes reset on reload.
          </p>
          <Snippet
            value="pnpm dlx shadcn add @fitwright/settings"
            label="Copy settings command"
          />
          <p>
            Pass saved preferences through <code>form.initialValues</code>.
            Supply <code>form.onSave</code> in a client component to persist
            edits. If the save fails, throw an error to keep the draft available
            for retry.
          </p>
          <h2 id="auth">Account forms</h2>
          <p>
            Use <Link href="/blocks/sign-in-01">Sign in</Link> at{" "}
            <code>/signin</code> and{" "}
            <Link href="/blocks/sign-up-01">Sign up</Link> at{" "}
            <code>/signup</code>. The forms run in preview mode until you
            provide an <code>action</code>.
          </p>
          <Snippet
            value="pnpm dlx shadcn add @fitwright/sign-in-01 @fitwright/sign-up-01"
            label="Copy account forms command"
          />
          <p>
            Pass a POST endpoint or React form action to receive{" "}
            <code>email</code> and <code>password</code>. Your app handles
            validation, accounts and sessions. Match <code>passwordRule</code>{" "}
            to your registration policy and set <code>recovery</code> if you
            offer password resets.
          </p>
          <h2 id="order">Page order</h2>
          <p>
            Put the navbar before your main content and the footer after it. Use
            a single hero for the page heading. Follow it with customer marks,
            features and evidence. Close with pricing, common questions and one
            clear next step.
          </p>
          <h2 id="pairing">Pairing blocks</h2>
          <p>
            Use the <Link href="/blocks/feature-grid-01">feature grid</Link> for
            a short overview and the{" "}
            <Link href="/blocks/feature-split-01">split section</Link> for a
            closer look at one feature. Link the hero to the section that
            answers its promise. When you remove a section, update any links
            pointing to its ID.
          </p>
          <h2 id="styling">Styling</h2>
          <p>
            Compare Default, Geist Duo and System on the{" "}
            <Link href="/specimen">theme specimen</Link>. The preview selector
            changes only the example. To switch an installed preset, review your
            local changes before using overwrite.
          </p>
          <Snippet
            value="pnpm dlx shadcn add @fitwright/preset-geist --overwrite"
            label="Copy switch command"
          />
          <p>
            For native fonts, use <code>@fitwright/preset-system</code>. Tune
            semantic variables in your CSS, then change content through typed
            props. Edit the installed source when you need a different layout.
          </p>
          <h2 id="agents">AI tools</h2>
          <p>
            Use Copy prompt on any block page for a task with the registry URL,
            install command and import path. Agents can also read{" "}
            <a href="/llms.txt">llms.txt</a>, the{" "}
            <a href="/catalog.json">catalogue</a> and the{" "}
            <a href="/r/registry.json">shadcn registry</a>.
          </p>
        </article>
      </main>
    </>
  )
}
