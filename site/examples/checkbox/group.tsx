import { useState } from "react";
import { CheckboxGroup } from "devign";

export default function Example() {
  const [days, setDays] = useState(["mon", "wed"]);

  return (
    <CheckboxGroup
      aria-label="Delivery days"
      selectAllLabel="Every weekday"
      value={days}
      onValueChange={setDays}
      options={[
        { value: "mon", label: "Monday" },
        { value: "tue", label: "Tuesday" },
        { value: "wed", label: "Wednesday" },
        { value: "thu", label: "Thursday" },
        { value: "fri", label: "Friday", description: "Mornings only" },
      ]}
    />
  );
}
