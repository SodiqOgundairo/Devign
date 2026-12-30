import { Button } from "devign";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Save changes</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="outline">Duplicate</Button>
      <Button variant="outline-primary">Add note</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}
