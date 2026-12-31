import { Button, EmptyState, toast } from "devign";

export default function Example() {
  return (
    <EmptyState
      tone="error"
      title="Your orders did not load"
      description={<>Nothing is lost. Check your connection, or see our <a className="underline" href="#error">status page</a>.</>}
      action={<Button variant="outline" onClick={() => toast({ title: "Trying again" })}>Try again</Button>}
    />
  );
}
