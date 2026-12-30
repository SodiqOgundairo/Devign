import { useState } from "react";
import { Combobox, FormField } from "devign";

export default function Example() {
  const [people, setPeople] = useState<string | string[]>(["ada"]);

  return (
    <div className="w-72 max-w-full">
      <FormField label="Invite">
        <Combobox
          multiple
          value={people}
          onValueChange={setPeople}
          options={[
            { value: "ada", label: "Ada Obi", group: "Design" },
            { value: "finn", label: "Finn Walsh", group: "Design" },
            { value: "mei", label: "Mei Tan", group: "Engineering" },
            { value: "omar", label: "Omar Aziz", group: "Engineering" },
          ]}
        />
      </FormField>
    </div>
  );
}
