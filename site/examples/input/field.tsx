import { useState } from "react";
import { FormField, Input } from "devign";

export default function Example() {
  const [email, setEmail] = useState("ada@example");
  const wrong = !/^\S+@\S+\.\S+$/.test(email);

  return (
    <div className="grid w-80 max-w-full gap-5">
      <FormField label="Full name" hint="As it appears on your ID" required>
        <Input autoComplete="name" />
      </FormField>
      <FormField label="Email" error={wrong ? "Add the end of the address, like .com" : undefined}>
        <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
    </div>
  );
}
