import { useState } from "react";
import { Bold, Italic, Underline } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "devign";

export default function Example() {
  const [marks, setMarks] = useState<string | string[]>(["bold"]);

  return (
    <ToggleGroup multiple value={marks} onValueChange={setMarks} aria-label="Text style" size="icon">
      <ToggleGroupItem value="bold" aria-label="Bold"><Bold aria-hidden="true" className="h-4 w-4" /></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic"><Italic aria-hidden="true" className="h-4 w-4" /></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline"><Underline aria-hidden="true" className="h-4 w-4" /></ToggleGroupItem>
    </ToggleGroup>
  );
}
