import { Kbd, Shortcut } from "devign";

export default function Example() {
  return (
    <div className="grid gap-3 text-sm">
      <p className="flex items-center gap-2">Search <Kbd>/</Kbd></p>
      <p className="flex items-center gap-2">Save <Shortcut keys={["Ctrl", "S"]} /></p>
    </div>
  );
}
