import * as React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import { pickerContent } from "../lib/picker";
import { cn } from "../lib/utils";

/**
 * HoverCard — a preview of what is behind a link.
 *
 * Touch screens and screen readers do not get it, so it may only repeat what
 * the link leads to. For help text use InfoTip.
 */

const HoverCard = HoverCardPrimitive.Root;
const HoverCardTrigger = HoverCardPrimitive.Trigger;

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <HoverCardPrimitive.Portal>
    <HoverCardPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(pickerContent, "w-72 p-4 text-sm", className)}
      {...props}
    />
  </HoverCardPrimitive.Portal>
));
HoverCardContent.displayName = "HoverCardContent";

export { HoverCard, HoverCardTrigger, HoverCardContent };
