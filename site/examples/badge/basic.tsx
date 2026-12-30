import { Badge } from "devign";

export default function Example() {
  return (
    <div className="grid gap-3">
      {(["primary", "soft-primary", "outline-primary"] as const).map((variant, i) => (
        <div key={variant} className="flex flex-wrap gap-2">
          <Badge variant={variant}>New</Badge>
          <Badge variant={(["success", "soft-success", "outline-success"] as const)[i]}>Paid</Badge>
          <Badge variant={(["warning", "soft-warning", "outline-warning"] as const)[i]}>Due soon</Badge>
          <Badge variant={(["error", "soft-error", "outline-error"] as const)[i]}>Overdue</Badge>
        </div>
      ))}
    </div>
  );
}
