import * as React from "react";

export interface FieldContextValue {
  id: string;
  labelId: string;
  describedBy?: string;
  invalid?: boolean;
  required?: boolean;
}

export const FieldContext = React.createContext<FieldContextValue | null>(null);

/** Joins id lists for aria-describedby, dropping blanks. */
export function joinIds(...ids: Array<string | false | null | undefined>) {
  return ids.filter(Boolean).join(" ") || undefined;
}

export interface ControlProps {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-required"?: React.AriaAttributes["aria-required"];
}

/**
 * Wires a control to the FormField around it, if any. Props set on the control
 * win for `id` and `aria-invalid`; descriptions are merged, never replaced.
 */
export function useFieldControl(
  props: ControlProps,
  own: { describedBy?: string; invalid?: boolean } = {},
): ControlProps {
  const field = React.useContext(FieldContext);
  return {
    id: props.id ?? field?.id,
    "aria-describedby": joinIds(
      props["aria-describedby"],
      own.describedBy,
      field?.describedBy,
    ),
    "aria-invalid":
      props["aria-invalid"] ?? (own.invalid || field?.invalid || undefined),
    "aria-required":
      props["aria-required"] ?? (field?.required || undefined),
  };
}

/** For controls a <label for> cannot name (groups, sliders). */
export function useFieldGroup(props: {
  "aria-label"?: string;
  "aria-labelledby"?: string;
}) {
  const field = React.useContext(FieldContext);
  return (
    props["aria-labelledby"] ??
    (props["aria-label"] ? undefined : field?.labelId)
  );
}
