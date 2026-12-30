/** The visitor's own theme. Kept on this device and applied to every page. */

export const DEFAULTS = {
  "--brand-500": "#5000ab",
  "--brand-900": "#1c0636",
  "--accent-500": "#e3b23c",
  "--accent-700": "#bb4d00",
  "--radius": "12px",
  "--glass-blur": "16px",
} as const;

export type Token = keyof typeof DEFAULTS;
export type Tokens = Partial<Record<Token, string>>;
export type Mode = "light" | "dark";

export const STORE = "devign-theme";

export const PRESETS: Array<{ name: string; tokens: Tokens }> = [
  { name: "Devign", tokens: {} },
  { name: "Ocean", tokens: { "--brand-500": "#0369a1", "--brand-900": "#0c4a6e", "--accent-500": "#22c3dd", "--accent-700": "#0e7490" } },
  { name: "Forest", tokens: { "--brand-500": "#15703a", "--brand-900": "#14432a", "--accent-500": "#d9a514", "--accent-700": "#a14f0b" } },
  { name: "Rose", tokens: { "--brand-500": "#be123c", "--brand-900": "#4c0519", "--accent-500": "#fb923c", "--accent-700": "#b93a0b" } },
  { name: "Slate", tokens: { "--brand-500": "#475569", "--brand-900": "#0f172a", "--accent-500": "#a3b3c9", "--accent-700": "#5b6b82" } },
];

const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value);

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const LIGHT = "#fafafa";
const DARK = "#121212";
const TEXT_ON: Array<[Token, string, string]> = [
  ["--brand-500", "--color-primary-foreground", LIGHT],
  ["--brand-900", "--color-secondary-foreground", LIGHT],
  ["--accent-500", "--color-accent-foreground", DARK],
  ["--accent-700", "--color-ember-foreground", LIGHT],
];

/** Changed tokens only, plus readable text for any colour that needs it. */
export function toVariables(tokens: Tokens): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, value] of Object.entries(tokens) as Array<[Token, string]>) {
    if (value && value.toLowerCase() !== DEFAULTS[name]) out[name] = value;
  }
  for (const [colour, text, usual] of TEXT_ON) {
    const value = out[colour];
    if (!value || !isHex(value)) continue;
    const better = contrast(value, LIGHT) >= contrast(value, DARK) ? LIGHT : DARK;
    if (contrast(value, usual) < 4.5 && better !== usual) out[text] = better;
  }
  return out;
}

export function toCss(tokens: Tokens) {
  const lines = Object.entries(toVariables(tokens)).map(([k, v]) => `  ${k}: ${v};`);
  return lines.length ? `:root {\n${lines.join("\n")}\n}` : "";
}

export interface Saved {
  mode?: Mode;
  tokens?: Tokens;
  /** What the page sets before it paints. */
  vars?: Record<string, string>;
}

export function read(): Saved {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "{}") as Saved;
  } catch {
    return {};
  }
}

export function apply(next: Saved) {
  const root = document.documentElement;
  const vars = toVariables(next.tokens ?? {});
  for (const name of Object.keys(read().vars ?? {})) if (!(name in vars)) root.style.removeProperty(name);
  for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
  if (next.mode) root.classList.toggle("dark", next.mode === "dark");
  try {
    localStorage.setItem(STORE, JSON.stringify({ ...next, vars }));
  } catch {
    // Private browsing: the theme lasts for this page only.
  }
}

export { isHex };
