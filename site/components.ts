/**
 * What each component page says. Props come from the source and code comes from
 * the files in ./examples, so neither is written here.
 */

export interface ExampleInfo {
  id: string;
  title: string;
  note?: string;
  live?: boolean;
  wide?: boolean;
}

export interface ComponentPage {
  slug: string;
  title: string;
  /** One line: what it is for. */
  about: string;
  /** Files in src/components this page covers. */
  files: string[];
  examples: ExampleInfo[];
  /** When to use something else. */
  instead?: Array<{ when: string; use: string }>;
  keys?: Array<[keys: string, does: string]>;
  /** Other words people search for. */
  aka?: string;
}

type Extra = Partial<Pick<ComponentPage, "files" | "instead" | "keys" | "aka">>;
type Ex = [id: string, title: string, note?: string, flags?: "live" | "wide"];

const page = (slug: string, title: string, about: string, examples: Ex[], extra: Extra = {}): ComponentPage => ({
  slug,
  title,
  about,
  files: [slug],
  examples: examples.map(([id, t, note, flag]) => ({ id, title: t, note, live: flag === "live", wide: flag === "wide" })),
  ...extra,
});

const OPEN_LIST: ComponentPage["keys"] = [
  ["Enter or Space", "Opens it"],
  ["Up and Down", "Moves through the items"],
  ["Home and End", "First and last item"],
  ["Letters", "Jumps to a match"],
  ["Esc", "Closes it"],
];
const DIALOG: ComponentPage["keys"] = [
  ["Tab", "Moves inside it. Focus cannot leave"],
  ["Esc", "Closes it, and focus goes back to what opened it"],
];
const CALENDAR: ComponentPage["keys"] = [
  ["Arrows", "Previous or next day, and week"],
  ["Home and End", "Start and end of the week"],
  ["Page Up and Page Down", "Previous and next month"],
  ["Shift with Page Up or Page Down", "Previous and next year"],
  ["Enter or Space", "Chooses the day"],
];

export const GROUPS: Array<{ title: string; pages: ComponentPage[] }> = [
  {
    title: "Actions",
    pages: [
      page("button", "Button", "Starts an action, or takes you somewhere when it wraps a link.", [
        ["basic", "Variants", "Use one primary button per view. The rest support it."],
        ["sizes", "Sizes and icons"],
        ["loading", "Loading", "Keeps its width and blocks a second press while the work runs."],
        ["link", "As a link", "`asChild` gives the look to your own element, including a router's link."],
        ["icon", "Icon only", "`IconButton` insists on an `aria-label`, so it always has a name."],
      ], { keys: [["Enter or Space", "Presses it"]], aka: "iconbutton cta link" }),
      page("copy-button", "Copy button", "Copies text and says so.", [
        ["basic", "Button"],
        ["value", "Next to a value"],
      ], { aka: "clipboard copyablevalue" }),
      page("toggle", "Toggle", "A button that stays on or off, alone or in a group.", [
        ["basic", "One toggle"],
        ["group", "Group", "Pass `multiple` when more than one can be on."],
      ], { instead: [{ when: "Turning a setting on or off", use: "switch" }, { when: "Choosing one view", use: "segmented-control" }], keys: [["Enter or Space", "Turns it on or off"]], aka: "togglegroup pressed toolbar" }),
      page("dropdown-menu", "Dropdown menu", "A list of actions behind one button.", [
        ["basic", "Actions"],
        ["choices", "With choices"],
      ], { instead: [{ when: "Picking a value in a form", use: "select" }], keys: OPEN_LIST, aka: "menu actions kebab" }),
      page("context-menu", "Context menu", "Actions on right click, or a long press on touch.", [["basic", "On an area", "Offer the same actions somewhere visible too. Many people never right click."]], { keys: [["Shift with F10", "Opens it"], ...OPEN_LIST!.slice(1)], aka: "right click menu" }),
    ],
  },
  {
    title: "Typing",
    pages: [
      page("input", "Input", "Text fields, long text, and the label, hint and error around them.", [
        ["field", "In a form", "`FormField` gives the field its id and ties the label, hint and error to it."],
        ["addons", "Icons and add-ons"],
        ["variants", "Variants"],
        ["textarea", "Long text"],
      ], { aka: "textarea label formfield text field form" }),
      page("search-input", "Search input", "A search box with its own clear button.", [["basic", "Filter a list"]], { keys: [["Esc", "Clears it"]], aka: "find filter" }),
      page("password-input", "Password input", "A password field people can check before they send it.", [["basic", "New password"]], { aka: "secret show hide" }),
      page("number-input", "Number input", "A small whole number with minus and plus.", [["basic", "Quantity"]], { instead: [{ when: "Money", use: "currency-input" }, { when: "A rough amount in a range", use: "slider" }], keys: [["Up and Down", "One step up or down"]], aka: "stepper quantity spinner" }),
      page("currency-input", "Currency input", "Money, written the way the locale writes it.", [["basic", "Two currencies"]], { aka: "money price amount" }),
      page("phone-input", "Phone input", "A phone number from any country, saved in one form you can dial.", [
        ["basic", "Any country"],
        ["countries", "A few countries"],
      ], { keys: [["Enter or Space on the code", "Opens the countries"], ["Up and Down", "Moves through them"]], aka: "telephone mobile country code tel e164 phonefield" }),
      page("input-otp", "Code input", "One-time codes. Paste and autofill both work.", [
        ["basic", "Six digits"],
        ["error", "With an error"],
      ], { aka: "otp pin verification inputotp" }),
      page("tags-input", "Tags input", "A list of short values the person types.", [["basic", "Topics"]], { instead: [{ when: "Choosing from a known list", use: "combobox" }], keys: [["Enter or comma", "Adds what you typed"], ["Backspace in an empty field", "Removes the last one"]], aka: "chips tokens" }),
      page("file-dropzone", "File dropzone", "Choose files or drop them. Checks type, size and count.", [["basic", "Images and PDFs"]], { aka: "upload attachment drag" }),
    ],
  },
  {
    title: "Choosing",
    pages: [
      page("checkbox", "Checkbox", "Any number of choices, or a single yes.", [
        ["field", "With its text"],
        ["group", "Group", "The top box shows a dash when only some are ticked."],
        ["bare", "On its own", "Give it a name with `aria-label`."],
      ], { files: ["checkbox", "choice-field"], keys: [["Space", "Ticks or clears it"]], aka: "checkboxfield checkboxgroup tick" }),
      page("radio-group", "Radio group", "One choice from a short list, all in view.", [
        ["basic", "Plain"],
        ["cards", "Cards", "For options that need a line of explanation or a price."],
      ], { files: ["radio-group", "radio-card"], keys: [["Arrows", "Moves and chooses"], ["Tab", "In and out of the group"]], aka: "radiocard options" }),
      page("switch", "Switch", "Turns a setting on or off straight away.", [["field", "Settings"], ["bare", "On its own"]], { instead: [{ when: "It only counts after Save", use: "checkbox" }], keys: [["Space", "Turns it on or off"]], aka: "switchfield toggle setting" }),
      page("segmented-control", "Segmented control", "One choice from two to five short options.", [
        ["basic", "Period"],
        ["icons", "Icons and full width"],
      ], { instead: [{ when: "Each option shows a different panel", use: "tabs" }], keys: [["Arrows", "Moves and chooses"]], aka: "button group toggle" }),
      page("select", "Select", "One choice from a list that opens.", [
        ["basic", "In a form"],
        ["groups", "Groups"],
      ], { instead: [{ when: "The list is long or needs search", use: "combobox" }, { when: "There are only a few options", use: "radio-group" }], keys: OPEN_LIST, aka: "dropdown picker" }),
      page("combobox", "Combobox", "A select you can search, for one choice or many.", [
        ["basic", "Search"],
        ["multiple", "Many choices"],
        ["rich", "Descriptions, icons and clear", "`keywords` finds an option by words it does not show."],
        ["remote", "Results from a server"],
      ], { keys: [["Up and Down", "Moves through the matches"], ["Enter", "Chooses one"], ["Esc", "Closes it"]], aka: "autocomplete multiselect typeahead" }),
      page("slider", "Slider", "A value, or a range, where close is good enough.", [
        ["basic", "One value"],
        ["range", "Range"],
      ], { instead: [{ when: "The exact number matters", use: "number-input" }], keys: [["Arrows", "One step"], ["Page Up and Page Down", "Ten steps"], ["Home and End", "Lowest and highest"]], aka: "range" }),
    ],
  },
  {
    title: "Dates and times",
    pages: [
      page("calendar", "Calendar", "A month on the page. Press the month name to jump by month or year.", [
        ["basic", "Pick a day", undefined, "live"],
        ["limits", "Limits", "Days outside the limits cannot be chosen, by mouse or by keyboard.", "live"],
      ], { keys: CALENDAR, aka: "month day" }),
      page("date-picker", "Date picker", "One day, from a calendar that opens.", [["basic", "In a form"], ["birthday", "Dates long ago", "`defaultView=\"years\"` starts on the years, so nobody clicks back 400 months."]], { keys: CALENDAR, aka: "calendar birthday" }),
      page("date-range-picker", "Date range picker", "A first and a last day, with shortcuts for the usual ones.", [["basic", "With shortcuts"]], { keys: CALENDAR, aka: "period from to" }),
      page("time-picker", "Time picker", "A time, in steps you choose.", [["basic", "12 and 24 hour"]], { keys: [["Up and Down", "Changes the hour or minute"], ["Left and Right", "Switches between the lists"], ["Enter or Esc", "Closes it"]], aka: "clock hour" }),
      page("date-time-picker", "Date and time picker", "A day and a time that give you one `Date`.", [["basic", "Appointment"]], { keys: CALENDAR, aka: "datetime appointment schedule" }),
    ],
  },
  {
    title: "On top of the page",
    pages: [
      page("dialog", "Dialog", "A task that needs the person's full attention for a moment.", [
        ["basic", "With a form"],
        ["position", "Position and size"],
        ["unsaved", "Unsaved changes", "While `dirty` is true, closing asks first. Close it yourself after a save, not with `DialogClose`. Drawer has it too."],
      ], { instead: [{ when: "Asking “are you sure?”", use: "confirm-dialog" }, { when: "A long form, or something to compare with the page", use: "drawer" }], keys: DIALOG, aka: "modal popup" }),
      page("confirm-dialog", "Confirm dialog", "Asks before something serious, then waits for it to finish.", [
        ["basic", "Delete", "It stays open and locked until your promise settles. If it fails, it says so and lets them retry."],
        ["typed", "Type to confirm"],
      ], { keys: [["Tab", "Moves between the buttons. Cancel has focus first"], ["Esc", "Cancels"]], aka: "are you sure delete" }),
      page("alert-dialog", "Alert dialog", "The parts behind the confirm dialog, for a layout of your own.", [["basic", "Unsaved changes"]], { instead: [{ when: "The usual question with two buttons", use: "confirm-dialog" }], keys: DIALOG, aka: "alertdialog modal" }),
      page("drawer", "Drawer", "A panel from any edge, with the page still in sight.", [
        ["basic", "Filters"],
        ["sides", "Other edges"],
      ], { keys: DIALOG, aka: "sheet sidebar panel" }),
      page("popover", "Popover", "Small extra content next to what opened it.", [["basic", "Quick edit"]], { keys: DIALOG, aka: "popup" }),
      page("tooltip", "Tooltip", "Names a control on hover or focus.", [["basic", "Icon buttons"]], { instead: [{ when: "Explaining something, or on touch", use: "info-tip" }], keys: [["Tab", "Shows it when the control has focus"], ["Esc", "Hides it"]], aka: "hint title" }),
      page("info-tip", "Info tip", "A short explanation that opens on press, so it works on touch.", [["basic", "Beside a label"]], { keys: [["Enter or Space", "Opens it"], ["Esc", "Closes it"]], aka: "help toggletip question" }),
      page("hover-card", "Hover card", "A preview of what a link leads to.", [["basic", "Person"]], { aka: "preview profile" }),
    ],
  },
  {
    title: "Feedback",
    pages: [
      page("alert", "Alert", "A message that stays in the page.", [
        ["basic", "Kinds", "Only errors interrupt a screen reader."],
        ["dismiss", "Can be dismissed"],
      ], { instead: [{ when: "Saying something just worked", use: "toast" }], aka: "banner notice message" }),
      page("toast", "Toast", "A short message that leaves by itself.", [["basic", "After an action", "Put one `<Toaster />` near the root of your app."]], { files: ["toast", "toaster"], instead: [{ when: "They must see it or act on it", use: "alert" }], keys: [["F8", "Moves to the messages"]], aka: "toaster snackbar notification usetoast" }),
      page("progress", "Progress", "How much is done, when you know.", [["basic", "Upload"]], { instead: [{ when: "You do not know how long", use: "spinner" }], aka: "bar loading" }),
      page("spinner", "Spinner", "Something is happening, for an unknown time.", [["basic", "Sizes"], ["overlay", "Over content"]], { instead: [{ when: "Content is loading into a known layout", use: "skeleton" }], aka: "loadingoverlay loader" }),
      page("skeleton", "Skeleton", "The shape of content before it arrives, so nothing jumps.", [["basic", "A list"]], { aka: "placeholder loading shimmer" }),
      page("empty-state", "Empty state", "What to show when there is nothing yet, and what to do about it.", [["basic", "With an action"], ["error", "When loading failed"], ["plain", "Inside a panel"]], { aka: "blank zero no results" }),
    ],
  },
  {
    title: "Showing things",
    pages: [
      page("card", "Card", "Groups things that belong together.", [
        ["basic", "Parts"],
        ["variants", "Variants"],
        ["stat", "Figures"],
      ], { aka: "statcard panel box" }),
      page("table", "Table", "Rows and columns, with sorting and fixed columns.", [
        ["basic", "Basic", undefined, "wide"],
        ["sortable", "Sorting", "`useSortable` keeps the order. Spread its props onto a heading.", "wide"],
        ["sticky", "Fixed column", "Scroll sideways: the name stays.", "wide"],
      ], { keys: [["Enter or Space", "Sorts by a heading"], ["Arrows", "Scroll the table when it overflows"]], aka: "grid data usesortable" }),
      page("detail-list", "Detail list", "Labels with their values.", [["basic", "Account", undefined, "wide"]], { aka: "description definition key value" }),
      page("badge", "Badge", "A short status or count.", [
        ["basic", "Solid, soft and outline"],
        ["status", "Status"],
      ], { aka: "tag pill label statusbadge" }),
      page("avatar", "Avatar", "A person's picture, or their initials.", [["basic", "One person"], ["group", "Several people"]], { files: ["avatar", "avatar-group"], aka: "avatargroup profile user" }),
      page("animated-number", "Animated number", "A figure that counts to its new value.", [["basic", "Counter"]], { aka: "count up ticker" }),
    ],
  },
  {
    title: "Getting around",
    pages: [
      page("tabs", "Tabs", "Switches between panels in the same place.", [["basic", "Account"]], { instead: [{ when: "Choosing a value, not a panel", use: "segmented-control" }], keys: [["Left and Right", "Previous and next tab"], ["Home and End", "First and last tab"]], aka: "panels" }),
      page("breadcrumbs", "Breadcrumbs", "Where this page sits, and the way back up.", [["basic", "Three levels"]], { aka: "path trail" }),
      page("pagination", "Pagination", "Moves through pages of results.", [["basic", "Results"]], { aka: "pages next previous" }),
      page("stepper", "Stepper", "Progress through a few named steps.", [
        ["basic", "Checkout", "Finished steps can be pressed to go back.", "wide"],
        ["vertical", "Vertical"],
      ], { aka: "wizard steps timeline" }),
      page("accordion", "Accordion", "Questions or sections that open one under another.", [["basic", "Questions", undefined, "wide"], ["plain", "Plain", undefined, "wide"]], { keys: [["Enter or Space", "Opens or closes a section"], ["Up and Down", "Moves between headings"]], aka: "faq expand" }),
      page("collapsible", "Collapsible", "One section that opens and closes.", [["basic", "More options"]], { keys: [["Enter or Space", "Opens or closes it"]], aka: "expand disclosure" }),
    ],
  },
  {
    title: "Layout and text",
    pages: [
      page("layout", "Layout", "Container, Stack, Grid and Divider, for spacing without extra classes.", [
        ["stack", "Stack"],
        ["grid", "Grid", undefined, "wide"],
        ["divider", "Divider", undefined, "wide"],
      ], { aka: "container stack grid divider flex" }),
      page("separator", "Separator", "A thin line between things.", [["basic", "Both ways"]], { aka: "line rule hr" }),
      page("scroll-area", "Scroll area", "A box that scrolls by mouse, touch or keyboard.", [["basic", "Long list"]], { keys: [["Arrows", "Scroll when it has focus"]], aka: "overflow scrollbar" }),
      page("typography", "Typography", "Heading, Text, Lead, Code and Blockquote.", [["headings", "Headings"], ["text", "Text"]], { aka: "heading text code lead blockquote" }),
      page("kbd", "Keyboard keys", "Shows a key or a shortcut.", [["basic", "Shortcuts"]], { aka: "kbd shortcut" }),
      page("visually-hidden", "Visually hidden", "Text for screen readers only.", [["basic", "Extra words"]], { aka: "sr-only accessibility" }),
      page("hoverable", "Hoverable", "Pointer effects for anything you wrap.", [["basic", "Effects"]], { aka: "hover lift tilt glow" }),
    ],
  },
];

export const PAGES = GROUPS.flatMap((g) => g.pages);
export const findPage = (slug: string) => PAGES.find((p) => p.slug === slug);
