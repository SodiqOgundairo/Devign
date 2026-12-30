// Finishes dist/ after tsup and the Tailwind CLI:
//  1. marks client modules with "use client" (bundling strips the directive),
//  2. moves the compiled utilities into the `components` layer, so an app's
//     own utilities always win, including its responsive ones,
//  3. ships theme.css, the source entry for apps that run Tailwind.
import { cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import postcss from 'postcss'

const dist = new URL('../dist/', import.meta.url)
const at = (name) => new URL(name, dist)

// Pure helpers. Server components may import and call these.
const SERVER_SAFE = new Set(['utils', 'variants'])
let marked = 0
for (const file of readdirSync(dist)) {
  if (!/\.m?js$/.test(file)) continue
  const name = file.replace(/\.m?js$/, '')
  const code = readFileSync(at(file), 'utf8')
  // Chunks need no mark of their own: the entry that imports them carries it.
  if (name.startsWith('chunk-') || SERVER_SAFE.has(name)) continue
  if (/^["']use client["']/.test(code)) continue
  writeFileSync(at(file), `"use client";\n${code}`)
  marked++
}

const root = postcss.parse(readFileSync(at('index.css'), 'utf8'))
let moved = 0
// Collected first: the loop adds a new utilities layer of its own.
const layers = []
root.walkAtRules('layer', (rule) => {
  if (rule.params === 'utilities' && rule.nodes) layers.push(rule)
})
for (const rule of layers) {
  // Devign's named hover effects have to beat the utilities on the same
  // element (a card's shadow, say), so they stay where they are.
  const effects = rule.clone({ nodes: [] })
  for (const node of [...rule.nodes]) {
    const css = node.toString()
    if (/^\.(hover-|shimmer|pulse-glow|scrollbar-none|gradient-glow|bg-gradient-(primary|accent))/.test(css)) {
      effects.append(node.clone())
      node.remove()
    }
  }
  rule.params = 'components'
  if (effects.nodes.length) rule.after(effects)
  moved++
}
if (!moved) throw new Error('postbuild: no utilities layer found in index.css')
writeFileSync(at('index.css'), root.toString())

const theme = readFileSync(new URL('../src/theme.css', import.meta.url), 'utf8')
cpSync(new URL('../node_modules/tw-animate-css/dist/tw-animate.css', import.meta.url), at('animate.css'))
writeFileSync(
  at('theme.css'),
  `/* Devign for Tailwind v4 apps. Import once, after "tailwindcss". */
@import "./animate.css";
@custom-variant dark (&:is(.dark *));
@source "./*.mjs";

${theme}`,
)
console.log(`postbuild: ${marked} client modules marked, ${moved} CSS layer(s) moved`)
