import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { InputAction } from "../lib/input-action";
import { cn } from "../lib/utils";
import { Input, type InputProps } from "./input";

/**
 * PasswordInput — password field with a show button.
 *
 *   <PasswordInput autoComplete="current-password" />
 *   <PasswordInput autoComplete="new-password" />
 *
 * Set autoComplete, so password managers know which one to offer.
 */

export interface PasswordInputProps
  extends Omit<InputProps, "type" | "rightIcon" | "rightAddon"> {
  /** Default: "Show password". */
  showLabel?: string;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ showLabel = "Show password", inputSize, disabled, className, wrapperClassName, ...props }, ref) => {
    const [shown, setShown] = React.useState(false);
    const Icon = shown ? EyeOff : Eye;
    return (
      <div className={cn("relative w-full", wrapperClassName)}>
        <Input
          ref={ref}
          type={shown ? "text" : "password"}
          inputSize={inputSize}
          disabled={disabled}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={cn("pr-10", className)}
          {...props}
        />
        <InputAction
          size={inputSize}
          aria-label={showLabel}
          aria-pressed={shown}
          disabled={disabled}
          onClick={() => setShown((s) => !s)}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </InputAction>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
