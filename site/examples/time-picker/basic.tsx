import { useState } from "react";
import { FormField, TimePicker } from "devign";

export default function Example() {
  const [opens, setOpens] = useState("09:00");
  const [closes, setCloses] = useState("17:30");

  return (
    <div className="grid w-64 max-w-full gap-5">
      <FormField label="Opens"><TimePicker step={15} value={opens} onChange={setOpens} /></FormField>
      <FormField label="Closes"><TimePicker step={15} use24Hour value={closes} onChange={setCloses} /></FormField>
    </div>
  );
}
