import { Input } from "devign";

export default function Example() {
  return (
    <div className="grid w-80 max-w-full gap-3">
      <Input aria-label="Default" placeholder="Default" />
      <Input aria-label="Filled" placeholder="Filled" variant="filled" />
      <Input aria-label="Ghost" placeholder="Ghost" variant="ghost" />
      <Input aria-label="Disabled" placeholder="Disabled" disabled />
    </div>
  );
}
