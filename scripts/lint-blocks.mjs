import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"

// Inspect literals wherever they are declared (including variant maps and cn).
// Ignore comments and JSX prose. Dynamic classes still need human review.
const rawColor =
  /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)\(/i
const palette =
  /(?:^|-)(?:black|white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|mauve|olive|mist|taupe)-\d+)(?:\/|$)/
const radius =
  /^rounded(?:-(?:[trblse]|[tb][rl]|[se][se]))?-(?:sm|md|lg|xl|2xl)$/
const paint = /^(?:color|backgroundColor|borderColor|fill|stroke|stopColor)$/

function checkLiteral(value) {
  if (rawColor.test(value)) return "Use a semantic colour token"
  for (const word of value.split(/\s+/)) {
    const utility = word.replace(/^.*:(?![^[]*\])/, "").replace(/^!|!$/g, "")
    if (
      palette.test(utility) &&
      utility.includes("-") &&
      utility !== "font-black"
    )
      return `Raw palette colour: ${word}`
    if (
      /^(?:bg|text|fill|stroke|ring|border|outline|from|via|to)-\[(?:color:)?[a-z]+\]/i.test(
        utility
      )
    )
      return `Use a semantic colour token: ${word}`
    if (/^rounded(?:-|$)/.test(utility) && !radius.test(utility))
      return `Use a radius token: ${word}`
    if (
      /^(?:(?:inset-|drop-|text-)?shadow)(?:-|$)/.test(utility) &&
      utility !== "shadow-float" &&
      utility !== "shadow-card" &&
      utility !== "shadow-none"
    )
      return `Only shadow-card, shadow-float (or shadow-none) are available: ${word}`
    if (/^\[(?:border-radius|box-shadow|text-shadow):/.test(utility))
      return `Use a shape token: ${word}`
  }
}

const root = "registry/blocks"
for (const path of readdirSync(root, { recursive: true })) {
  if (!/\.[jt]sx?$/.test(path)) continue
  const file = join(root, path)
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest
  )
  function visit(node) {
    let error
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      error = checkLiteral(node.text)
    }
    if (ts.isPropertyAssignment(node) || ts.isJsxAttribute(node)) {
      const name = node.name.getText(source).replace(/['"]/g, "")
      if (/^(?:border.*Radius|boxShadow|textShadow)$/.test(name))
        error = `Use tokens for ${name}`
      const value = node.initializer
      if (
        paint.test(name) &&
        value &&
        ts.isStringLiteralLike(value) &&
        !/^(?:none|inherit|currentColor|transparent|var\(--[\w-]+\)|url\(#.*\))$/.test(
          value.text
        )
      )
        error = `Use a semantic colour for ${name}`
    }
    if (error) {
      const { line, character } = source.getLineAndCharacterOfPosition(
        node.getStart(source)
      )
      console.error(`${file}:${line + 1}:${character + 1} ${error}`)
      process.exitCode = 1
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}
