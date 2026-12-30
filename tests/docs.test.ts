import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (path: string) => readFileSync(path, 'utf8')

/** Every custom property in a stylesheet, split into light and dark. */
function tokens(css: string) {
  const light = new Map<string, string>()
  const dark = new Map<string, string>()
  const open: string[] = []
  let text = ''
  for (const char of css.replace(/\/\*[\s\S]*?\*\//g, '')) {
    if (char === '{') { open.push(text); text = ''; continue }
    if (char !== ';' && char !== '}') { text += char; continue }
    const found = /^\s*(--[\w-]+)\s*:\s*([\s\S]+)/.exec(text)
    const target = open.some((s) => s.includes('.dark')) ? dark : light
    if (found && !target.has(found[1])) target.set(found[1], found[2].replace(/\s+/g, '').toLowerCase())
    text = ''
    if (char === '}') open.pop()
  }
  return { light, dark }
}

describe('what we tell people matches the library', () => {
  const theme = tokens(read('src/theme.css'))
  const generated = tokens(/`([\s\S]*?)`;/.exec(read('bin/init.js'))![1])

  it.each(['light', 'dark'] as const)('devign init writes the real %s values', (mode) => {
    expect(generated[mode].size).toBeGreaterThan(15)
    for (const [name, value] of generated[mode]) expect(`${name}: ${theme[mode].get(name)}`).toBe(`${name}: ${value}`)
  })

  it('llms.txt lists every component', () => {
    const list = read('public/llms.txt')
    const files = readdirSync('src/components').map((f) => f.replace('.tsx', ''))
    expect(files.filter((f) => !list.includes(`devign/${f}\``))).toEqual([])
  })
})
