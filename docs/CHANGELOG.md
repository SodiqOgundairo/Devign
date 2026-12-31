# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.3.0] - 2026-12-31

No API was removed or renamed.

### Worth checking when you upgrade

- **Fields no longer grow on focus**, and icons inside them stay still.
- **Buttons, tabs, toggles, cards and avatars** settle without bouncing past their size.
- `libphonenumber-js` is a new dependency. Only `PhoneInput` loads it, after the page has loaded.

### Added

- `PhoneInput`: country code and number in one field. Takes local and pasted international numbers, checks them for the country and gives you the international form.
- Combobox options take `description`, `icon` and `keywords`. `clearable` adds a clear button.
- `dirty` on Dialog and Drawer: closing asks before throwing away changes, and so does reloading the page. `unsavedText` changes the wording.
- `tone="error"` on EmptyState, and its `description` takes any content.
- `wrapperClassName` on Input, Textarea, SearchInput and PasswordInput, for a field that is not full width.
- `zIndex` on AlertDialogContent.

### Fixed

- Clearing a date, time or range picker keeps keyboard focus on the field.
- The Combobox search box no longer makes iPhones zoom in.

## [3.2.0] - 2026-12-30

No API was removed or renamed.

### Worth checking when you upgrade

- **Your own Tailwind classes now win** over Devign's, including responsive ones (`md:p-10`). If you added `!important` or `max-md:` to get round this, you can take it out. A class that used to be ignored will start to apply.
- **Stacking works.** The `z-*` classes were never generated, so overlays had no z-index. They now use the tokens: overlay, dialog and drawer 200, popover 300, toast 400, tooltip 500. Check any z-index you set by hand around them.
- **Dialogs, menus and popovers animate** open and closed. Those classes were missing too.
- **Toggle** reports `aria-pressed` on a button. It was a switch, so tests that look for `role="switch"` need updating.
- **Alert** has `role="alert"` for errors only. Pass `role` to change it.
- **Toasts**: up to three show at once, and dismissed ones are removed.

### Added

- `SegmentedControl`, `RadioCard`, `CheckboxField`, `SwitchField`, `CheckboxGroup`, `SearchInput`, `PasswordInput`, `CurrencyInput`, `InputOTP`, `TagsInput`, `DateRangePicker`, `FileDropzone`, `AlertDialog`, `ConfirmDialog`, `ContextMenu`, `HoverCard`, `InfoTip`, `Stepper`, `DetailList`, `CopyButton`, `CopyableValue`, `VisuallyHidden`.
- `devign/theme.css`: one import for Tailwind v4 apps, replacing `@source` plus `devign/styles.css`. The old setup still works.
- `devign/utils` and `devign/variants`: `cn`, `buttonVariants` and `badgeVariants` for server components.
- `DevignProvider` to switch `animated` off across an app.
- `FormField` gives its control an id, hint, error and required state. `htmlFor` is now optional.
- Calendar and pickers: month and year views, full keyboard support, `defaultView`.
- `onClear` and `name` on DatePicker and TimePicker, `name` on Combobox and Slider, and `id`, `ref` and `aria-*` on all picker triggers.
- `variant="plain"` on Accordion items and EmptyState. EmptyState `action` takes any element.
- `sticky="left" | "right"` on table cells, `as` on AlertTitle, `formatValue` and `thumbLabels` on Slider, `style` on Button.
- `-ink` tokens: readable text versions of each brand and state colour, derived from your own. Pale brand colours are darkened until they read on a light page.

### Fixed

- `npx devign init` wrote six out-of-date values, which made text paler and borders fainter. If you have a generated file, delete the lines you did not change.
- The brand-tinted shadows follow your own primary and accent colours. They stayed purple and gold.
- Primary and secondary outline buttons keep a visible border in dark mode.
- Tables and `ScrollArea` can be scrolled by keyboard.
- `Button asChild` styles its child. The classes went to an internal fragment.
- Components work in the Next.js App Router without a client wrapper.
- `cn` keeps Devign's own shadow classes.
- `prefers-reduced-motion` is followed everywhere.
- Code text uses the system code font in Chrome on a Mac, not Courier.
- `CollapsibleTrigger` shows a focus ring. The time button in DateTimePicker is named by what it shows.
- Contrast: soft and outline badges, alerts, links, error text, the success badge, the highlighted row in menus, the off state of Switch, and the Progress and Slider tracks.
- Slider: keyboard support, accessible names, touch dragging, and steps counted from `min`.
- NumberInput can be emptied while typing and clamps when you leave it.
- Input no longer points at a description that does not exist, and calls your `onFocus` and `onBlur`.
- Combobox works by keyboard without search and skips disabled options.
- Dialogs scroll when taller than the screen. Tooltips are no longer clipped by their container.
- Layout classes on `TabsContent` (`space-y-8`, `grid`) reach its children.
- AnimatedNumber renders the same on the server and in the browser when reduced motion is on, and no longer flashes decimals. Skeleton sizes work for any value. Checkbox shows its mixed state. A badge on an IconButton is no longer cut off.

## [3.1.0] - 2026-06-15

### Added

- **Combobox**: searchable / type-ahead select with multi-select, async `onSearch`, grouped options, and a custom-trigger escape hatch.
- **DateTimePicker**: combined date and time selection bound to a single `Date`, with date-format and 12/24-hour control.
- **Table sorting**: a `useSortable` hook, `sortable` / `sortDirection` / `onSort` props on `TableHead`, a `sticky` prop on `TableHeader`, and a `containerClassName` on `Table` for height-constrained scroll containers.
- `Card` and `StatCard` gain `radius` and `shadow` props.
- `Dialog` gains a `size` preset (`sm` to `full`) and a `zIndex` override.
- Z-index design tokens (`--z-overlay`, `--z-popover`, `--z-dialog`, `--z-drawer`, `--z-tooltip`); overlay components use them instead of a hardcoded `z-50`.
- Per-component subpath exports (e.g. `import { Button } from "devign/button"`) and `"sideEffects": false` for tree-shaking.
- Compiled stylesheet shipped at `dist/index.css` so the `devign/styles.css` export resolves; new `build:css` step.
- `docs/THEMING.md` documenting the full design-token contract.

### Changed

- Documentation files (`CHANGELOG`, `CONTRIBUTING`, `SECURITY`) moved into `docs/`.

## [3.0.0] - 2026-03-20

### Added

- New components: `Calendar`, `DatePicker`, `TimePicker`, `Drawer`, `Slider`, `Toggle`, `Collapsible`, `ScrollArea`, `AnimatedNumber`, and `Hoverable`.

## [2.3.0] - 2026-03-09

### Added

- **CLI theme generator**: run `npx devign init` to generate a fully commented theme file (`src/devign.css`) with every design token ready to customize
- Auto-generated CSS file output with `--dir` flag for custom output directories
- CSS file auto-generation support

## [2.1.0] - 2026-03-09

### Changed

- **Renamed from yems-ui to devign**: all imports, docs, and tooling updated
- Full backward compatibility: all component names, props, and exports are identical
- Updated all internal path aliases from `@yems-ui/core` to `@devign/core`
- Updated Figma plugin branding to Devign Design System
- Updated demo app references

### Migration

Simply swap your imports from `"yems-ui"` to `"devign"`, no other changes needed.

## [2.0.0]

### Added

- Typography components: `Heading`, `Text`, `Code`, `Lead`, `Blockquote`
- Layout primitives: `Container`, `Stack`, `Grid`, `Divider`
- `Spinner` and `LoadingOverlay` components
- `Kbd` and `Shortcut` components
- `AvatarGroup` component
- `NumberInput` component
- `EmptyState` component
- `StatCard` component
- Figma plugin for importing the design system

## [1.0.0]

### Added

- Initial release of the component library
- 25+ React components with TypeScript support
- Glassmorphism design system with Tailwind CSS v4
- Premium animations using Motion.dev
- Full accessibility support via Radix UI primitives
- Dark/Light mode support with CSS variables
- Brand color system with semantic tokens

### Components Included

- Accordion
- Alert
- Avatar
- Badge
- Breadcrumbs
- Button
- Card
- Checkbox
- Dialog
- Dropdown Menu
- Input & Textarea
- Pagination
- Popover
- Progress
- Radio Group
- Select
- Separator
- Skeleton
- Switch
- Table
- Tabs
- Toast & Toaster
- Tooltip

### Features

- Tree-shakeable imports
- ESM & CommonJS support
- Full TypeScript declarations
- Optimized for bundle size
- Cross-framework compatible (Next.js, Vite, Remix, Astro)
- Mobile-friendly components

---

## Versioning

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes
