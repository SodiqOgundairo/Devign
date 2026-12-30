import { StatusBadge } from "devign";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="active">Open</StatusBadge>
      <StatusBadge status="pending">Waiting</StatusBadge>
      <StatusBadge status="inactive">Closed</StatusBadge>
    </div>
  );
}
