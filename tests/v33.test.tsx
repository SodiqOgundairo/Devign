import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { getCountries, getCountryCallingCode } from 'libphonenumber-js/min'
import * as D from '../src'
import { DIAL_CODES } from '../src/lib/dial-codes'

const last = (fn: ReturnType<typeof vi.fn>) => fn.mock.calls.at(-1)

describe('PhoneInput', () => {
  it('has the same dial codes as the library', () => {
    expect(DIAL_CODES).toEqual(Object.fromEntries(getCountries().map((c) => [c, getCountryCallingCode(c)])))
  })
  it('turns a local number into the international form and tidies it', async () => {
    const on = vi.fn()
    const { container } = render(<D.PhoneInput aria-label="P" name="tel" defaultCountry="NG" onValueChange={on} />)
    await userEvent.type(screen.getByLabelText('P'), '08012345678')
    expect(last(on)).toEqual(['+2348012345678', { country: 'NG', empty: false, valid: true }])
    expect(container.querySelector('input[name=tel]')).toHaveValue('+2348012345678')
    await userEvent.tab()
    expect(screen.getByLabelText('P')).toHaveValue('0801 234 5678')
  })
  it.each(['+44 7700 900123', '0044 7700 900123'])('takes the country from %s', async (number) => {
    const on = vi.fn(), onCountry = vi.fn()
    render(<D.PhoneInput aria-label="P" defaultCountry="NG" onValueChange={on} onCountryChange={onCountry} />)
    await userEvent.click(screen.getByLabelText('P'))
    await userEvent.paste(number)
    expect(last(on)?.[0]).toBe('+447700900123')
    expect(onCountry).toHaveBeenCalledWith('GB')
    expect(screen.getByRole('combobox', { name: 'Country code: United Kingdom +44' })).toBeInTheDocument()
  })
  it('takes the country from a typed number on leaving, not mid-word', async () => {
    const on = vi.fn()
    render(<D.PhoneInput aria-label="P" defaultCountry="NG" onValueChange={on} />)
    const box = screen.getByLabelText('P')
    await userEvent.type(box, '+233 24 412 3456')
    expect(box).toHaveValue('+233 24 412 3456')
    expect(last(on)?.[0]).toBe('+233244123456')
    await userEvent.tab()
    expect(box).toHaveValue('024 412 3456')
    expect(screen.getByRole('combobox', { name: 'Country code: Ghana +233' })).toBeInTheDocument()
  })
  it('refuses a country it does not offer, and keeps what was typed', async () => {
    render(<D.PhoneInput aria-label="P" defaultCountry="NG" countries={['NG', 'GH']} />)
    await userEvent.click(screen.getByLabelText('P'))
    await userEvent.paste('+44 7700 900123')
    expect(screen.getByLabelText('P')).toHaveValue('+44 7700 900123')
    expect(screen.getByRole('combobox', { name: 'Country code: Nigeria +234' })).toBeInTheDocument()
  })
  it('shows a stored number, reports it as valid, and follows a reset', async () => {
    const onValidity = vi.fn(), on = vi.fn()
    const props = { 'aria-label': 'P', onValueChange: on, onValidityChange: onValidity }
    const { rerender } = render(<D.PhoneInput {...props} value="+2348012345678" />)
    await waitFor(() => expect(screen.getByLabelText('P')).toHaveValue('0801 234 5678'))
    expect(last(onValidity)?.[0]).toEqual({ country: 'NG', empty: false, valid: true })
    rerender(<D.PhoneInput {...props} value="" />)
    expect(screen.getByLabelText('P')).toHaveValue('')
    expect(last(onValidity)?.[0]).toMatchObject({ empty: true, valid: false })
    expect(on).not.toHaveBeenCalled()
  })
  it('explains a short number on leaving, and not before', async () => {
    render(<D.FormField label="Phone"><D.PhoneInput defaultCountry="GB" /></D.FormField>)
    const box = screen.getByLabelText('Phone')
    await userEvent.type(box, '0791')
    expect(box).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.tab()
    expect(box).toHaveAccessibleDescription('This is not a full number for United Kingdom.')
    expect(box).toHaveAttribute('aria-invalid', 'true')
  })
  it('keeps typing intact when controlled, and recomposes on a new country', async () => {
    const on = vi.fn()
    function Form() {
      const [v, setV] = useState('')
      return <D.PhoneInput aria-label="P" countries={['GB', 'GH']} defaultCountry="GB" value={v} onValueChange={(n, m) => { on(n, m); setV(n) }} />
    }
    render(<Form />)
    await userEvent.type(screen.getByLabelText('P'), '024 412 3456')
    expect(screen.getByLabelText('P')).toHaveValue('024 412 3456')
    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.type(screen.getByRole('combobox', { name: 'Search countries' }), '233{Enter}')
    expect(last(on)).toEqual(['+233244123456', { country: 'GH', empty: false, valid: true }])
  })
})

describe('Combobox options', () => {
  const options = [
    { value: 'a', label: 'Home', description: '14 Mill Lane' },
    { value: 'b', label: 'Work', keywords: ['office'], icon: <i data-testid="icon" /> },
  ]
  it('searches keywords and descriptions, and names an option by its label', async () => {
    render(<D.Combobox aria-label="C" options={options} />)
    await userEvent.click(screen.getByRole('combobox'))
    expect(screen.getByRole('option', { name: 'Home' })).toHaveAccessibleDescription('14 Mill Lane')
    const search = screen.getByRole('combobox', { name: 'Search...' })
    await userEvent.type(search, 'office')
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Work'])
    await userEvent.clear(search)
    await userEvent.type(search, 'mill{Enter}')
    expect(screen.getByRole('combobox')).toHaveTextContent('Home')
  })
  it('clears, and keeps focus on the field', async () => {
    const on = vi.fn()
    render(<D.Combobox aria-label="C" clearable defaultValue="b" options={options} onValueChange={on} />)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Clear selection' }))
    expect(on).toHaveBeenCalledWith('')
    expect(screen.queryByRole('button', { name: 'Clear selection' })).toBeNull()
    expect(screen.getByRole('combobox')).toHaveFocus()
  })
})

describe('unsaved changes', () => {
  const setup = (dirty: boolean, onOpenChange = vi.fn()) => {
    render(
      <D.Dialog defaultOpen dirty={dirty} onOpenChange={onOpenChange}>
        <D.DialogContent aria-describedby={undefined}>
          <D.DialogTitle>Edit</D.DialogTitle>
          <input aria-label="Name" />
          <D.DialogClose>Cancel</D.DialogClose>
        </D.DialogContent>
      </D.Dialog>,
    )
    return onOpenChange
  }
  it('closes straight away when nothing changed', async () => {
    const on = setup(false)
    await userEvent.keyboard('{Escape}')
    expect(on).toHaveBeenCalledWith(false)
    expect(screen.queryByRole('dialog')).toBeNull()
  })
  it('asks on Escape and Cancel; keeping returns to the field, discarding closes', async () => {
    const on = setup(true)
    await userEvent.click(screen.getByLabelText('Name'))
    await userEvent.keyboard('{Escape}')
    const ask = screen.getByRole('alertdialog', { name: 'Discard your changes?' })
    expect(within(ask).getByRole('button', { name: 'Keep editing' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).toBeNull()
    await waitFor(() => expect(screen.getByLabelText('Name')).toHaveFocus())
    expect(on).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await userEvent.click(screen.getByRole('button', { name: 'Discard changes' }))
    expect(on).toHaveBeenCalledExactlyOnceWith(false)
    expect(screen.queryByRole('dialog')).toBeNull()
  })
  it('lets a save close it, and does not ask again next time', () => {
    const ui = (open: boolean, dirty: boolean) => (
      <D.Drawer open={open} dirty={dirty} onOpenChange={() => {}}>
        <D.DrawerContent aria-describedby={undefined}><D.DrawerHeader title="Edit" /></D.DrawerContent>
      </D.Drawer>
    )
    const { rerender } = render(ui(true, true))
    fireEvent.keyDown(document.body, { key: 'Escape' })
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
    rerender(ui(false, true))
    expect(screen.queryByRole('alertdialog')).toBeNull()
    rerender(ui(true, true))
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })
  it('warns before the page is left only while there is something to lose', () => {
    const leave = () => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented }
    expect(leave()).toBe(false)
    setup(true)
    expect(leave()).toBe(true)
  })
})

describe('smaller fixes', () => {
  it('EmptyState error is announced and has its own icon', () => {
    const { container } = render(<D.EmptyState tone="error" title="No" description={<b>rich</b>} />)
    expect(screen.getByRole('alert')).toHaveTextContent('rich')
    expect(container.querySelector('svg')).toBeInTheDocument()
  })
  it('fields can be narrower than their container', () => {
    const { container } = render(<><D.Input wrapperClassName="w-40" /><D.Textarea wrapperClassName="w-40" /><D.SearchInput wrapperClassName="w-40" /><D.PasswordInput wrapperClassName="w-40" /></>)
    expect([...container.children].map((c) => [c.classList.contains('w-40'), c.classList.contains('w-full')])).toEqual(Array(4).fill([true, false]))
  })
  it('a cleared date picker keeps focus', async () => {
    function F() { const [d, setD] = useState<Date | undefined>(new Date(2026, 0, 2)); return <D.DatePicker aria-label="D" value={d} onChange={setD} onClear={() => setD(undefined)} /> }
    render(<F />)
    await userEvent.click(screen.getByRole('button', { name: 'Clear date' }))
    expect(screen.getByRole('button')).toHaveFocus()
  })
})
