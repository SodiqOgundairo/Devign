import { useEffect, useId, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  CopyButton,
  Input,
  Slider,
  cn,
} from "devign";
import { DEFAULTS, PRESETS, apply, isHex, read, toCss, type Token, type Tokens } from "../theme";

const CHANGED = "devign-theme-change";

/** The visitor's theme, shared by every control on the page. */
export function useTheme() {
  const [tokens, setTokens] = useState<Tokens>({});

  useEffect(() => {
    const sync = () => setTokens(read().tokens ?? {});
    sync();
    window.addEventListener(CHANGED, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGED, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const save = (next: Tokens) => {
    apply({ ...read(), tokens: next });
    window.dispatchEvent(new Event(CHANGED));
  };
  return { tokens, save };
}

export function PresetPicker({ className }: { className?: string }) {
  const { tokens, save } = useTheme();
  const { "--radius": radius, "--glass-blur": blur, ...colours } = tokens;
  const shape = { ...(radius && { "--radius": radius }), ...(blur && { "--glass-blur": blur }) };
  const same = (preset: Tokens) => {
    const names = new Set([...Object.keys(preset), ...Object.keys(colours)]) as Set<Token>;
    return [...names].every((n) => (preset[n] ?? DEFAULTS[n]) === (tokens[n] ?? DEFAULTS[n]));
  };

  return (
    <div role="group" aria-label="Ready-made colours" className={cn("flex flex-wrap gap-2", className)}>
      {PRESETS.map((preset) => {
        const active = same(preset.tokens);
        const colour = (name: Token) => preset.tokens[name] ?? DEFAULTS[name];
        return (
          <button
            key={preset.name}
            type="button"
            aria-pressed={active}
            onClick={() => save({ ...preset.tokens, ...shape })}
            className={cn(
              "flex min-h-9 items-center gap-2 rounded-lg border px-2.5 text-sm transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
              active ? "border-foreground font-medium" : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            <span aria-hidden="true" className="flex h-4 w-6 overflow-hidden rounded-sm">
              <span className="flex-[2]" style={{ background: colour("--brand-500") }} />
              <span className="flex-1" style={{ background: colour("--accent-500") }} />
            </span>
            {preset.name}
          </button>
        );
      })}
    </div>
  );
}

function ColourField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = useId();
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);

  const commit = (raw: string) => {
    const hex = raw.trim().replace(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i, "#$1$1$2$2$3$3").replace(/^(?=[0-9a-f]{6}$)/i, "#");
    if (isHex(hex)) onChange(hex.toLowerCase());
    return isHex(hex);
  };

  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="flex-1 text-sm">{label}</label>
      <input
        type="color"
        aria-label={`${label}, pick a colour`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border border-border bg-card p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch]:border-0"
      />
      <div className="w-28 shrink-0">
      <Input
        id={id}
        value={text}
        spellCheck={false}
        autoComplete="off"
        inputSize="sm"
        className="font-mono"
        onChange={(e) => {
          setText(e.target.value);
          if (/^#?[0-9a-f]{6}$/i.test(e.target.value.trim())) commit(e.target.value);
        }}
        onBlur={() => !commit(text) && setText(value)}
      />
      </div>
    </div>
  );
}

function PixelSlider({ label, value, max, onChange }: { label: string; value: string; max: number; onChange: (value: string) => void }) {
  return (
    <div className="grid gap-3">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="tabular-nums text-muted-foreground">{value}</span>
      </div>
      <Slider
        aria-label={label}
        size="sm"
        min={0}
        max={max}
        value={parseFloat(value)}
        formatValue={(v) => `${v}px`}
        onChange={(v) => onChange(`${v as number}px`)}
      />
    </div>
  );
}

/** Restyles the whole site as you change it, then hands over the CSS. */
export function ThemePanel() {
  const { tokens, save } = useTheme();
  const get = (name: Token) => tokens[name] ?? DEFAULTS[name];
  const set = (name: Token) => (value: string) => save({ ...tokens, [name]: value });
  const css = toCss(tokens);

  return (
    <div className="grid gap-6">
      <PresetPicker />
      <div className="grid gap-3">
        <ColourField label="Main" value={get("--brand-500")} onChange={set("--brand-500")} />
        <ColourField label="Highlight" value={get("--accent-500")} onChange={set("--accent-500")} />
      </div>
      <PixelSlider label="Corners" value={get("--radius")} max={24} onChange={set("--radius")} />
      <Collapsible>
        <CollapsibleTrigger className="text-sm">More</CollapsibleTrigger>
        <CollapsibleContent>
          <div className="grid gap-3 pt-3">
            <ColourField label="Second" value={get("--brand-900")} onChange={set("--brand-900")} />
            <ColourField label="Ember" value={get("--accent-700")} onChange={set("--accent-700")} />
            <div className="pt-2">
              <PixelSlider label="Glass blur" value={get("--glass-blur")} max={40} onChange={set("--glass-blur")} />
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
      <div className="grid gap-3">
        {css ? (
          <pre tabIndex={0} aria-label="Your CSS" className="overflow-x-auto rounded-lg border border-border bg-card p-3 font-mono text-xs leading-relaxed">{css}</pre>
        ) : (
          <p className="text-sm text-muted-foreground">Change something and every page follows. Your CSS shows up here.</p>
        )}
        <div className="flex flex-wrap gap-2">
          <CopyButton value={css} variant="primary" size="sm" disabled={!css}>Copy CSS</CopyButton>
          <Button variant="ghost" size="sm" disabled={!css} onClick={() => save({})} leftIcon={<RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />}>
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
