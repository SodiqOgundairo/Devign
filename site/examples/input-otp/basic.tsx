import { useState } from "react";
import { InputOTP } from "devign";

export default function Example() {
  const [done, setDone] = useState("");

  return (
    <div className="grid gap-3">
      <InputOTP aria-label="Code from your email" groupSize={3} onChange={() => setDone("")} onComplete={setDone} />
      <p role="status" className="min-h-5 text-sm text-muted-foreground">{done && `Checking ${done}…`}</p>
    </div>
  );
}
