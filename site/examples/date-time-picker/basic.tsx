import { useState } from "react";
import { DateTimePicker } from "devign";

export default function Example() {
  const [when, setWhen] = useState<Date | null>(null);

  return (
    <div className="w-96 max-w-full">
      <DateTimePicker dateFormat="dd/mm/yyyy" weekStartsOn={1} step={15} value={when} onChange={setWhen} />
    </div>
  );
}
