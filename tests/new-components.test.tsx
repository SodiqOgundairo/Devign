import * as React from 'react'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import * as D from '../src/index'

const d = (y: number, m: number, day: number) => new Date(y, m - 1, day)
const check = async (node: Element) => {
  // Colour needs a real browser; the fixtures cover it.
  const r = await axe.run(node, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })
  return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' ')}`)
}

it('has no axe violations across the new components', async () => {
  const { container } = render(
    <main>
      <D.SegmentedControl aria-label="Period" defaultValue="w" options={[{ value: 'w', label: 'Week' }, { value: 'm', label: 'Month' }]} />
      <D.RadioGroup aria-label="Delivery" defaultValue="a"><D.RadioCard value="a" title="Post" description="2 days" aside="£4" /><D.RadioCard value="b" title="Collect" /></D.RadioGroup>
      <D.CheckboxField label="Agree" description="Read it first" error="Needed" />
      <D.SwitchField label="Summary" description="Mondays" />
      <D.CheckboxGroup aria-label="Days" selectAllLabel="All" options={[{ value: 'm', label: 'Mon' }]} />
      <D.CopyableValue label="account number" value="123" />
      <D.DetailList><D.DetailItem label="Status">Active</D.DetailItem><D.DetailItem label="Left" /></D.DetailList>
      <D.Stepper current={1} steps={[{ title: 'A' }, { title: 'B' }, { title: 'C' }]} onStepClick={() => {}} />
      <D.FormField label="Search"><D.SearchInput defaultValue="x" /></D.FormField>
      <D.FormField label="Password"><D.PasswordInput autoComplete="new-password" /></D.FormField>
      <D.FormField label="Amount"><D.CurrencyInput currency="GBP" defaultValue={5} /></D.FormField>
      <D.FormField label="Code" hint="From the text"><D.InputOTP /></D.FormField>
      <D.FormField label="Topics"><D.TagsInput defaultValue={['One']} /></D.FormField>
      <D.FormField label="Files"><D.FileDropzone hint="PDF" defaultValue={[new File(['a'], 'a.pdf')]} /></D.FormField>
      <D.FormField label="Dates"><D.DateRangePicker value={{ start: d(2026, 1, 2), end: d(2026, 1, 5) }} /></D.FormField>
      <D.InfoTip>Help</D.InfoTip>
    </main>,
  )
  expect(await check(container)).toEqual([])
})

describe('SegmentedControl', () => {
  it('is a radio group that moves by arrow key', async () => {
    const on = vi.fn()
    render(<D.SegmentedControl aria-label="P" defaultValue="a" onValueChange={on} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />)
    await userEvent.tab()
    // Radix picks on focus while an arrow key is held.
    await userEvent.keyboard('{ArrowRight>}')
    await waitFor(() => expect(on).toHaveBeenCalledWith('b'))
    expect(screen.getByRole('radio', { name: 'B' })).toBeChecked()
  })
  it('can start with nothing chosen', () => {
    render(<D.SegmentedControl aria-label="P" options={[{ value: 'a', label: 'A' }]} />)
    expect(screen.getByRole('radio')).not.toBeChecked()
  })
})

describe('ConfirmDialog', () => {
  const setup = (props: Partial<D.ConfirmDialogProps> = {}) => {
    const onConfirm = vi.fn()
    render(<D.ConfirmDialog trigger={<button>Open</button>} title="Delete it?" description="For good." confirmLabel="Delete" destructive onConfirm={onConfirm} {...props} />)
    return onConfirm
  }
  it('starts on Cancel and closes after confirming', async () => {
    const onConfirm = setup()
    await userEvent.click(screen.getByText('Open'))
    const dialog = screen.getByRole('alertdialog', { name: 'Delete it?' })
    expect(await check(dialog)).toEqual([])
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onConfirm).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
  })
  it('locks while pending and stays open on failure', async () => {
    let fail!: (e: Error) => void
    setup({ onConfirm: () => new Promise((_, r) => { fail = r }), errorMessage: 'Not deleted.' })
    await userEvent.click(screen.getByText('Open'))
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    await userEvent.keyboard('{Escape}')
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
    fail(new Error('x'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Not deleted.')
    expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled()
  })
  it('waits for the required text', async () => {
    setup({ requireText: 'acme' })
    await userEvent.click(screen.getByText('Open'))
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled()
    await userEvent.type(screen.getByRole('textbox', { name: /type acme/i }), 'acme')
    expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled()
  })
})

describe('CheckboxGroup', () => {
  it('keeps option order, and select all skips disabled ones', async () => {
    const on = vi.fn()
    render(<D.CheckboxGroup aria-label="Days" selectAllLabel="All" defaultValue={['c']} onValueChange={on} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B', disabled: true }, { value: 'c', label: 'C' }]} />)
    expect(screen.getByRole('checkbox', { name: 'All' })).toBePartiallyChecked()
    await userEvent.click(screen.getByText('A'))
    expect(on).toHaveBeenLastCalledWith(['a', 'c'])
    await userEvent.click(screen.getByText('All'))
    expect(on).toHaveBeenLastCalledWith([])
  })
})

describe('fields', () => {
  it('SearchInput clears by button and Escape, and keeps focus', async () => {
    const on = vi.fn()
    render(<D.SearchInput aria-label="S" defaultValue="ab" onValueChange={on} />)
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(on).toHaveBeenLastCalledWith('')
    expect(screen.getByRole('searchbox')).toHaveFocus()
    await userEvent.keyboard('q{Escape}')
    expect(screen.getByRole('searchbox')).toHaveValue('')
  })
  it('PasswordInput shows and hides', async () => {
    render(<D.PasswordInput aria-label="P" />)
    expect(screen.getByLabelText('P')).toHaveAttribute('type', 'password')
    await userEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(screen.getByLabelText('P')).toHaveAttribute('type', 'text')
  })
  it('CurrencyInput reads messy text and tidies it on leaving', async () => {
    const on = vi.fn()
    render(<D.CurrencyInput aria-label="A" currency="GBP" locale="en-GB" onValueChange={on} name="amt" />)
    const box = screen.getByLabelText('A')
    await userEvent.type(box, '£1,250.5')
    expect(on).toHaveBeenLastCalledWith(1250.5)
    await userEvent.tab()
    expect(box).toHaveValue('1,250.50')
    await userEvent.clear(box)
    expect(on).toHaveBeenLastCalledWith(null)
  })
  it('CurrencyInput follows the locale', async () => {
    const on = vi.fn()
    render(<D.CurrencyInput aria-label="A" currency="EUR" locale="de-DE" onValueChange={on} />)
    await userEvent.type(screen.getByLabelText('A'), '1.250,75')
    expect(on).toHaveBeenLastCalledWith(1250.75)
  })
  it('InputOTP takes a pasted code with a space and completes once', async () => {
    const done = vi.fn()
    render(<D.InputOTP aria-label="C" onComplete={done} />)
    await userEvent.click(screen.getByLabelText('C'))
    await userEvent.paste('123 456')
    expect(screen.getByLabelText('C')).toHaveValue('123456')
    expect(done).toHaveBeenCalledExactlyOnceWith('123456')
  })
  it('TagsInput adds, splits a paste, skips repeats and removes', async () => {
    const on = vi.fn()
    render(<D.TagsInput aria-label="T" onValueChange={on} maxTags={3} />)
    await userEvent.type(screen.getByLabelText('T'), 'One{Enter}')
    await userEvent.paste('one, Two, Three, Four')
    expect(on).toHaveBeenLastCalledWith(['One', 'Two', 'Three'])
    expect(screen.getByLabelText('T')).toHaveValue('Four')
    await userEvent.clear(screen.getByLabelText('T'))
    await userEvent.keyboard('{Backspace}')
    expect(on).toHaveBeenLastCalledWith(['One', 'Two'])
  })
})

describe('FileDropzone', () => {
  const file = (name: string, type: string, size = 10) => new File(['x'.repeat(size)], name, { type })
  it('checks dropped files, which the browser does not', () => {
    const on = vi.fn(), no = vi.fn()
    const { container } = render(<D.FileDropzone multiple accept="image/*,.pdf" maxSize={50} onValueChange={on} onReject={no} />)
    const ok = file('a.pdf', 'application/pdf'), pic = file('b.png', 'image/png')
    fireEvent.drop(container.querySelector('.border-dashed')!, { dataTransfer: { files: [ok, pic, file('c.txt', 'text/plain'), file('d.png', 'image/png', 99)] } })
    expect(on).toHaveBeenCalledWith([ok, pic])
    expect(no.mock.calls[0][0].map((r: D.FileRejection) => r.reason)).toEqual(['type', 'size'])
    expect(within(screen.getByRole('alert')).getAllByRole('listitem')).toHaveLength(2)
  })
  it('keeps the current file when its replacement is refused', () => {
    const on = vi.fn()
    const { container } = render(<D.FileDropzone accept=".pdf" defaultValue={[file('a.pdf', 'application/pdf')]} onValueChange={on} />)
    fireEvent.drop(container.querySelector('.border-dashed')!, { dataTransfer: { files: [file('c.txt', 'text/plain')] } })
    expect(on).not.toHaveBeenCalled()
    expect(screen.getByText('a.pdf')).toBeInTheDocument()
  })
})

describe('DateRangePicker', () => {
  it('takes two days in either order and fires once', async () => {
    const on = vi.fn()
    render(<D.DateRangePicker aria-label="Dates" value={{ start: d(2026, 1, 10), end: d(2026, 1, 12) }} onChange={on} />)
    await userEvent.click(screen.getByRole('button', { name: 'Dates' }))
    await userEvent.click(screen.getByRole('button', { name: /\b20 January 2026/ }))
    expect(on).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: /\b15 January 2026/ }))
    expect(on).toHaveBeenCalledExactlyOnceWith({ start: d(2026, 1, 15), end: d(2026, 1, 20) })
  })
})

it('CopyButton says when it worked and when it did not', async () => {
  const user = userEvent.setup()
  const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValueOnce().mockRejectedValueOnce(new Error('no'))
  render(<D.CopyButton value="abc" />)
  await user.click(screen.getByRole('button', { name: 'Copy' }))
  expect(await screen.findByText('Copied')).toBeInTheDocument()
  expect(write).toHaveBeenCalledWith('abc')
  await user.click(screen.getByRole('button', { name: 'Copy' }))
  expect(await screen.findByText('Could not copy')).toBeInTheDocument()
})

it('Stepper marks the current step and only finished ones are buttons', async () => {
  const go = vi.fn()
  render(<D.Stepper current={1} steps={[{ title: 'A' }, { title: 'B' }, { title: 'C' }]} onStepClick={go} />)
  expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'step')
  await userEvent.click(screen.getByRole('button'))
  expect(go).toHaveBeenCalledWith(0)
})

it('ContextMenu opens on right click', async () => {
  render(<D.ContextMenu><D.ContextMenuTrigger>Area</D.ContextMenuTrigger><D.ContextMenuContent><D.ContextMenuItem>Rename</D.ContextMenuItem></D.ContextMenuContent></D.ContextMenu>)
  fireEvent.contextMenu(screen.getByText('Area'))
  expect(await screen.findByRole('menuitem', { name: 'Rename' })).toBeInTheDocument()
})

it('TabsContent puts children directly under its own classes', () => {
  render(<D.Tabs defaultValue="a"><D.TabsList><D.TabsTrigger value="a">A</D.TabsTrigger></D.TabsList><D.TabsContent value="a" className="grid"><p>One</p></D.TabsContent></D.Tabs>)
  expect(screen.getByText('One').parentElement).toHaveClass('grid')
})
