import { useState } from "react";
import { AnimatedNumber, Button } from "devign";

export default function Example() {
  const [raised, setRaised] = useState(1240);

  return (
    <div className="flex items-center gap-6">
      <AnimatedNumber className="text-3xl font-semibold tabular-nums" value={raised} format={(n) => `£${Math.round(n).toLocaleString("en-GB")}`} />
      <Button size="sm" variant="outline" onClick={() => setRaised(raised + 250)}>Give £250</Button>
    </div>
  );
}
