import { useState } from "react";
import { FormField, NumberInput } from "devign";

export default function Example() {
  const [tickets, setTickets] = useState(2);

  return (
    <FormField label="Tickets" hint="Up to 8 per order">
      <NumberInput min={1} max={8} value={tickets} onChange={setTickets} />
    </FormField>
  );
}
