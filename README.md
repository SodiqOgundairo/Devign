# Devign

React components built on Radix, Tailwind CSS v4 and Motion. Accessible, light and dark, and themed from a few CSS variables. Glass effects are there when you want them.

[![npm version](https://img.shields.io/npm/v/devign)](https://www.npmjs.com/package/devign)
[![npm downloads](https://img.shields.io/npm/dm/devign)](https://www.npmjs.com/package/devign)
[![license](https://img.shields.io/npm/l/devign)](./LICENSE)

**[See every component live at devign.gr8qm.com](https://devign.gr8qm.com)**

```bash
npm install https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz
```

3.3 is not on npm yet, where `devign` is still 3.1. Install it from GitHub for now.

```css
@import "tailwindcss";
@import "devign/theme.css";
```

```tsx
import { Button } from "devign";

<Button>Save changes</Button>
```

Coming from `yems-ui`? See [Migration](#migration-from-yems-ui).

---

## Table of Contents

- [Installation](#installation)
- [Imports](#imports-and-tree-shaking)
- [Next.js](#nextjs-and-server-components)
- [Setup](#setup)
- [Customization (one command)](#customization)
- [Theming](#theming)
- [Components](#components) ([new in 3.2 and 3.3](#new-in-32-and-33))
- [Dark Mode](#dark-mode)
- [TypeScript](#typescript)
- [Fonts](#fonts)
- [Migration from yems-ui](#migration-from-yems-ui)

---

## Installation

```bash
npm install https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz
# or
pnpm add https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz
# or
yarn add https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz
```

**Peer dependencies** (install if not already present):

```bash
npm install react react-dom
```

---

## Imports and tree-shaking

Import from the barrel, or deep-import a single component. Both are tree-shakeable (only the stylesheets are marked as having side effects):

```ts
import { Button, Card } from "devign";   // barrel
import { Button } from "devign/button";  // subpath (pulls only Button + shared chunks)
```

### Next.js and server components

Components carry `"use client"`, so you can render them from a server component without a wrapper of your own. The helpers that have to run on the server have their own entries:

```tsx
import { cn } from "devign/utils";
import { buttonVariants, badgeVariants } from "devign/variants";
```

To style a link as a button, use `asChild`:

```tsx
<Button asChild variant="outline"><Link href="/pricing">See pricing</Link></Button>
```

> The full design-token contract (every CSS variable, light and dark defaults, and the z-index layer order) is documented in [docs/THEMING.md](./docs/THEMING.md).

---

## Setup

Devign requires **Tailwind CSS v4**. These steps use Vite. On Next.js, use `@tailwindcss/postcss` instead of the plugin in steps 1 and 2.

### 1. Install Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

### 2. Configure Vite

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### 3. Import the styles

In your app's entry CSS file (e.g. `src/index.css`):

```css
@import "tailwindcss";
@import "devign/theme.css";
```

That one file holds the tokens, dark mode, animations and the scan path for Devign's classes.

> **Already using `@source` with `devign/styles.css`?** It still works, so there is no need to change. `devign/theme.css` is smaller, because Tailwind builds only what you use.
>
> **Not running Tailwind yourself?** Import `devign/styles.css` on its own. It is fully compiled.

### 4. Generate a theme file

> **Recommended:** Run this command to get a fully commented theme file with every design token: ready to customize.

```bash
npx devign init
```

This creates `src/devign.css` with every design token ready to customize. Import it after Devign styles in your CSS:

```css
@import "./devign.css"; /* add this line after @import "devign/theme.css" */
```

See [Customization](#customization) for full details.

### 5. Import styles in your entry file

```tsx
// src/main.tsx
import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

### 6. Use components

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from "devign";

function App() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="primary">Get Started</Button>
      </CardContent>
    </Card>
  );
}
```

---

## Customization

Devign is designed to be **dead-simple to customize**. One command generates a theme file with every CSS variable, fully commented: just change the values you want.

### Quick start (recommended)

> **Run `npx devign init` to generate your theme file instantly.** You can also specify a custom output directory with `--dir`.

```bash
npx devign init
```

This creates **`src/devign.css`** with all of Devign's design tokens pre-filled and commented. Open it, tweak any values, and import it in your main CSS:

```css
@import "tailwindcss";
@import "devign/theme.css";
@import "./devign.css";          /* ← your overrides */
```

That's it. Every component in the library instantly reflects your changes.

### Custom output directory

```bash
npx devign init --dir=assets/css
npx devign init --dir=styles
```

### What's in the generated file?

The `devign.css` file contains every customizable variable organized by category:

| Section          | What to change                                                    |
| ---------------- | ----------------------------------------------------------------- |
| **Brand palette** | `--brand-500`, `--brand-900`: change your primary color in one place |
| **Accent palette** | `--accent-500`, `--accent-700`: your secondary highlight color |
| **Neutrals**      | `--neutral-*`: background, border, and text shades             |
| **Semantic tokens** | Rewire which palette color maps to which role (advanced)       |
| **Shape**         | `--radius`: controls every border radius in the library        |
| **Glassmorphism** | Blur, transparency, and shadows for the glass effect            |
| **Shadows**       | Elevation levels from `sm` to `xl` plus brand-tinted glows     |
| **Typography**    | Font family tokens (Devign doesn't load fonts: you choose)     |
| **Transitions**   | Speed and easing curves (set to `0ms` to disable motion)        |
| **Dark mode**     | All of the above, scoped to `.dark` on `<html>`                |

> **Tip:** You only need to keep the lines you change. Delete everything else and Devign uses its built-in defaults for the rest.

### Example: Blue theme in 3 lines

```css
/* src/devign.css: delete everything except: */
:root {
  --brand-500: #0ea5e9;
  --brand-900: #0c4a6e;
  --accent-500: #f59e0b;
}
```

Every button, input, card, focus ring, and glass effect in the library updates automatically.

---

## Theming

Devign uses a **two-layer CSS variable system** built into Tailwind v4's `@theme`. You can override any part of it in your own CSS: or run **`npx devign init`** to generate a ready-made theme file with all tokens pre-filled (see [Customization](#customization) above).

### How it works

```
Layer 1: Raw palette      →    Layer 2: Semantic tokens    →    Components
--brand-500: #5000ab       →    --color-primary: var(--brand-500)  →  bg-primary
--accent-500: #e3b23c      →    --color-accent: var(--accent-500)  →  bg-accent
```

To retheme the library, you only need to override **Layer 1** values. Everything cascades automatically.

---

### Changing the primary color

Add this to your CSS file after importing Devign styles:

```css
@import "tailwindcss";
@import "devign/theme.css";

/* Override just what you want to change */
:root {
  --brand-500: #0066ff; /* new primary: all buttons, links, rings update */
  --brand-900: #001a66; /* new secondary / dark shade */
  --accent-500: #f59e0b; /* new accent color */
}
```

### All themeable tokens

#### Brand palette (Layer 1)

| Token          | Default   | Purpose                |
| -------------- | --------- | ---------------------- |
| `--brand-50`   | `#ede8f7` | Lightest brand tint    |
| `--brand-100`  | `#d4c5f0` | Light brand tint       |
| `--brand-200`  | `#a98cdf` |                        |
| `--brand-300`  | `#7e53ce` |                        |
| `--brand-400`  | `#6529be` |                        |
| `--brand-500`  | `#5000ab` | **Main primary color** |
| `--brand-600`  | `#40008a` |                        |
| `--brand-700`  | `#300069` |                        |
| `--brand-800`  | `#200048` |                        |
| `--brand-900`  | `#1c0636` | Secondary / dark shade |
| `--accent-500` | `#e3b23c` | **Main accent color**  |
| `--accent-700` | `#bb4d00` | Ember / dark accent    |

#### Semantic tokens (Layer 2)

These are what components use internally. You can override these individually if you want to rewire which color plays which role:

| Token                        | Default maps to | Used for                            |
| ---------------------------- | --------------- | ----------------------------------- |
| `--color-primary`            | `--brand-500`   | Primary buttons, links, focus rings |
| `--color-primary-foreground` | `--neutral-50`  | Text on primary backgrounds         |
| `--color-secondary`          | `--brand-900`   | Secondary buttons                   |
| `--color-accent`             | `--accent-500`  | Accent buttons, highlights          |
| `--color-ember`              | `--accent-700`  | Ember variant                       |
| `--color-destructive`        | `--color-error` | Destructive actions                 |
| `--color-background`         | `--neutral-100` | Page background                     |
| `--color-foreground`         | `--neutral-900` | Body text                           |
| `--color-muted`              | `--neutral-100` | Subtle backgrounds                  |
| `--color-muted-foreground`   | `--neutral-600` | Placeholder / hint text             |
| `--color-border`             | `--neutral-300` | Borders and dividers                |
| `--color-ring`               | `--brand-500`   | Focus ring color                    |

#### Shape & spacing

| Token      | Default | Purpose                               |
| ---------- | ------- | ------------------------------------- |
| `--radius` | `12px`  | Base border radius for all components |

```css
:root {
  --radius: 8px; /* more angular */
  /* or */
  --radius: 20px; /* more pill-shaped */
}
```

#### Shadows

| Token              | Default       | Purpose              |
| ------------------ | ------------- | -------------------- |
| `--shadow-sm`      | subtle        | Small elevation      |
| `--shadow-md`      | medium        | Default cards        |
| `--shadow-lg`      | prominent     | Dropdowns, modals    |
| `--shadow-xl`      | strong        | Tooltips, popovers   |
| `--shadow-primary` | brand-tinted  | Primary button hover |
| `--shadow-accent`  | accent-tinted | Accent button hover  |

```css
:root {
  /* Softer shadows for a flatter look */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 2px 8px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.12);
}
```

#### Glassmorphism

| Token               | Light default            | Purpose               |
| ------------------- | ------------------------ | --------------------- |
| `--glass-bg`        | `rgba(255,255,255,0.65)` | Glass background      |
| `--glass-bg-strong` | `rgba(255,255,255,0.85)` | Strong glass          |
| `--glass-border`    | `rgba(0,0,0,0.08)`       | Glass border          |
| `--glass-blur`      | `16px`                   | Backdrop blur amount  |
| `--glass-card-bg`   | `rgba(255,255,255,0.75)` | Card glass background |
| `--glass-shadow`    | subtle blue-tinted       | Glass drop shadow     |

```css
:root {
  /* Heavier blur for more prominent glass effect */
  --glass-blur: 24px;
  --glass-bg: rgba(255, 255, 255, 0.5);

  /* Or minimal glass: nearly transparent */
  --glass-blur: 8px;
  --glass-bg: rgba(255, 255, 255, 0.9);
}
```

#### Typography

| Token            | Default                | Purpose              |
| ---------------- | ---------------------- | -------------------- |
| `--font-sans`    | `"Poppins", system-ui` | Body font            |
| `--font-display` | `"Otama EP", Georgia`  | Display/heading font |

```css
:root {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}
```

#### Transitions

| Token                 | Default | Purpose          |
| --------------------- | ------- | ---------------- |
| `--transition-fast`   | `150ms` | Hover states     |
| `--transition-normal` | `250ms` | Most animations  |
| `--transition-slow`   | `350ms` | Page transitions |

```css
:root {
  /* Snappier animations */
  --transition-fast: 100ms;
  --transition-normal: 180ms;

  /* Or disable motion for accessibility */
  --transition-fast: 0ms;
  --transition-normal: 0ms;
}
```

### Complete theme example

> **Tip:** Instead of writing this by hand, run **`npx devign init`** to get a pre-filled file you can edit.

```css
@import "tailwindcss";
@import "devign/theme.css";

/* A blue/teal theme with softer radius and minimal glass */
:root {
  /* Brand */
  --brand-500: #0ea5e9;
  --brand-900: #0c4a6e;
  --accent-500: #f59e0b;
  --accent-700: #d97706;

  /* Shape */
  --radius: 8px;

  /* Glass: subtle */
  --glass-blur: 8px;
  --glass-bg: rgba(255, 255, 255, 0.8);
  --glass-card-bg: rgba(255, 255, 255, 0.9);

  /* Shadows: flatter */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 2px 8px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.1);
}
```

### Turning animation down

`prefers-reduced-motion` is followed automatically. To switch entrance animation off for a whole app, wrap it once. An `animated` prop on a component still wins.

```tsx
<DevignProvider animated={false}>{children}</DevignProvider>
```

### Per-component override via className

Every component accepts a `className` prop for one-off overrides without touching theme variables:

```tsx
<Button variant="primary" className="rounded-full px-8">
  Pill Button
</Button>

<Card className="border-2 border-primary/30 shadow-xl">
  Custom Card
</Card>

<Input className="h-14 text-lg" placeholder="Large input" />
```

---

## Components

### New in 3.2 and 3.3

| Component | Use it for |
| --- | --- |
| `SegmentedControl` | One choice from a few, all in view |
| `RadioCard` | Radio options with a description or price |
| `CheckboxField`, `SwitchField`, `CheckboxGroup` | Choices with label, help and error wired in |
| `PhoneInput` (3.3) | A phone number with its country code, saved in international form |
| `SearchInput`, `PasswordInput`, `CurrencyInput` | Search with clear, password with show, money by locale |
| `InputOTP` | One-time codes, with paste and autofill |
| `TagsInput` | A list of short typed values |
| `DateRangePicker` | First and last day, with shortcuts |
| `FileDropzone` | Choosing and checking files |
| `AlertDialog`, `ConfirmDialog` | Questions that need an answer. `ConfirmDialog` waits for a promise |
| `ContextMenu`, `HoverCard`, `InfoTip` | Right-click actions, link previews, help that opens on tap |
| `Stepper`, `DetailList` | Progress through steps, labels with values |
| `CopyButton`, `CopyableValue`, `VisuallyHidden` | Copying, and text for screen readers |

#### Fields

`FormField` gives the control inside it an id, hint, error and required state.

```tsx
<FormField label="Amount" hint="Before VAT" required>
  <CurrencyInput currency="GBP" locale="en-GB" />
</FormField>

<FormField label="Phone">
  <PhoneInput defaultCountry="GB" />
</FormField>

<FormField label="Password" error="Use at least 12 characters">
  <PasswordInput autoComplete="new-password" />
</FormField>

<FormField label="Code">
  <InputOTP groupSize={3} />
</FormField>

<FormField label="Topics">
  <TagsInput defaultValue={["Design"]} />
</FormField>
```

#### Choices

```tsx
<SegmentedControl
  aria-label="Period"
  defaultValue="month"
  options={[
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
/>

<RadioGroup aria-label="Delivery" defaultValue="post">
  <RadioCard value="post" title="Post" description="2 to 3 days" aside="£4.00" />
  <RadioCard value="collect" title="Collect" aside="Free" />
</RadioGroup>

<SwitchField label="Weekly summary" description="Sent on Mondays" />
```

#### Dates and files

```tsx
<DateRangePicker format="dd/mm/yyyy" />

<FileDropzone multiple accept="image/*,.pdf" maxSize={5 * 1024 * 1024} hint="Up to 5 MB each" />
```

#### Asking before something serious

The dialog stays open and shows progress until your promise settles.

```tsx
<ConfirmDialog
  trigger={<Button variant="destructive">Delete project</Button>}
  title="Delete this project?"
  description="Its 14 files go with it."
  confirmLabel="Delete project"
  destructive
  onConfirm={async () => { await deleteProject(); }}
/>
```

#### Showing details

```tsx
<DetailList>
  <DetailItem label="Status">Active</DetailItem>
  <DetailItem label="Account number">
    <CopyableValue label="account number" value="12345678" />
  </DetailItem>
</DetailList>

<Stepper current={1} steps={[{ title: "Details" }, { title: "Payment" }, { title: "Review" }]} />
```

### Button

```tsx
import { Button } from "devign";

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="accent">Accent</Button>
<Button variant="ember">Ember</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="outline">Outline</Button>
<Button variant="link">Link</Button>

// Outline variants
<Button variant="outline-primary">Outline Primary</Button>
<Button variant="outline-secondary">Outline Secondary</Button>
<Button variant="outline-accent">Outline Accent</Button>
<Button variant="outline-ember">Outline Ember</Button>
<Button variant="outline-destructive">Outline Destructive</Button>

// Ghost variants
<Button variant="ghost-primary">Ghost Primary</Button>
<Button variant="ghost-secondary">Ghost Secondary</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="icon"><SearchIcon /></Button>

// With icons
<Button leftIcon={<PlusIcon />}>Add Item</Button>
<Button rightIcon={<ArrowRight />}>Continue</Button>

// Loading state
<Button isLoading>Saving...</Button>

// As a link (renders as child element)
<Button asChild>
  <a href="/dashboard">Dashboard</a>
</Button>
```

**Props:**

| Prop        | Type                                                      | Default   | Description                           |
| ----------- | --------------------------------------------------------- | --------- | ------------------------------------- |
| `variant`   | see above                                                 | `primary` | Visual style                          |
| `size`      | `sm \| default \| lg \| xl \| icon \| icon-sm \| icon-lg` | `default` | Size                                  |
| `isLoading` | `boolean`                                                 | `false`   | Shows spinner, disables interaction   |
| `leftIcon`  | `ReactNode`                                               | n/a         | Icon before label                     |
| `rightIcon` | `ReactNode`                                               | n/a         | Icon after label                      |
| `asChild`   | `boolean`                                                 | `false`   | Renders as child element (e.g. `<a>`) |

---

### Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, StatCard } from "devign";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>A short description.</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here.
  </CardContent>
  <CardFooter>
    <Button variant="outline-primary">Action</Button>
  </CardFooter>
</Card>

// With hover animation
<Card hover>
  <CardContent>Lifts on hover</CardContent>
</Card>

// Stats card
<StatCard
  title="Total Revenue"
  value="$12,340"
  icon={<DollarSign />}
  trend={{ value: 12.5, isPositive: true }}
  description="vs last month"
/>
```

**StatCard props:**

| Prop          | Type                                     | Description                 |
| ------------- | ---------------------------------------- | --------------------------- |
| `title`       | `string`                                 | Label above the value       |
| `value`       | `string \| number`                       | The main figure             |
| `icon`        | `ReactNode`                              | Icon shown top-right        |
| `trend`       | `{ value: number, isPositive: boolean }` | Percentage change indicator |
| `description` | `string`                                 | Sub-label below the value   |

---

### Input

```tsx
import { Input, Label, FormField, Textarea } from "devign";

// Variants
<Input placeholder="Default" />
<Input placeholder="Filled" variant="filled" />
<Input placeholder="Ghost" variant="ghost" />

// Sizes
<Input placeholder="Small" inputSize="sm" />
<Input placeholder="Large" inputSize="lg" />

// With icons and addons
<Input leftIcon={<Search className="h-4 w-4" />} placeholder="Search..." />
<Input leftAddon="https://" placeholder="yoursite.com" />
<Input rightAddon=".com" placeholder="domain" />

// Validation states
<Input state="error" error="This field is required" />
<Input state="success" hint="Looks good!" />

// Label + FormField (handles layout, label, error, hint together)
<FormField label="Email" htmlFor="email" required error="Invalid email">
  <Input id="email" type="email" />
</FormField>

// Textarea
<Textarea placeholder="Write something..." rows={4} />
<Textarea variant="filled" state="error" error="Required" />
```

---

### Alert

```tsx
import { Alert, AlertTitle, AlertDescription } from "devign";

<Alert variant="info">
  <InfoIcon className="h-4 w-4" />
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>Something you should know.</AlertDescription>
</Alert>

// Variants: default | info | success | warning | error
<Alert variant="success">...</Alert>
<Alert variant="warning">...</Alert>
<Alert variant="error">...</Alert>

// Dismissible
<Alert variant="info" dismissible onDismiss={() => console.log("dismissed")}>
  <AlertTitle>Dismissible</AlertTitle>
</Alert>
```

---

### Badge

```tsx
import { Badge, StatusBadge } from "devign";

// Filled
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="error">Failed</Badge>

// Soft (light background, colored text)
<Badge variant="soft-success">Paid</Badge>
<Badge variant="soft-warning">Pending</Badge>
<Badge variant="soft-error">Unpaid</Badge>

// Outline
<Badge variant="outline-primary">Draft</Badge>

// With dot indicator
<Badge variant="soft-success" dot>Online</Badge>

// Sizes
<Badge size="sm">Small</Badge>
<Badge size="lg">Large</Badge>

// Preset status badge
<StatusBadge status="active" />
<StatusBadge status="pending" />
<StatusBadge status="inactive" />
```

---

### Dialog

```tsx
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "devign";

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
    <div className="py-4">
      <Input placeholder="Name" />
    </div>
    <DialogFooter>
      <Button variant="primary">Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

### Select

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "devign";

const [value, setValue] = useState("");

<Select value={value} onValueChange={setValue}>
  <SelectTrigger className="w-48">
    <SelectValue placeholder="Choose one" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
    <SelectItem value="option3">Option 3</SelectItem>
  </SelectContent>
</Select>
```

---

### Combobox

Searchable / type-ahead select with multi-select, async options, and grouped options.

```tsx
import { Combobox } from "devign";

const [value, setValue] = useState("");

<Combobox
  value={value}
  onValueChange={(v) => setValue(v as string)}
  options={[
    { value: "ng", label: "Nigeria" },
    { value: "gb", label: "United Kingdom" },
    { value: "us", label: "United States" },
  ]}
  placeholder="Select a country"
/>

// Multi-select (value is string[])
<Combobox multiple value={values} onValueChange={(v) => setValues(v as string[])} options={options} />

// Async / server-driven options (internal filtering is disabled)
<Combobox options={results} loading={isLoading} onSearch={(q) => fetchOptions(q)} />

// Grouped options
<Combobox
  options={[
    { value: "lagos", label: "Lagos", group: "Nigeria" },
    { value: "abuja", label: "Abuja", group: "Nigeria" },
    { value: "london", label: "London", group: "UK" },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `ComboboxOption[]` | required | `{ value, label, description?, icon?, keywords?, group?, disabled? }` |
| `value` | `string \| string[]` | n/a | Controlled value (`string[]` when `multiple`) |
| `onValueChange` | `(value: string \| string[]) => void` | n/a | Selection callback |
| `multiple` | `boolean` | `false` | Multi-select with removable chips |
| `clearable` | `boolean` | `false` | Clear button while something is chosen |
| `searchable` | `boolean` | `true` | Show the search input |
| `onSearch` | `(query: string) => void` | n/a | Async search; disables internal filtering |
| `loading` | `boolean` | `false` | Loading state |
| `renderTrigger` | `(args) => ReactNode` | n/a | Custom trigger renderer |

---

### DateTimePicker

Combined date and time selection bound to a single `Date`.

```tsx
import { DateTimePicker } from "devign";

const [when, setWhen] = useState<Date | null>(null);

<DateTimePicker value={when} onChange={setWhen} />
<DateTimePicker value={when} onChange={setWhen} use24Hour step={15} />
<DateTimePicker dateFormat="dd/mm/yyyy" layout="stack" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | n/a | Selected date and time |
| `onChange` | `(date: Date) => void` | n/a | Change callback |
| `dateFormat` | `"yyyy-mm-dd" \| "mm/dd/yyyy" \| "dd/mm/yyyy"` | `yyyy-mm-dd` | Date display format |
| `use24Hour` | `boolean` | `false` | 24-hour time display |
| `step` | `number` | `5` | Minute step |
| `layout` | `"row" \| "stack"` | `row` | Field layout |

---

### Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "devign";

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview content</TabsContent>
  <TabsContent value="analytics">Analytics content</TabsContent>
  <TabsContent value="settings">Settings content</TabsContent>
</Tabs>
```

---

### Toast

```tsx
import { Toaster, useToast } from "devign";

// Add <Toaster /> once near the root of your app
function App() {
  return (
    <>
      <YourApp />
      <Toaster />
    </>
  );
}

// Use the hook anywhere
function MyComponent() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() =>
        toast({ title: "Saved!", description: "Your changes have been saved." })
      }
    >
      Save
    </Button>
  );
}

// Destructive variant
toast({
  variant: "destructive",
  title: "Error",
  description: "Something went wrong.",
});
```

---

### Skeleton

```tsx
import { Skeleton, SkeletonCard, SkeletonText, SkeletonAvatar, SkeletonTable } from "devign";

// Basic
<Skeleton className="h-4 w-48" />
<Skeleton variant="circular" className="h-10 w-10" />

// Animation variants
<Skeleton animation="pulse" className="h-4 w-full" />   // default
<Skeleton animation="wave" className="h-4 w-full" />
<Skeleton animation="none" className="h-4 w-full" />

// Preset layouts
<SkeletonCard />
<SkeletonText lines={4} />
<SkeletonAvatar size="lg" />
<SkeletonTable rows={5} columns={4} />
```

---

### Typography

```tsx
import { Heading, Text, Code, Lead, Blockquote } from "devign";

// Heading: renders h1-h6 with size/weight/gradient variants
<Heading as="h1" size="4xl" gradient="primary">Welcome to Devign</Heading>
<Heading as="h2" size="2xl" weight="bold">Section Title</Heading>
<Heading size="lg" gradient="accent">Accent Heading</Heading>

// Text: inline or block text with semantic color variants
<Text size="lg" variant="muted" leading="relaxed">Subtitle text</Text>
<Text size="sm" variant="error">Error message</Text>
<Text as="span" weight="semibold" variant="primary">Highlighted</Text>

// Code
<Code>npm install devign</Code>              // inline
<Code block>{`const x = 1;`}</Code>           // block / pre

// Lead: large intro paragraph
<Lead>A short description that introduces the section content.</Lead>

// Blockquote
<Blockquote>Design is not just what it looks like. Design is how it works.</Blockquote>
```

**Heading props:**

| Prop       | Values                                              | Default    |
| ---------- | --------------------------------------------------- | ---------- |
| `as`       | `h1` `h2` `h3` `h4` `h5` `h6`                       | `h2`       |
| `size`     | `4xl` `3xl` `2xl` `xl` `lg` `md`                    | `2xl`      |
| `weight`   | `light` `normal` `medium` `semibold` `bold` `black` | `semibold` |
| `gradient` | `none` `primary` `accent` `cool`                    | `none`     |
| `align`    | `left` `center` `right`                             | `left`     |

**Text props:**

| Prop       | Values                                                           | Default   |
| ---------- | ---------------------------------------------------------------- | --------- |
| `as`       | `p` `span` `div` `label` `small` `strong` `em`                   | `p`       |
| `size`     | `xs` `sm` `md` `lg` `xl`                                         | `md`      |
| `variant`  | `default` `muted` `primary` `accent` `success` `warning` `error` | `default` |
| `weight`   | `light` `normal` `medium` `semibold` `bold`                      | `normal`  |
| `leading`  | `tight` `snug` `normal` `relaxed` `loose`                        | `normal`  |
| `truncate` | `true` `false`                                                   | `false`   |

---

### Spinner

```tsx
import { Spinner, LoadingOverlay } from "devign";

<Spinner />                                // default medium primary
<Spinner size="lg" variant="accent" />
<Spinner size="xs" variant="white" />      // inside dark buttons

// LoadingOverlay: wraps any content
<LoadingOverlay loading={isLoading} label="Fetching data...">
  <MyDataTable />
</LoadingOverlay>
```

| Prop      | Values                                         | Default   |
| --------- | ---------------------------------------------- | --------- |
| `size`    | `xs` `sm` `md` `lg` `xl`                       | `md`      |
| `variant` | `primary` `secondary` `accent` `white` `muted` | `primary` |

---

### Kbd

```tsx
import { Kbd, Shortcut } from "devign";

<Kbd>⌘</Kbd>
<Kbd size="lg">Enter</Kbd>

// Shortcut renders a key combination
<Shortcut keys={["⌘", "K"]} />
<Shortcut keys={["Ctrl", "Shift", "P"]} size="sm" />
```

---

### AvatarGroup

```tsx
import { AvatarGroup } from "devign";

<AvatarGroup
  avatars={[
    { src: "/alice.jpg", fallback: "AL", alt: "Alice" },
    { src: "/bob.jpg", fallback: "BO", alt: "Bob" },
    { fallback: "CW", alt: "Charlie" },
    { fallback: "DM", alt: "Diana" },
    { fallback: "EK", alt: "Eve" },
    { fallback: "FP", alt: "Frank" }, // overflows → shows +1
  ]}
  max={5}
  size="md"
  spacing="normal"
/>
```

| Prop      | Values                   | Default  |
| --------- | ------------------------ | -------- |
| `max`     | number                   | `5`      |
| `size`    | `sm` `md` `lg`           | `md`     |
| `spacing` | `tight` `normal` `loose` | `normal` |

---

### NumberInput

```tsx
import { NumberInput } from "devign";

const [qty, setQty] = useState(1);

<NumberInput value={qty} onChange={setQty} min={1} max={99} />
<NumberInput value={qty} onChange={setQty} step={5} size="lg" />
<NumberInput value={qty} onChange={setQty} error="Must be at least 1" />
```

| Prop       | Type                      | Default     |
| ---------- | ------------------------- | ----------- |
| `value`    | `number`                  | `0`         |
| `onChange` | `(value: number) => void` | n/a           |
| `min`      | `number`                  | `-Infinity` |
| `max`      | `number`                  | `Infinity`  |
| `step`     | `number`                  | `1`         |
| `size`     | `sm` `md` `lg`            | `md`        |

---

### Layout Primitives

```tsx
import { Container, Stack, Grid, Divider } from "devign";

// Container: max-width page wrapper
<Container size="xl" padded>
  <YourPageContent />
</Container>

// Stack: flex column or row with gap
<Stack direction="col" gap={6}>
  <Card>One</Card>
  <Card>Two</Card>
</Stack>

<Stack direction="row" gap={4} align="center" justify="between">
  <Logo />
  <Nav />
</Stack>

// Grid: responsive columns
<Grid cols={1} mdCols={2} lgCols={3} gap={6}>
  <Card>A</Card>
  <Card>B</Card>
  <Card>C</Card>
</Grid>

// Divider
<Divider />
<Divider label="or continue with" />
<Divider orientation="vertical" />
```

**Stack props:**

| Prop        | Values                                             | Default   |
| ----------- | -------------------------------------------------- | --------- |
| `direction` | `col` `row`                                        | `col`     |
| `gap`       | `0` `1` `2` `3` `4` `6` `8` `10` `12`              | `4`       |
| `align`     | `start` `center` `end` `stretch` `baseline`        | `stretch` |
| `justify`   | `start` `center` `end` `between` `around` `evenly` | `start`   |
| `wrap`      | `boolean`                                          | `false`   |

---

### Drawer

```tsx
<Drawer>
  <DrawerTrigger asChild><Button>Filters</Button></DrawerTrigger>
  <DrawerContent position="right" size="md">
    <DrawerHeader title="Filters" description="Narrow the list" />
    <DrawerBody>Your fields</DrawerBody>
    <DrawerFooter><Button>Show results</Button></DrawerFooter>
  </DrawerContent>
</Drawer>
```

### Dates and times

```tsx
<DatePicker format="dd/mm/yyyy" onChange={(date) => console.log(date)} />
<TimePicker use24Hour step={15} onChange={(time) => console.log(time)} />
<Calendar onChange={(date) => console.log(date)} />
```

### Slider

```tsx
const [volume, setVolume] = useState<number | [number, number]>(40);
const [price, setPrice] = useState<number | [number, number]>([20, 80]);

<Slider aria-label="Volume" value={volume} onChange={setVolume} showValue />
<Slider thumbLabels={["Lowest price", "Highest price"]} value={price} onChange={setPrice} formatValue={(v) => `£${v}`} />
```

### Toggle, Collapsible and ScrollArea

```tsx
const [style, setStyle] = useState<string | string[]>(["bold"]);

<ToggleGroup multiple aria-label="Text style" value={style} onValueChange={setStyle}>
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
</ToggleGroup>

<Collapsible>
  <CollapsibleTrigger>More details</CollapsibleTrigger>
  <CollapsibleContent>Hidden until asked for</CollapsibleContent>
</Collapsible>

<ScrollArea className="h-64">Long content</ScrollArea>
```

### AnimatedNumber, Hoverable and IconButton

```tsx
<AnimatedNumber value={1234} />

<Hoverable effect={["lift", "glow"]}>
  <Card>Reacts to the pointer</Card>
</Hoverable>

<IconButton aria-label="Search"><SearchIcon /></IconButton>
```

### Other components

| Component      | Import                                                                        | Notes                                              |
| -------------- | ----------------------------------------------------------------------------- | -------------------------------------------------- |
| `Accordion`    | `AccordionItem, AccordionTrigger, AccordionContent`                           | Radix-based, animated                              |
| `Avatar`       | `Avatar, AvatarImage, AvatarFallback`                                         | With image fallback                                |
| `Breadcrumbs`  | `Breadcrumbs`                                                                 | Accepts `items: { label, href? }[]`                |
| `Checkbox`     | `Checkbox`                                                                    | Controlled via `checked` + `onCheckedChange`       |
| `DropdownMenu` | `DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem`    | Radix-based                                        |
| `EmptyState`   | `EmptyState`                                                                  | Props: `title`, `description`, `icon`, `action`, `tone="error"` for failed loads |
| `Pagination`   | `Pagination`                                                                  | Props: `currentPage`, `totalPages`, `onPageChange` |
| `Popover`      | `Popover, PopoverTrigger, PopoverContent`                                     | Radix-based                                        |
| `Progress`     | `Progress`                                                                    | Accepts `value` (0 to 100)                            |
| `RadioGroup`   | `RadioGroup, RadioGroupItem`                                                  | Controlled via `value` + `onValueChange`           |
| `Separator`    | `Separator`                                                                   | Horizontal or vertical divider                     |
| `Switch`       | `Switch`                                                                      | Controlled via `checked` + `onCheckedChange`       |
| `Table`        | `Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption` | Standard table layout                              |
| `Tooltip`      | `TooltipProvider, Tooltip, TooltipTrigger, TooltipContent`                    | Wrap app in `TooltipProvider`                      |

---

## Dark Mode

Devign supports dark mode via a `.dark` class on the `<html>` element. Add or remove it to switch themes:

```tsx
// Toggle dark mode
document.documentElement.classList.toggle("dark");
```

A simple React hook to manage this:

```tsx
function useDarkMode() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const toggle = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark((prev) => !prev);
    localStorage.setItem("theme", isDark ? "light" : "dark");
  };

  // Restore on mount
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  return { isDark, toggle };
}

// Usage
function Header() {
  const { isDark, toggle } = useDarkMode();
  return (
    <Button variant="ghost" size="icon" onClick={toggle}>
      {isDark ? <Sun /> : <Moon />}
    </Button>
  );
}
```

Dark mode overrides the glass variables and all semantic tokens automatically: no extra setup needed.

---

## TypeScript

All components are fully typed. Props interfaces are exported:

```tsx
import type {
  ButtonProps,
  CardProps,
  InputProps,
  BadgeProps,
  StatCardProps,
  EmptyStateProps,
  PaginationProps,
  SkeletonProps,
} from "devign";
```

---

## Framework notes

| Framework                | Notes                                                                             |
| ------------------------ | --------------------------------------------------------------------------------- |
| **Vite**                 | Full support. See setup above.                                                    |
| **Next.js App Router**   | Install `@tailwindcss/postcss` instead of the Vite plugin. CSS setup is the same. See [Next.js](#nextjs-and-server-components). |
| **Next.js Pages Router** | Import styles in `_app.tsx`. Works without `"use client"`.                        |
| **Remix**                | Import styles in `root.tsx` links export.                                         |
| **Astro**                | Use inside `.tsx` components with `client:load` or `client:visible`.              |

---

## Fonts

Devign declares font tokens but **does not load fonts itself**: you choose the method that fits your project.

### Option A: Google Fonts

Add to your `index.html` `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,900;1,400&display=swap"
  rel="stylesheet"
/>
```

### Option B: Fontsource (self-hosted, no CDN)

```bash
npm install @fontsource/poppins
```

Then in your app entry file:

```ts
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
```

### Option C: Bring your own font

Override the CSS token in your stylesheet (after importing Devign styles):

```css
:root {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Fira Code", ui-monospace, monospace;
}
```

---

## Try your colours

Every page of [devign.gr8qm.com](https://devign.gr8qm.com) has a **Theme** panel. Change the colours, corners or blur, watch every component follow, then copy the CSS into your project. The [Builder](https://devign.gr8qm.com/builder) puts components together and gives you the code.

---

## Animated Icons with itshover

Devign pairs well with [itshover.com](https://itshover.com): a library of 186+ animated React icon components built on `motion/react` (which Devign already includes).

### Install an icon

```bash
npx shadcn@latest add https://itshover.com/r/heart.json
```

### Use with Devign components

```tsx
import HeartIcon from "@/icons/heart-icon";
import { Button, Card, CardContent, EmptyState } from "devign";

// Animated icon in a button
<Button leftIcon={<HeartIcon className="h-4 w-4" />}>Like</Button>

// Animated icon in an empty state
<EmptyState
  icon={<RocketIcon className="h-12 w-12" />}
  title="No projects yet"
  description="Create your first project to get started."
  action={{ label: "Create Project", onClick: () => {} }}
/>

// Animated icon in a card
<Card hover>
  <CardContent className="flex items-center gap-3 p-4">
    <SparklesIcon className="h-5 w-5 text-accent" />
    <span>Featured item</span>
  </CardContent>
</Card>
```

Browse all available icons at [itshover.com/icons](https://itshover.com/icons).

---

## Migration from yems-ui

Devign is the successor to `yems-ui`. The API is **100% backward compatible**: all component names, props, and exports are identical.

### Steps to migrate

1. **Swap the package:**

```bash
npm uninstall yems-ui
npm install https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz
```

2. **Find and replace imports** in your codebase:

```diff
- import { Button, Card } from "yems-ui";
+ import { Button, Card } from "devign";
```

3. **Update your CSS:**

```diff
- @source "../node_modules/yems-ui/dist";
- @import "yems-ui/styles.css";
+ @import "devign/theme.css";
```

That's it. No component changes, no prop changes, no breaking changes.

---

## License

MIT © [Yemi Ogundairo](https://github.com/SodiqOgundairo)
