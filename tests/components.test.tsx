import * as React from 'react'
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import * as D from '../src/index'

const d = (y: number, m: number, day: number) => new Date(y, m - 1, day)

describe('Button', () => {
  it('asChild puts classes, ref and handlers on the child', async () => {
    const ref = React.createRef<HTMLButtonElement>()
    const onClick = vi.fn((e: React.MouseEvent) => e.preventDefault())
    render(
      <D.Button asChild ref={ref} variant="outline" leftIcon={<svg data-testid="i" />} onClick={onClick}>
        <a href="/x">Go</a>
      </D.Button>,
    )
    const link = screen.getByRole('link', { name: 'Go' })
    expect(link).toHaveClass('inline-flex', 'border-border')
    expect(link).toContainElement(screen.getByTestId('i'))
    expect(ref.current).toBe(link)
    await userEvent.click(link)
    expect(onClick).toHaveBeenCalledOnce()
  })
  it('asChild while loading is inert, not just styled', async () => {
    const onClick = vi.fn((e: React.MouseEvent) => e.preventDefault())
    render(<D.Button asChild isLoading onClick={onClick}><a href="/x">Go</a></D.Button>)
    const link = screen.getByText('Go').closest('a')!
    expect(link).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })
  it('announces loading', () => {
    render(<D.Button isLoading>Saving</D.Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })
  it('accepts style', () => {
    render(<D.Button style={{ width: 123 }}>A</D.Button>)
    expect(screen.getByRole('button')).toHaveStyle({ width: '123px' })
  })
})

describe('Slider', () => {
  const Single = (p: Partial<D.SliderProps>) => {
    const [v, set] = React.useState<any>(p.value ?? 50)
    return <D.Slider aria-label="Volume" {...p} value={v} onChange={(n) => { set(n); p.onChange?.(n) }} />
  }
  it('is named and moves with the keyboard', async () => {
    render(<Single step={5} />)
    const s = screen.getByRole('slider', { name: 'Volume' })
    s.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(s).toHaveAttribute('aria-valuenow', '55')
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(s).toHaveAttribute('aria-valuenow', '45')
    await userEvent.keyboard('{Home}')
    expect(s).toHaveAttribute('aria-valuenow', '0')
    await userEvent.keyboard('{End}')
    expect(s).toHaveAttribute('aria-valuenow', '100')
    await userEvent.keyboard('{PageDown}')
    expect(s).toHaveAttribute('aria-valuenow', '50')
  })
  it('steps from min and has no float noise', async () => {
    const onChange = vi.fn()
    render(<Single min={1} max={10} step={2} value={1} onChange={onChange} />)
    screen.getByRole('slider').focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(onChange).toHaveBeenLastCalledWith(3)
  })
  it('handles decimal steps', async () => {
    const onChange = vi.fn()
    render(<Single min={0} max={1} step={0.1} value={0.2} onChange={onChange} />)
    screen.getByRole('slider').focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(onChange).toHaveBeenLastCalledWith(0.3)
  })
  it('range thumbs are named apart and cannot cross', async () => {
    const onChange = vi.fn()
    render(<Single value={[40, 41]} onChange={onChange} />)
    const [a, b] = screen.getAllByRole('slider')
    expect(a.getAttribute('aria-label')).not.toBe(b.getAttribute('aria-label'))
    a.focus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
    expect(onChange).toHaveBeenLastCalledWith([41, 41])
  })
})

describe('Calendar and pickers', () => {
  it('month and year can be jumped to', async () => {
    const onChange = vi.fn()
    render(<D.Calendar value={d(2026, 12, 30)} onChange={onChange} animated={false} />)
    await userEvent.click(screen.getByRole('button', { name: /choose month and year/i }))
    await userEvent.click(screen.getByRole('button', { name: /choose year/i }))
    for (let i = 0; i < 3; i++) await userEvent.click(screen.getByRole('button', { name: /previous years/i }))
    await userEvent.click(screen.getByRole('button', { name: '1985' }))
    await userEvent.click(screen.getByRole('button', { name: /^march/i }))
    await userEvent.click(screen.getByRole('button', { name: /\b14 march 1985/i }))
    expect(onChange.mock.calls[0][0].toDateString()).toBe(d(1985, 3, 14).toDateString())
  })
  it('moves by keyboard across a month edge', async () => {
    render(<D.Calendar value={d(2026, 12, 30)} animated={false} />)
    screen.getByRole('button', { name: /\b30 december 2026/i }).focus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    expect(screen.getByRole('button', { name: /\b1 january 2027/i })).toHaveFocus()
    await userEvent.keyboard('{PageUp}')
    expect(screen.getByRole('button', { name: /\b1 december 2026/i })).toHaveFocus()
  })
  it('has one tab stop in the grid', () => {
    render(<D.Calendar value={d(2026, 12, 30)} animated={false} />)
    const days = screen.getAllByRole('button', { name: /december 2026$/i }).filter((b) => /^\w+,? ?\d/.test(b.getAttribute('aria-label') ?? ''))
    expect(days.filter((b) => b.tabIndex === 0)).toHaveLength(1)
  })
  it('follows a value set from outside', () => {
    const { rerender } = render(<D.Calendar value={d(2026, 12, 30)} animated={false} />)
    rerender(<D.Calendar value={d(2020, 2, 3)} animated={false} />)
    expect(screen.getByRole('button', { name: /\b3 february 2020/i })).toBeInTheDocument()
  })
  it.each([
    ['DatePicker', (p: any) => <D.DatePicker {...p} />],
    ['TimePicker', (p: any) => <D.TimePicker {...p} />],
    ['Combobox', (p: any) => <D.Combobox options={[]} {...p} />],
  ])('%s sends id and aria props to its trigger', (_n, el) => {
    render(<><label htmlFor="f">Field</label>{el({ id: 'f', 'aria-invalid': true, 'aria-describedby': 'h' })}</>)
    const t = screen.getByLabelText('Field')
    expect(t.tagName).toBe('BUTTON')
    expect(t).toHaveAttribute('aria-invalid', 'true')
    expect(t).toHaveAttribute('aria-describedby', 'h')
  })
  it('pickers clear when given onClear', async () => {
    const onDate = vi.fn(), onTime = vi.fn()
    render(<><D.DatePicker value={d(2026, 1, 2)} onClear={onDate} /><D.TimePicker value="14:30" onClear={onTime} /></>)
    await userEvent.click(screen.getByRole('button', { name: /clear date/i }))
    await userEvent.click(screen.getByRole('button', { name: /clear time/i }))
    expect(onDate).toHaveBeenCalledOnce()
    expect(onTime).toHaveBeenCalledOnce()
  })
  it('DateTimePicker labels its first trigger', () => {
    render(<><label htmlFor="dt">When</label><D.DateTimePicker id="dt" /></>)
    expect(screen.getByLabelText('When').tagName).toBe('BUTTON')
  })
})

describe('Combobox', () => {
  const opts = [{ value: 'a', label: 'Ada' }, { value: 'b', label: 'Bola' }]
  it('exposes the active option', async () => {
    render(<D.Combobox options={opts} />)
    await userEvent.click(screen.getByRole('combobox'))
    const input = screen.getByPlaceholderText('Search...')
    await userEvent.keyboard('{ArrowDown}')
    const id = input.getAttribute('aria-activedescendant')
    expect(id && document.getElementById(id)).toHaveTextContent('Bola')
  })
  it('works by keyboard when not searchable', async () => {
    const onValueChange = vi.fn()
    render(<D.Combobox searchable={false} options={opts} onValueChange={onValueChange} />)
    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(onValueChange).toHaveBeenCalledWith('b')
  })
  it('never picks a disabled first option on Enter', async () => {
    const onValueChange = vi.fn()
    render(<D.Combobox options={[{ value: 'x', label: 'Off', disabled: true }, ...opts]} onValueChange={onValueChange} />)
    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.keyboard('{Enter}')
    expect(onValueChange).toHaveBeenCalledWith('a')
  })
})

describe('Fields', () => {
  it('Input error is linked without an id, and external focus handlers survive', async () => {
    const onFocus = vi.fn()
    render(<D.Input aria-label="Name" error="Required" onFocus={onFocus} />)
    const input = screen.getByLabelText('Name')
    expect(input).toHaveAccessibleDescription('Required')
    await userEvent.click(input)
    expect(onFocus).toHaveBeenCalled()
  })
  it('a valid Input is not marked invalid=false over a caller value', () => {
    render(<D.Input aria-label="N" aria-invalid />)
    expect(screen.getByLabelText('N')).toHaveAttribute('aria-invalid', 'true')
  })
  it('Textarea and NumberInput link their errors', () => {
    render(<><D.Textarea aria-label="T" error="Too short" /><D.NumberInput aria-label="Q" error="Too big" /></>)
    expect(screen.getByLabelText('T')).toHaveAccessibleDescription('Too short')
    expect(screen.getByLabelText('Q')).toHaveAccessibleDescription('Too big')
  })
  it('FormField wires a control with no ids at all', () => {
    render(<D.FormField label="Email" hint="Work address"><D.Input /></D.FormField>)
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Work address')
  })
  it('FormField wires a DatePicker', () => {
    render(<D.FormField label="Born" error="Pick a date" required><D.DatePicker /></D.FormField>)
    const t = screen.getByLabelText(/Born/)
    expect(t).toHaveAccessibleDescription('Pick a date')
    expect(t).toHaveAttribute('aria-invalid', 'true')
  })
  it('NumberInput can be cleared and typed below min on the way up', async () => {
    const onChange = vi.fn()
    const C = () => { const [v, s] = React.useState<number | undefined>(20); return <D.NumberInput aria-label="Q" min={10} value={v} onChange={(n) => { s(n); onChange(n) }} /> }
    render(<C />)
    const i = screen.getByLabelText('Q') as HTMLInputElement
    await userEvent.clear(i)
    expect(i.value).toBe('')
    await userEvent.type(i, '35')
    expect(i.value).toBe('35')
    expect(onChange).toHaveBeenLastCalledWith(35)
    await userEvent.clear(i)
    await userEvent.type(i, '5')
    await userEvent.tab()
    expect(onChange).toHaveBeenLastCalledWith(10)
  })
  it('NumberInput emits valid attributes', () => {
    render(<D.NumberInput aria-label="Q" />)
    expect(screen.getByLabelText('Q')).not.toHaveAttribute('min')
  })
})

describe('Feedback and navigation', () => {
  it('Progress reports its value and max', () => {
    render(<D.Progress value={5} max={10} aria-label="Upload" />)
    const p = screen.getByRole('progressbar')
    expect(p).toHaveAttribute('aria-valuenow', '5')
    expect(p).toHaveAttribute('aria-valuemax', '10')
    expect((p.firstElementChild as HTMLElement).style.transform).toBe('translateX(-50%)')
  })
  it('Toggle is a pressed button and still toggles with an onClick', async () => {
    const onClick = vi.fn(), onPressedChange = vi.fn()
    render(<D.Toggle onClick={onClick} onPressedChange={onPressedChange}>B</D.Toggle>)
    const b = screen.getByRole('button', { name: 'B' })
    expect(b).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(b)
    expect(onClick).toHaveBeenCalled()
    expect(onPressedChange).toHaveBeenCalledWith(true)
  })
  it('Collapsible trigger toggles with an onClick and points at its content', async () => {
    const onClick = vi.fn()
    render(<D.Collapsible animated={false}><D.CollapsibleTrigger onClick={onClick}>More</D.CollapsibleTrigger><D.CollapsibleContent>Body</D.CollapsibleContent></D.Collapsible>)
    const t = screen.getByRole('button', { name: 'More' })
    await userEvent.click(t)
    expect(onClick).toHaveBeenCalled()
    expect(document.getElementById(t.getAttribute('aria-controls')!)).toHaveTextContent('Body')
  })
  it('Breadcrumbs uses the separator and keeps actions reachable', () => {
    render(<D.Breadcrumbs separator="::" items={[{ label: 'Home', onClick() {} }, { label: 'Now' }]} />)
    expect(screen.getByText('::')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument()
  })
  it('Pagination never submits a form and handles zero pages', async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault())
    render(<form onSubmit={onSubmit}><D.Pagination currentPage={1} totalPages={0} onPageChange={() => {}} /><D.Pagination currentPage={1} totalPages={3} onPageChange={() => {}} /></form>)
    for (const b of screen.getAllByRole('button', { name: 'Go to next page' })) await userEvent.click(b)
    await userEvent.click(screen.getByRole('button', { name: 'Go to page 2' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getAllByRole('button', { name: 'Go to next page' })[0]).toBeDisabled()
  })
  it('Alert announces errors, and its dismiss button never submits', () => {
    render(<D.Alert variant="error" dismissible>Bad</D.Alert>)
    expect(screen.getByRole('alert')).toHaveTextContent('Bad')
    expect(screen.getByRole('button', { name: 'Dismiss' })).toHaveAttribute('type', 'button')
  })
  it('Skeleton honours any width and height', () => {
    render(<D.Skeleton data-testid="s" width="40" height="6" />)
    const s = screen.getByTestId('s')
    expect(s.style.width).toBe('calc(var(--spacing, 0.25rem) * 40)')
    expect(s.style.height).toBe('calc(var(--spacing, 0.25rem) * 6)')
  })
  it('Toaster keeps several toasts and removes dismissed ones', async () => {
    vi.useFakeTimers()
    render(<D.Toaster />)
    let first: { dismiss: () => void }
    act(() => { first = D.toast({ title: 'One' }); D.toast({ title: 'Two' }) })
    expect(screen.getByText('One')).toBeInTheDocument()
    expect(screen.getByText('Two')).toBeInTheDocument()
    act(() => first.dismiss())
    act(() => { vi.advanceTimersByTime(2000) })
    expect(screen.queryByText('One')).toBeNull()
    vi.useRealTimers()
  })
  it('AnimatedNumber shows whole numbers for whole targets', async () => {
    const seen: string[] = []
    render(<D.AnimatedNumber value={7} data-testid="n" />)
    const n = screen.getByTestId('n')
    const mo = new MutationObserver(() => seen.push(n.textContent ?? ''))
    mo.observe(n, { childList: true, characterData: true, subtree: true })
    await waitFor(() => expect(n).toHaveTextContent(/^7$/), { timeout: 4000 })
    expect(seen.filter((s) => s.includes('.'))).toEqual([])
  })
  it('Hoverable can switch its effect off and on, and honours `as`', () => {
    const { rerender, container } = render(<ul><D.Hoverable as="li" effect="tilt">x</D.Hoverable></ul>)
    expect(container.querySelector('li')).toBeInTheDocument()
    rerender(<ul><D.Hoverable as="li" effect={false}>x</D.Hoverable></ul>)
    rerender(<ul><D.Hoverable as="li" effect="spotlight">x</D.Hoverable></ul>)
    expect(container.querySelector('li')).toBeInTheDocument()
  })
})

describe('Overlays', () => {
  it('Tooltip content is portalled out of clipping parents', async () => {
    render(<div data-testid="clip" style={{ overflow: 'hidden' }}><D.TooltipProvider><D.Tooltip defaultOpen><D.TooltipTrigger>t</D.TooltipTrigger><D.TooltipContent>tip</D.TooltipContent></D.Tooltip></D.TooltipProvider></div>)
    expect((await screen.findByRole('tooltip')).closest('[data-testid=clip]')).toBeNull()
  })
  it('layers resolve without any app CSS', () => {
    render(<D.Dialog defaultOpen><D.DialogContent aria-describedby={undefined}><D.DialogTitle>T</D.DialogTitle></D.DialogContent></D.Dialog>)
    expect(screen.getByRole('dialog').className).toContain('z-[var(--z-dialog,200)]')
  })
  it('menu rows pair every accent background with its text colour', async () => {
    const src = await import('node:fs').then((fs) => fs.readdirSync('src/components').map((f) => [f, fs.readFileSync(`src/components/${f}`, 'utf8')] as const))
    const bad = src.flatMap(([f, s]) => (s.match(/"[^"\n]*(?:focus|data-\[state=open\]):bg-accent(?!\/)[^"\n]*"/g) ?? []).filter((c) => (c.match(/:bg-accent(?!\/)/g) ?? []).length !== (c.match(/:text-accent-foreground/g) ?? []).length).map(() => f))
    expect(bad).toEqual([])
  })
})
