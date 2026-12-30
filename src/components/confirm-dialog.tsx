import * as React from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";
import { Input, Label } from "./input";

/**
 * ConfirmDialog — asks before doing something that is hard to undo.
 *
 *   <ConfirmDialog
 *     trigger={<Button variant="destructive">Delete project</Button>}
 *     title="Delete this project?"
 *     description="Its 14 files go with it. This cannot be undone."
 *     confirmLabel="Delete project"
 *     destructive
 *     onConfirm={() => deleteProject(id)}
 *   />
 *
 * If onConfirm returns a promise, the dialog stays open and locked until it
 * settles. If it rejects, the dialog stays open and says so.
 */

export interface ConfirmDialogProps {
  /** Element that opens the dialog. Leave out when controlling `open`. */
  trigger?: React.ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Name the action ("Delete project"), not "OK" or "Yes". */
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void | Promise<unknown>;
  /** Has to be typed before the button works. Keep for the worst cases. */
  requireText?: string;
  /** Shown if onConfirm fails. */
  errorMessage?: string | ((error: unknown) => string);
  /** Extra content, such as a reason field. */
  children?: React.ReactNode;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  trigger,
  open: openProp,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = false,
  onConfirm,
  requireText,
  errorMessage = "That did not work. Nothing has been confirmed, so you can try again.",
  children,
}) => {
  const [openState, setOpenState] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [typed, setTyped] = React.useState("");
  const inputId = React.useId();
  const open = openProp ?? openState;

  const setOpen = (next: boolean) => {
    if (pending) return;
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  // Start clean each time, however the dialog was closed.
  const [wasOpen, setWasOpen] = React.useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    setError(null);
    setTyped("");
  }

  const confirm = async () => {
    setError(null);
    try {
      const result = onConfirm();
      if (result instanceof Promise) {
        setPending(true);
        await result;
      }
      setPending(false);
      if (openProp === undefined) setOpenState(false);
      onOpenChange?.(false);
    } catch (e) {
      setPending(false);
      setError(typeof errorMessage === "function" ? errorMessage(e) : errorMessage);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogContent
        // Tells Radix there is deliberately no description.
        {...(description ? {} : { "aria-describedby": undefined })}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        {children}
        {requireText && (
          <div className="grid gap-2">
            <Label htmlFor={inputId}>
              Type <strong>{requireText}</strong> to confirm
            </Label>
            <Input
              id={inputId}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              disabled={pending}
            />
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="text-sm text-[color:var(--color-error-ink,var(--color-error))]"
          >
            {error}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{cancelLabel}</AlertDialogCancel>
          <Button
            type="button"
            variant={destructive ? "destructive" : "primary"}
            isLoading={pending}
            disabled={!!requireText && typed.trim() !== requireText}
            onClick={confirm}
          >
            {confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
ConfirmDialog.displayName = "ConfirmDialog";

export { ConfirmDialog };
