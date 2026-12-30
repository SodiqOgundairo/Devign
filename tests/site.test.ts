import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PAGES, findPage } from '../site/components'
import { REGISTRY } from '../site/builder/registry'
import { START, add, create, find, move, remove, toCode } from '../site/builder/tree'
import { toCss } from '../site/theme'

const names = (dir: string) => readdirSync(dir).map((f) => f.replace('.tsx', ''))

describe('docs site', () => {
  it('has a page for every component', () => {
    const covered = PAGES.flatMap((p) => p.files)
    expect(names('src/components').filter((f) => !covered.includes(f))).toEqual([])
  })

  it('has a file for every example, and shows every file', () => {
    const listed = PAGES.flatMap((p) => p.examples.map((e) => `${p.slug}/${e.id}`))
    expect(listed.filter((e) => !existsSync(`site/examples/${e}.tsx`))).toEqual([])
    const files = readdirSync('site/examples').flatMap((d) => names(`site/examples/${d}`).map((f) => `${d}/${f}`))
    expect(files.filter((f) => !listed.includes(f))).toEqual([])
  })

  it('points only to pages that exist', () => {
    expect(PAGES.flatMap((p) => p.instead ?? []).filter((i) => !findPage(i.use))).toEqual([])
    expect(new Set(PAGES.map((p) => p.slug)).size).toBe(PAGES.length)
  })
})

describe('theme panel', () => {
  it('writes only what changed, with readable text on it', () => {
    expect(toCss({})).toBe('')
    expect(toCss({ '--brand-500': '#5000ab' })).toBe('')
    expect(toCss({ '--brand-500': '#ffd400' })).toBe(':root {\n  --brand-500: #ffd400;\n  --color-primary-foreground: #121212;\n}')
  })
})

describe('builder', () => {
  let n = 0
  const id = () => `n${++n}`

  it('knows only components Devign has', () => {
    const source = readdirSync('src/components').map((f) => readFileSync(`src/components/${f}`, 'utf8')).join('\n')
    expect(Object.keys(REGISTRY).filter((t) => !new RegExp(`const ${t}\\b`).test(source))).toEqual([])
  })

  it('adds inside a card, beside a button, and after a card title', () => {
    const text = () => create('Text', id)
    const inCard = text()
    expect(find(add(START, inCard, 's1'), 's5')!.children.at(-1)).toBe(inCard)
    const beside = text()
    expect(find(add(START, beside, 's9'), 's6')!.children.map((c) => c.id)).toEqual(['s7', 's9', beside.id])
    const inField = text()
    expect(find(add(START, inField, 's8'), 's6')!.children.map((c) => c.id)).toEqual(['s7', inField.id, 's9'])
  })

  it('moves and removes', () => {
    expect(find(move(START, 's9', -1), 's6')!.children.map((c) => c.id)).toEqual(['s9', 's7'])
    expect(move(START, 's1', -1)).toEqual(START)
    expect(find(remove(START, 's6'), 's9')).toBeUndefined()
  })

  it('escapes what people type', () => {
    const node = { ...create('Text', id), text: 'a {b} <c>' }
    const field = { ...create('FormField', id), props: { label: 'Say "hi"', required: true, hint: '' } }
    const code = toCode([node, field])
    expect(code).toContain('<Text>{"a {b} <c>"}</Text>')
    expect(code).toContain('<FormField label={"Say \\"hi\\""} required>')
    expect(code).toContain('import { FormField, Input, Text } from "devign";')
  })
})
