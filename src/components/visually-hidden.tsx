import * as React from "react";

/** Text for screen readers only. */
const VisuallyHidden = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>((props, ref) => <span ref={ref} {...props} className="sr-only" />);
VisuallyHidden.displayName = "VisuallyHidden";

export { VisuallyHidden };
