import * as React from "react";
import type * as DialogPrimitive from "@radix-ui/react-dialog";
import { Root } from "@radix-ui/react-dialog";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/alert-dialog";
import { Button } from "../components/button";

/** Unsaved-changes guard shared by Dialog and Drawer. */

export interface UnsavedText {
  title: string;
  description: string;
  keep: string;
  discard: string;
}

const defaultText: UnsavedText = {
  title: "Discard your changes?",
  description: "What you changed here has not been saved.",
  keep: "Keep editing",
  discard: "Discard changes",
};

export interface GuardedRootProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root> {
  /**
   * True while there are unsaved changes. Escape, a click outside, the close
   * button and any Close element then ask before closing. Setting `open` to
   * false yourself, after a save, closes without asking.
   */
  dirty?: boolean;
  /** Wording of that question. */
  unsavedText?: Partial<UnsavedText>;
}

interface Guard {
  asking: boolean;
  text: UnsavedText;
  keep: () => void;
  discard: () => void;
  /** What had focus when the question came up. */
  from: React.RefObject<HTMLElement | null>;
}

const GuardContext = React.createContext<Guard | null>(null);

export const GuardedRoot: React.FC<GuardedRootProps> = ({
  dirty = false,
  unsavedText,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}) => {
  const [openState, setOpenState] = React.useState(defaultOpen);
  const [asking, setAsking] = React.useState(false);
  const from = React.useRef<HTMLElement | null>(null);
  const open = openProp ?? openState;

  const apply = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  // Saved, or closed by the app, while the question was up: it is settled.
  if (asking && !(open && dirty)) setAsking(false);

  // Reloading or closing the tab loses the changes too. Browsers word this one.
  React.useEffect(() => {
    if (!open || !dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [open, dirty]);

  return (
    <GuardContext.Provider
      value={{
        asking,
        text: { ...defaultText, ...unsavedText },
        keep: () => setAsking(false),
        discard: () => {
          setAsking(false);
          apply(false);
        },
        from,
      }}
    >
      <Root
        {...props}
        open={open}
        onOpenChange={(next) => {
          if (!next && dirty) {
            from.current = document.activeElement as HTMLElement | null;
            setAsking(true);
          } else {
            setAsking(false);
            apply(next);
          }
        }}
      >
        {children}
      </Root>
    </GuardContext.Provider>
  );
};
GuardedRoot.displayName = "GuardedRoot";

/** The question itself. Sits in the content, so it stacks above it. */
export function UnsavedQuestion({ zIndex }: { zIndex?: number }) {
  const guard = React.useContext(GuardContext);
  if (!guard) return null;
  const { asking, text, keep, discard, from } = guard;
  return (
    <AlertDialog open={asking} onOpenChange={(next) => !next && keep()}>
      <AlertDialogContent
        zIndex={zIndex}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          from.current?.focus();
        }}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>{text.title}</AlertDialogTitle>
          <AlertDialogDescription>{text.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{text.keep}</AlertDialogCancel>
          <Button type="button" variant="destructive" onClick={discard}>
            {text.discard}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
