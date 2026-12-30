import { Button, EmptyState } from "devign";

export default function Example() {
  return (
    <div className="w-80 max-w-full rounded-lg border border-border">
      <EmptyState
        variant="plain"
        title="No photos match"
        description="Try fewer filters."
        action={<Button size="sm" variant="outline">Clear filters</Button>}
      />
    </div>
  );
}
