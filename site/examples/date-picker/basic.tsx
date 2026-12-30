import { useState } from "react";
import { DatePicker, FormField } from "devign";

export default function Example() {
  const [start, setStart] = useState<Date | null>(null);

  return (
    <div className="w-72 max-w-full">
      <FormField label="Start date">
        <DatePicker format="dd/mm/yyyy" weekStartsOn={1} value={start} onChange={setStart} onClear={() => setStart(null)} />
      </FormField>
    </div>
  );
}
