# Fitwright design review

## What changed the most

At a desktop width of 1440 px, the previous three-column gallery gave a
desktop block about 316 px of visible width after padding. That reduced a
16 px label in a 1120 px example to roughly 4.5 px. It made distinct layouts
look like small white rectangles. The two-column gallery gives the same
example about 515 px. Use the full-size demo to judge body text and controls.

Start each page with one thing a visitor can recognise. On the catalogue,
the dashboard shows what the pieces build. On the monitoring demo, the
sequence of regional readings, a timeout and an alert explains how the
service works. Each example should make a claim the next example can prove.

## Reference principles

| Reference | What to look for | Fitwright application |
| --- | --- | --- |
| [Untitled UI metrics](https://www.untitledui.com/react/components/metrics) | How the figure, change and trend share a small space | Align values across the row and reserve a predictable share of each cell for the chart. |
| [ReUI dashboards](https://reui.io/blocks/application/dashboard) | How summary, analysis and detailed records relate | Let the reader move from a metric to a plotted reading to an endpoint. Keep filters beside the data they change. |
| [Tailark](https://tailark.com/) | How an illustration carries the subject of a page | Draw the product or its output. A network check and a notification should look different. |
| [ShadcnBlocks](https://www.shadcnblocks.com/blocks) | How category browsing supports discovery | Name blocks by purpose and let visitors filter before inspecting a full example. |
| [Launch UI](https://www.launchuicomponents.com/) | How complete product views and theme choices support evaluation | Show a composed workspace up front. Check the same example across every preset. |

## Visual hierarchy and interaction

- Use primary for actions, chart-1 for plotted readings and chart-2 for
  healthy monitors. Pair status marks with a label so the monochrome preset
  communicates the same information. Use sidebar-accent for the current row.
- Use SectionHeader for marketing titles. Keep supporting copy to about
  50 characters per line. Reserve mono for labels, measurements and code.
- Keep Lucide controls at a consistent stroke weight. Hide decorative arrows
  from assistive technology and give icon-only buttons an accessible name.
- Keep the frame stable when changing views. Fade between related views in
  200 ms and show the new view immediately with reduced motion.
- Check the full path from a filtered gallery to the install command. Reload
  the detail page, check the selected preset and return to the same results.

## Review a new block

1. **Read the thumbnail.** Identify the main object before reading the title.
   Adjust the example width if the card is mostly empty or a control gets cut off.
2. **Read the page.** Follow the heading, evidence and action. Give adjacent
   sections different roles. Remove repeated labels and decorative containers.
3. **Check alignment.** Compare the first text baselines, button heights and
   card edges. In the app, start with 20–24 px panel padding, 8–12 px between
   related elements and a 20 px gap between panels. Keep marketing sections
   on the shared section spacing token.
4. **Exercise the controls.** Try a keyboard, long data, zero results and the
   smallest supported layout. Keep the active state legible without colour.
   Give charts an equivalent text view. Label what an export includes.
5. **Review the screenshots.** Compare 390, 768 and 1440 px in both modes
   after running `pnpm check`. Also inspect the width where a sidebar or
   column first appears. Check one line above and below the fold.

## Showcase layer

Four shared items give blocks the depth of a product page without breaking
the token rules. Build new variants from them before drawing something new.

- `product-frame` puts a product view in a browser, code window or phone. The
  bordered bezel and `shadow-card` lift it off the page. `tilt` leans it back on wide screens; crop
  long frames with a fixed height and a bottom mask instead of `fade` when the
  section should end on the frame.
- `backdrop` draws a faded grid, dot field or glow from `--border` and
  `chart-1`. Use one per section and place the glow behind the artwork.
- `micro-ui` holds small, typed product views: monitor list, latency chart,
  uptime strip, alert card and terminal. Status uses a dot and a word, so the
  monochrome preset still reads.
- `reveal` staggers an entrance on first paint through `@starting-style`.
  It needs no script, shows content immediately with reduced motion and is
  meant for the first screen only.

Give a decorative product view `role="img"` and an `aria-label` that states
what it shows. Interactive controls never go inside one.

Each hero variant answers a different question: product overview (hero-04),
first step in the hero (hero-05), developer workflow (hero-06), companion app
(hero-07) and dashboard at a glance (hero-08).

The feature blocks follow the same split. Feature tabs step through a flow,
the product bento shows one question per tile, framed rows explain a feature
in depth and the metrics bento backs a claim with figures. `micro-ui` covers
region bars, the on-call rota and the incident timeline for these. Keep one
tile or row per question and reuse the same fictional data across a page.

## Template details to preserve

- The studio pairs a warm courtyard rendering with a monochrome drawing.
  Keep the caption and switch in place when the illustration changes.
- The monitoring report shows the gap between the slowest and fastest
  region. The visible measurements and their unit should explain the bars.
- The plan finder keeps a line for the annual saving so the main action
  stays still when billing changes. Set each tier’s `annualNote` alongside
  its price when customising the plans.
- The dashboard and monitor table detail pages have a table state selector.
  Check loading, empty, error and populated views. A failed search should
  keep search available. A failed request should offer the supplied recovery
  action and hide the default export link.
- Compare navigation, headers and other short blocks in shorter frames.
  Keep adjacent cards aligned at both catalogue widths.

## Palette and elevation

The default preset uses crisp zinc neutrals: a white page and white cards
in light mode, a near-black page with slightly lifted cards in dark mode, and
hairline borders. Ink stays the action colour; indigo (`chart-1`, `ring`)
marks data and focus. Corners use a 10 px base radius.

Elevation has two steps. `shadow-card` sits under resting surfaces (cards,
frames, panels, outlined buttons) and is barely visible; it makes the border
read as an edge rather than a line. `shadow-float` is reserved for layers above
the page: popovers, menus and dialogs.
