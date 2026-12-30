/** What the builder can add, and which props it lets you change. */

export type Value = string | number | boolean;

export type Field =
  | { type: "select"; label: string; options: Array<string | number> }
  | { type: "number"; label: string; min: number; max: number }
  | { type: "boolean"; label: string }
  | { type: "text"; label: string };

export interface Definition {
  group?: "Layout" | "Content" | "Forms" | "Feedback";
  label: string;
  props?: Record<string, Value>;
  fields?: Record<string, Field>;
  /** Text inside it, if it holds text. */
  text?: string;
  /** Parts it starts with. */
  parts?: string[];
  /** Holds other components. */
  holds?: boolean;
  /** Where new components go when this one is selected. */
  into?: string;
}

const select = (label: string, ...options: Array<string | number>): Field => ({ type: "select", label, options });
const number = (label: string, min: number, max: number): Field => ({ type: "number", label, min, max });
const boolean = (label: string): Field => ({ type: "boolean", label });
const text = (label: string): Field => ({ type: "text", label });

export const REGISTRY: Record<string, Definition> = {
  Stack: {
    group: "Layout", label: "Stack", holds: true, props: { direction: "col", gap: 4 },
    fields: { direction: select("Direction", "col", "row"), gap: select("Gap", 0, 1, 2, 3, 4, 6, 8, 10, 12), align: select("Align", "start", "center", "end", "stretch"), justify: select("Justify", "start", "center", "end", "between"), wrap: boolean("Wrap") },
  },
  Grid: {
    group: "Layout", label: "Grid", holds: true, props: { cols: 2, gap: 4 },
    fields: { cols: select("Columns", 1, 2, 3, 4), mdCols: select("Columns, medium", 1, 2, 3, 4), gap: select("Gap", 2, 4, 6, 8) },
  },
  Separator: { group: "Layout", label: "Separator" },
  Card: {
    group: "Content", label: "Card", parts: ["CardHeader", "CardContent"], into: "CardContent", props: { variant: "solid" },
    fields: { variant: select("Variant", "glass", "solid", "flat", "outline", "ghost"), radius: select("Corners", "none", "sm", "md", "lg", "xl", "2xl"), shadow: select("Shadow", "none", "sm", "md", "lg") },
  },
  CardHeader: { label: "Card header", parts: ["CardTitle", "CardDescription"], holds: true },
  CardTitle: { label: "Card title", text: "Card title" },
  CardDescription: { label: "Card description", text: "A short description" },
  CardContent: { label: "Card content", holds: true, fields: { padding: select("Padding", "none", "sm", "md", "lg") } },
  Heading: {
    group: "Content", label: "Heading", text: "A heading", props: { as: "h2", size: "2xl" },
    fields: { as: select("Level", "h1", "h2", "h3", "h4"), size: select("Size", "md", "lg", "xl", "2xl", "3xl", "4xl"), weight: select("Weight", "normal", "medium", "semibold", "bold"), align: select("Align", "left", "center", "right") },
  },
  Text: {
    group: "Content", label: "Text", text: "Some text",
    fields: { size: select("Size", "xs", "sm", "md", "lg", "xl"), variant: select("Colour", "default", "muted", "primary", "success", "warning", "error"), weight: select("Weight", "normal", "medium", "semibold", "bold") },
  },
  Badge: {
    group: "Content", label: "Badge", text: "New", props: { variant: "soft-primary" },
    fields: { variant: select("Variant", "default", "primary", "secondary", "accent", "success", "warning", "error", "soft-primary", "soft-success", "soft-warning", "soft-error", "outline-primary"), size: select("Size", "sm", "default", "lg"), dot: boolean("Dot") },
  },
  Button: {
    group: "Forms", label: "Button", text: "Save changes", props: { variant: "primary" },
    fields: { variant: select("Variant", "primary", "secondary", "accent", "outline", "outline-primary", "ghost", "destructive", "link"), size: select("Size", "sm", "default", "lg", "xl"), disabled: boolean("Disabled") },
  },
  FormField: {
    group: "Forms", label: "Form field", parts: ["Input"], props: { label: "Email" },
    fields: { label: text("Label"), hint: text("Hint"), error: text("Error"), required: boolean("Required") },
  },
  Input: {
    label: "Input",
    fields: { placeholder: text("Placeholder"), variant: select("Variant", "default", "filled", "ghost"), inputSize: select("Size", "sm", "default", "lg") },
  },
  CheckboxField: { group: "Forms", label: "Checkbox", props: { label: "Email me the news" }, fields: { label: text("Label"), description: text("Description") } },
  SwitchField: { group: "Forms", label: "Switch", props: { label: "Dark mode" }, fields: { label: text("Label"), description: text("Description") } },
  NumberInput: { group: "Forms", label: "Number input", props: { "aria-label": "Amount", min: 0, max: 10 }, fields: { "aria-label": text("Name"), min: number("Min", 0, 999), max: number("Max", 1, 999) } },
  Alert: {
    group: "Feedback", label: "Alert", parts: ["AlertTitle", "AlertDescription"], props: { variant: "info" },
    fields: { variant: select("Variant", "default", "info", "success", "warning", "error") },
  },
  AlertTitle: { label: "Alert title", text: "Something to know" },
  AlertDescription: { label: "Alert description", text: "And what to do about it." },
  Progress: { group: "Feedback", label: "Progress", props: { value: 60, "aria-label": "Progress" }, fields: { value: number("Value", 0, 100) } },
  Spinner: { group: "Feedback", label: "Spinner", fields: { size: select("Size", "xs", "sm", "md", "lg", "xl"), variant: select("Colour", "primary", "secondary", "accent", "muted") } },
};

export const PALETTE = (["Layout", "Content", "Forms", "Feedback"] as const).map((group) => ({
  group,
  types: Object.keys(REGISTRY).filter((type) => REGISTRY[type].group === group),
}));
