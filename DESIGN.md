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

## Next improvements

- Give the service template its own visual identity through project-specific
  imagery and captions. Keep the same tokens and controls across the library.
- Make short blocks easier to compare. A navigation bar or page header can
  use a shorter preview frame than a sign-up form.
- Show empty, loading and error states alongside populated app examples.
  Use the same row height, panel edges and heading positions so a change of
  state keeps the reader oriented.
