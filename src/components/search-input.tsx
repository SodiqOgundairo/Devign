import * as React from "react";
import { Search, X } from "lucide-react";
import { composeRefs } from "../lib/refs";
import { cn } from "../lib/utils";
import { Input, type InputProps } from "./input";
import { InputAction } from "../lib/input-action";

/**
 * SearchInput — search box with an icon and a clear button. Escape clears.
 *
 *   <SearchInput aria-label="Search members" value={q} onValueChange={setQ} />
 */

export interface SearchInputProps
  extends Omit<InputProps, "type" | "value" | "defaultValue" | "leftIcon" | "rightIcon" | "leftAddon" | "rightAddon"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Name of the clear button. Default: "Clear search". */
  clearLabel?: string;
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value: valueProp,
      defaultValue = "",
      onValueChange,
      onChange,
      onKeyDown,
      clearLabel = "Clear search",
      inputSize,
      disabled,
      className,
      wrapperClassName,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const inner = React.useRef<HTMLInputElement>(null);
    const mergedRef = React.useMemo(() => composeRefs(ref, inner), [ref]);
    const value = valueProp ?? internal;

    const set = (next: string) => {
      setInternal(next);
      onValueChange?.(next);
    };

    return (
      <div className={cn("relative w-full", wrapperClassName)}>
        <Input
          ref={mergedRef}
          type="search"
          enterKeyHint="search"
          leftIcon={<Search aria-hidden="true" className="h-4 w-4" />}
          value={value}
          inputSize={inputSize}
          disabled={disabled}
          // The browser's own clear button would sit beside ours.
          className={cn("pr-10 [&::-webkit-search-cancel-button]:hidden", className)}
          {...props}
          onChange={(e) => {
            onChange?.(e);
            set(e.target.value);
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.key === "Escape" && value) {
              // Clear first; a second press may close a dialog.
              e.preventDefault();
              e.stopPropagation();
              set("");
            }
          }}
        />
        {value && !disabled && (
          <InputAction
            size={inputSize}
            aria-label={clearLabel}
            onClick={() => {
              set("");
              inner.current?.focus();
            }}
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </InputAction>
        )}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";

export { SearchInput };
