import { Button } from "devign";

export function MissingPage() {
  return (
    <div className="grid justify-items-start gap-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">There is nothing here</h1>
      <p className="max-w-prose text-lg text-muted-foreground">The address may be old or mistyped. Every component is in the list, and the search knows the other names for things.</p>
      <Button asChild><a href="/">See all components</a></Button>
    </div>
  );
}
