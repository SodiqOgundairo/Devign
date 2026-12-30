import * as React from "react";
import { X } from "lucide-react";
import { useFieldControl } from "../lib/field";
import { cn } from "../lib/utils";

/**
 * TagsInput — a list of short values typed one at a time.
 *
 *   <TagsInput aria-label="Topics" value={tags} onValueChange={setTags} placeholder="Add a topic" />
 *
 * Enter or a comma adds. Pasted lists are split. Backspace in the empty field
 * removes the last one.
 */

export interface TagsInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue"> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Most tags allowed. */
  maxTags?: number;
  /** Return false to refuse a tag. */
  validate?: (tag: string) => boolean;
}

const TagsInput = React.forwardRef<HTMLInputElement, TagsInputProps>(
  (
    {
      value: valueProp,
      defaultValue = [],
      onValueChange,
      maxTags = Infinity,
      validate,
      name,
      disabled,
      className,
      placeholder,
      onKeyDown,
      onBlur,
      onChange,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const [text, setText] = React.useState("");
    const [status, setStatus] = React.useState("");
    const wrapper = React.useRef<HTMLDivElement>(null);
    const field = useFieldControl(props);
    const tags = valueProp ?? internal;

    const set = (next: string[]) => {
      setInternal(next);
      onValueChange?.(next);
    };

    /** Adds what it can and leaves the rest in the field to be corrected. */
    const add = (raw: string) => {
      const next = [...tags];
      const refused: string[] = [];
      for (const part of raw.split(/[,\n\t]/)) {
        const tag = part.trim();
        if (!tag || next.some((t) => t.toLowerCase() === tag.toLowerCase())) continue;
        if (next.length >= maxTags || (validate && !validate(tag))) refused.push(tag);
        else next.push(tag);
      }
      const added = next.length - tags.length;
      if (added) {
        set(next);
        setStatus(`${next.slice(-added).join(", ")} added`);
      }
      setText(refused.join(", "));
    };

    const remove = (tag: string) => {
      set(tags.filter((t) => t !== tag));
      setStatus(`${tag} removed`);
      wrapper.current?.querySelector<HTMLInputElement>("input:not([type=hidden])")?.focus();
    };

    return (
      <div
        ref={wrapper}
        className={cn(
          "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-xl border border-border bg-background px-2 py-1.5 text-sm",
          "focus-within:border-primary focus-within:ring-2 focus-within:ring-ring",
          field["aria-invalid"] && "border-error",
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
        onClick={(e) => {
          if (e.target === e.currentTarget)
            e.currentTarget.querySelector<HTMLInputElement>("input:not([type=hidden])")?.focus();
        }}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex max-w-full items-center gap-0.5 rounded-md border border-border bg-muted py-px pl-2 pr-0.5 font-medium text-foreground"
          >
            <span className="truncate">{tag}</span>
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              disabled={disabled}
              onClick={() => remove(tag)}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </span>
        ))}
        <input
          ref={ref}
          type="text"
          disabled={disabled}
          {...props}
          {...field}
          value={text}
          placeholder={tags.length ? undefined : placeholder}
          onChange={(e) => {
            onChange?.(e);
            if (/[,\n]/.test(e.target.value)) add(e.target.value);
            else setText(e.target.value);
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            // Enter also confirms a word in Japanese or Chinese keyboards.
            if (e.defaultPrevented || e.nativeEvent.isComposing) return;
            if (e.key === "Enter" && text.trim()) {
              e.preventDefault();
              add(text);
            } else if (e.key === "Backspace" && !text && tags.length) {
              remove(tags[tags.length - 1]);
            }
          }}
          onBlur={(e) => {
            if (text.trim()) add(text);
            onBlur?.(e);
          }}
          className="h-6 min-w-16 flex-1 bg-transparent px-1 text-foreground outline-none placeholder:text-muted-foreground"
        />
        {name &&
          tags.map((t) => (
            <input key={t} type="hidden" name={name} value={t} disabled={disabled} />
          ))}
        <span role="status" className="sr-only">
          {status}
        </span>
      </div>
    );
  },
);
TagsInput.displayName = "TagsInput";

export { TagsInput };
