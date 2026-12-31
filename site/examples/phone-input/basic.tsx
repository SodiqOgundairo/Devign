import { useState } from "react";
import { FormField, PhoneInput } from "devign";

export default function Example() {
  const [phone, setPhone] = useState("+447700900123");

  return (
    <div className="grid w-80 max-w-full gap-3">
      <FormField label="Mobile number" hint="Or paste one that starts with +">
        <PhoneInput defaultCountry="GB" value={phone} onValueChange={setPhone} />
      </FormField>
      <p className="text-sm text-muted-foreground">Saved as {phone || "nothing yet"}</p>
    </div>
  );
}
