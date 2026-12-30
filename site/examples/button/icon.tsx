import { Pencil, Trash2 } from "lucide-react";
import { IconButton } from "devign";

export default function Example() {
  return (
    <div className="flex gap-2">
      <IconButton aria-label="Rename" variant="outline"><Pencil aria-hidden="true" /></IconButton>
      <IconButton aria-label="Delete" variant="ghost"><Trash2 aria-hidden="true" /></IconButton>
    </div>
  );
}
