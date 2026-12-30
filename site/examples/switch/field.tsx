import { SwitchField } from "devign";

export default function Example() {
  return (
    <div className="grid w-80 max-w-full gap-5">
      <SwitchField label="Dark mode" description="Follows your device until you change it" />
      <SwitchField label="Weekly summary" defaultChecked />
    </div>
  );
}
