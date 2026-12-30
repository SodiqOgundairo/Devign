import { Mail } from "lucide-react";
import { FormField, Input } from "devign";

export default function Example() {
  return (
    <div className="grid w-80 max-w-full gap-5">
      <FormField label="Work email"><Input leftIcon={<Mail aria-hidden="true" />} type="email" /></FormField>
      <FormField label="Website"><Input leftAddon="https://" defaultValue="example.com" /></FormField>
      <FormField label="Weight"><Input rightAddon="kg" inputMode="decimal" /></FormField>
    </div>
  );
}
