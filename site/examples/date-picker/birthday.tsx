import { useState } from "react";
import { DatePicker, FormField } from "devign";

export default function Example() {
  const [born, setBorn] = useState<Date | null>(null);

  return (
    <div className="w-72 max-w-full">
      <FormField label="Date of birth">
        <DatePicker format="dd/mm/yyyy" defaultView="years" maxDate={new Date()} value={born} onChange={setBorn} />
      </FormField>
    </div>
  );
}
