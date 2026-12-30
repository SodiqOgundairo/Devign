import { useState } from "react";
import { FormField, TagsInput } from "devign";

export default function Example() {
  const [topics, setTopics] = useState(["Baking", "Gardening"]);

  return (
    <div className="w-80 max-w-full">
      <FormField label="Topics" hint="Press Enter after each one, up to 5">
        <TagsInput value={topics} onValueChange={setTopics} maxTags={5} />
      </FormField>
    </div>
  );
}
